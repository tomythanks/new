#!/usr/bin/env python3
"""Voice -> tight voice + word timing, fully offline (no Whisper model, so it works inside Claude chat).
  python3 voice.py <project> <voice file>  [--tempo 1.06] [--keep 0.2]
Needs <project>/vo-lines.json = [{"text": "<Devanagari line>", "l2": "<word where caption line 2 starts>"}, ...]
Writes work/vo.wav, work/timing.json, work/env.npy.
How: ffmpeg speeds up + every pause is cut to --keep s; then each known word is spoken by espeak-ng (hi) and matched to the
real voice with MFCC dynamic time warping (forced alignment)."""
import os, sys, json, subprocess, ctypes, re
import numpy as np

SR = 16000; HOP = 160; FPS = 30


def opt(k, d): return float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d


def decode(path, sr, af="anull", ch=1):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-af", af, "-f", "f32le", "-ac", str(ch), "-ar", str(sr), "-"], capture_output=True)
    if p.returncode: sys.exit("ffmpeg cannot read the voice file: " + p.stderr.decode()[:300])
    return np.frombuffer(p.stdout, np.float32).copy()


def wav(path, x, sr):
    import wave
    w = wave.open(path, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()); w.close()


def rms_db(x, win, hop):
    n = max(1, (len(x) - win) // hop + 1); c = np.concatenate([[0], np.cumsum(x.astype(np.float64) ** 2)]); i = np.arange(n) * hop
    return 10 * np.log10((c[i + win] - c[i]) / win + 1e-10)


def silences(x, sr, min_s):
    hop = sr // 200; d = rms_db(x, sr // 50, hop); pk = np.percentile(d, 95); sil = d < pk - 30
    out, st = [], None
    for i, v in enumerate(list(sil) + [False]):
        if v and st is None: st = i
        if not v and st is not None:
            a, b = st * hop / sr + .02, i * hop / sr
            if b - a >= min_s: out.append((a, b))
            st = None
    return out


# ---------- espeak ----------
class Espeak:
    def __init__(s):
        lib = data = None
        try:
            import espeakng_loader as L; lib, data = L.get_library_path(), L.get_data_path()
        except Exception: lib = "libespeak-ng.so.1"
        s.l = ctypes.cdll.LoadLibrary(lib); s.l.espeak_Initialize.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_char_p, ctypes.c_int]
        s.sr = s.l.espeak_Initialize(2, 0, data.encode() if data else None, 0)
        if s.sr <= 0: raise RuntimeError("espeak init failed")
        s.buf = []; CB = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)

        def cb(p, n, e):
            if p and n > 0: s.buf.append(np.ctypeslib.as_array(p, (n,)).copy())
            return 0
        s.cb = CB(cb); s.l.espeak_SetSynthCallback(s.cb); s.l.espeak_SetVoiceByName(os.environ.get("RTV_LANG", "en-us").encode()); s.l.espeak_SetParameter(1, 190, 0)

    def say(s, w):
        s.buf = []; b = w.encode(); s.l.espeak_Synth(b, len(b) + 1, 0, 1, 0, 1, None, None); s.l.espeak_Synchronize()
        x = np.concatenate(s.buf).astype(np.float32) / 32768 if s.buf else np.zeros(s.sr // 10, np.float32)
        x = np.interp(np.arange(int(len(x) * SR / s.sr)) * s.sr / SR, np.arange(len(x)), x).astype(np.float32)
        e = np.abs(x) > .012; i = np.where(e)[0]
        return x[max(0, i[0] - 80):i[-1] + 160] if len(i) else x[:1600]


# ---------- features ----------
def mfcc(x):
    win, nf, nm, nc = 400, 512, 32, 13
    x = np.append(x[0], x[1:] - .97 * x[:-1]); x = np.pad(x, (0, win)); n = (len(x) - win) // HOP
    fr = np.lib.stride_tricks.sliding_window_view(x, win)[::HOP][:n] * np.hamming(win); P = np.abs(np.fft.rfft(fr, nf)) ** 2
    mel = lambda f: 2595 * np.log10(1 + f / 700); imel = lambda m: 700 * (10 ** (m / 2595) - 1); pts = np.floor((nf + 1) * imel(np.linspace(mel(80), mel(7200), nm + 2)) / SR).astype(int); B = np.zeros((nm, nf // 2 + 1))
    for m in range(nm):
        a, b, c = pts[m:m + 3]; B[m, a:b] = (np.arange(a, b) - a) / max(1, b - a); B[m, b:c] = (c - np.arange(b, c)) / max(1, c - b)
    E = np.log(P @ B.T + 1e-8); k = np.arange(nc)[:, None] * (np.arange(nm) + .5) * np.pi / nm; C = E @ np.cos(k).T; C[:, 0] *= .12
    C = (C - C.mean(0)) / (C.std(0) + 1e-6); d = np.gradient(C, axis=0); d = (d - d.mean(0)) / (d.std(0) + 1e-6); w = np.ones(nc); w[8:] = .6
    return np.hstack([C * w, d * .6]).astype(np.float32)


def dtw(A, B, band):
    """A = synthetic frames, B = voice frames -> for every A frame the B frame. Anti-diagonal, banded, numpy only."""
    n, m = len(A), len(B); a2 = (A ** 2).sum(1); b2 = (B ** 2).sum(1); inf = 1e12
    bp = np.zeros((n + m - 1, 2 * band + 3), np.int8); prev2 = {}; c1 = c2 = None; r1 = r2 = (0, -1)
    for k in range(n + m - 1):
        ci = k * n / (n + m); lo, hi = int(max(0, k - m + 1, ci - band)), int(min(n - 1, k, ci + band)); i = np.arange(lo, hi + 1); j = k - i
        D = np.sqrt(np.maximum(0, a2[i] + b2[j] - 2 * np.einsum("ij,ij->i", A[i], B[j])))

        def g(c, r, idx):
            o = np.full(len(idx), inf)
            if c is None: return o
            ok = (idx >= r[0]) & (idx <= r[1]); o[ok] = c[idx[ok] - r[0]]; return o
        if k == 0: cur = D.copy(); ch = np.zeros(len(i), np.int8)
        else:
            s = np.stack([g(c2, r2, i - 1) + 1.0 * D, g(c1, r1, i - 1) + 1.25 * D, g(c1, r1, i) + 1.25 * D]); ch = s.argmin(0).astype(np.int8); cur = s.min(0)
        bp[k, :len(ch)] = ch; prev2[k] = lo; c2, r2, c1, r1 = c1, r1, cur, (lo, hi)
    i, j = n - 1, m - 1; mp = np.zeros(n, int)
    while True:
        mp[i] = j
        if i == 0 and j == 0: break
        k = i + j; ch = bp[k, i - prev2[k]]
        if i == 0: ch = 2
        elif j == 0: ch = 1
        if ch == 0: i, j = i - 1, j - 1
        elif ch == 1: i -= 1
        else: j -= 1
    return mp


def main():
    proj, raw = os.path.abspath(sys.argv[1]), sys.argv[2]; W = os.path.join(proj, "work"); os.makedirs(W, exist_ok=True); tempo, keep = opt("--tempo", 1.0), opt("--keep", .38)
    lines = json.load(open(os.path.join(proj, "vo-lines.json"), encoding="utf8"))
    sr = 48000; x = decode(raw, sr, f"highpass=f=70,atempo={tempo}"); out, pos = [], 0
    for a, b in silences(x, sr, keep + .06):
        c0 = int((a + keep * .55) * sr); c1 = int((b - keep * .45) * sr)
        if c1 <= c0: continue
        seg = x[pos:c0].copy(); n = min(240, len(seg)); seg[-n:] *= np.linspace(1, .3, n); out.append(seg); pos = c1
    out.append(x[pos:]); y = np.concatenate(out)
    s = silences(y, sr, .05)
    if s and s[0][0] < .06: y = y[int(max(0, s[0][1] - .05) * sr):]
    wav(os.path.join(W, "vo-cut.wav"), y, sr)
    subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(W, "vo-cut.wav"), "-af", "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7", "-ar", "48000", "-ac", "1", os.path.join(W, "vo.wav")])
    z = decode(os.path.join(W, "vo.wav"), SR); dur = len(z) / SR
    words = [(li, w) for li, l in enumerate(lines) for w in re.sub(r"[।॥,.!?\"“”:;()\[\]—–\-…]", " ", re.sub(r"['‘’]", "", l["text"])).split()]
    d = rms_db(z, 400, HOP); voiced = d > np.percentile(d, 95) - 32; vz = np.where(voiced)[0]
    try:
        es = Espeak(); syn, st = [], [0]
        for _, w in words: q = es.say(w); syn.append(q); st.append(st[-1] + len(q))
        X = np.concatenate(syn); X = X / (np.abs(X).max() + 1e-6); A, Bf = mfcc(X), mfcc(z); vz = vz[vz < len(Bf)]; step = 2; A2, B2 = A[::step], Bf[vz][::step]
        mp = dtw(A2, B2, int(max(len(A2), len(B2)) * .16) + 60); t = []
        for k in range(len(words)): i = min(len(A2) - 1, int(st[k] / HOP / step)); t.append(vz[min(len(vz) - 1, mp[i] * step)] * HOP / SR)
        how = "espeak+DTW"
    except Exception as e:                       # last resort: spread words by syllable count over the voiced time
        print("!! espeak not available, using syllable timing:", e); ln = np.cumsum([0] + [max(1, len(re.findall(r"[ऄ-औक-हक़-य़]", w)) * 1.0 + .6) for _, w in words]); t = [vz[int(ln[k] / ln[-1] * (len(vz) - 1))] * HOP / SR for k in range(len(words))]; how = "syllables"
    t = list(np.maximum.accumulate(t)); sil = silences(z, SR, .09); ends = [b for a, b in sil if b > .2]
    fi = {}
    for k, (li, _) in enumerate(words): fi.setdefault(li, k)
    moved = []
    for li in range(1, len(lines)):              # a new line almost always starts right after a pause
        k = fi[li]; c = [e for e in ends if abs(e - t[k]) < .45]
        if c:
            e = min(c, key=lambda v: abs(v - t[k])); moved.append(abs(e - t[k])); lo = t[k - 1]; t[k] = max(lo + .02, e)
            for m in range(k + 1, len(words)):
                if t[m] <= t[m - 1]: t[m] = t[m - 1] + .06
                else: break
    L = []
    for li, l in enumerate(lines):
        ws = [dict(w=w, t=round(float(t[k]), 3)) for k, (q, w) in enumerate(words) if q == li]; st_ = ws[0]["t"]; l2 = l.get("l2"); nm = lambda s: s.replace("़", "").strip("।,.!?\"' "); tt = [w["t"] for w in ws if l2 and nm(w["w"]) == nm(l2)] or [w["t"] for w in ws if l2 and nm(l2) in nm(w["w"])]
        L.append(dict(start=round(max(0, st_ - .08), 3), l2=tt[0] if tt else ws[len(ws) // 2]["t"], words=ws))
        if l2 and not tt: print(f"!! line {li + 1}: l2 word '{l2}' not in the line")
    json.dump(dict(total=round(dur + .9, 3), voice=round(dur, 3), lines=L), open(os.path.join(W, "timing.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
    e = np.array([np.sqrt(np.mean(z[int(i * SR / FPS):int((i + 1) * SR / FPS)] ** 2) + 1e-9) for i in range(int(dur * FPS))]); e = np.convolve(e / np.percentile(e, 95), [.25, .5, .25], "same"); np.save(os.path.join(W, "env.npy"), np.clip(e, 0, 1).astype(np.float32))
    print(f"OK {how}: {len(x) / sr:.1f}s -> {dur:.1f}s, {len(lines)} lines, {len(words)} words; {len(moved)}/{len(lines) - 1} line starts sit on a pause (mean shift {np.mean(moved) if moved else 0:.2f}s)")
    for i, l in enumerate(L):
        nx = L[i + 1]["start"] if i + 1 < len(L) else dur; r = (nx - l["start"]) / len(l["words"])
        if r < .14 or r > .75: print(f"!! check line {i + 1}: {r:.2f} s/word (text may differ from the recording)")


if __name__ == "__main__": main()
