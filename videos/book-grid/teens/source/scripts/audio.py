"""Original synthesized music + whoosh/thump SFX + VO mix (no licensing risk, same method as poh-flip-through).
  audio.py music  OUT.wav TIMING.json VO_DIR   # Version A: music only, upbeat bed + SFX on each cut
  audio.py voiced OUT.wav TIMING.json VO_DIR   # Version B: voice + ducked music + soft SFX
"""
import json, os, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 44100; FPS = 30
rng = np.random.default_rng(5)
TRANSPOSE = int(os.environ.get('POH_TRANSPOSE', '0'))   # semitones: change the key per video
f = lambda m: 440 * 2 ** ((m + TRANSPOSE - 69) / 12)


def music(total_s, bpm, drums):
    """Warm major-key bed: C G Am F, pad + bass + plucked arpeggio, optional soft kick/shaker."""
    n = int(total_s * SR); out = np.zeros(n); t_all = np.arange(n) / SR
    beat = 60 / bpm; bar = beat * 4
    chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
    for b in range(int(total_s / bar) + 1):
        ch = chords[b % 4]; t0 = b * bar
        i0 = int(t0 * SR); i1 = min(n, int((t0 + bar) * SR))
        if i0 >= n: break
        t = t_all[i0:i1] - t0
        env = np.minimum(1, t / 0.3) * np.minimum(1, (bar - t) / 0.3)
        pad = sum(np.sin(2 * np.pi * f(m) * t) + 0.25 * np.sin(2 * np.pi * f(m) * 2 * t) for m in ch) * 0.045 * env
        out[i0:i1] += pad + np.sin(2 * np.pi * f(ch[0] - 24) * t) * 0.10 * env
        arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[2], ch[1]]
        for k, m in enumerate(arp):
            j0 = int((t0 + k * beat / 2) * SR)
            if j0 >= n: break
            L = min(int(0.9 * SR), n - j0); tt = np.arange(L) / SR
            out[j0:j0 + L] += (np.sin(2 * np.pi * f(m + 12) * tt) + 0.2 * np.sin(2 * np.pi * f(m + 24) * tt)) * np.exp(-tt * 5.5) * 0.055
        if drums:
            for k in range(4):
                j0 = int((t0 + k * beat) * SR)
                if j0 >= n: break
                L = min(int(0.25 * SR), n - j0); tt = np.arange(L) / SR
                out[j0:j0 + L] += np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * 0.22   # soft kick
                j1 = int((t0 + k * beat + beat / 2) * SR)
                if j1 < n:
                    L = min(int(0.06 * SR), n - j1)
                    hh = sosfilt(butter(2, 7000, btype='high', fs=SR, output='sos'), rng.standard_normal(L))
                    out[j1:j1 + L] += hh * np.exp(-np.arange(L) / SR * 60) * 0.035                              # shaker
    fi, fo = int(0.4 * SR), int(1.5 * SR)
    out[:fi] *= np.linspace(0, 1, fi); out[-fo:] *= np.linspace(1, 0, fo)
    return out


def whoosh(vol=0.16):
    L = int(0.35 * SR); t = np.arange(L) / SR
    nz = rng.standard_normal(L)
    lo = sosfilt(butter(2, [600, 3500], btype='band', fs=SR, output='sos'), nz)
    hi = sosfilt(butter(2, [2500, 9000], btype='band', fs=SR, output='sos'), nz)
    mixk = np.clip(t / 0.3, 0, 1)
    env = np.sin(np.pi * np.clip(t / 0.33, 0, 1)) ** 2
    return (lo * (1 - mixk) + hi * mixk) * env * vol


def thump(vol=0.5):
    L = int(0.4 * SR); t = np.arange(L) / SR
    body = np.sin(2 * np.pi * (45 + 90 * np.exp(-t * 25)) * t) * np.exp(-t * 9)
    click = sosfilt(butter(2, 2500, btype='high', fs=SR, output='sos'), rng.standard_normal(L)) * np.exp(-t * 120) * 0.3
    return (body + click) * vol


def add(mix, sig, i):
    if 0 <= i < len(mix): mix[i:i + len(sig)] += sig[:len(mix) - i]


def load(p):
    a, sr = sf.read(p)
    if a.ndim > 1: a = a.mean(1)
    return resample_poly(a, SR, sr) if sr != SR else a


mode, out, tj, vo_dir = sys.argv[1:5]
tm = json.load(open(tj)); total = tm['total'] / FPS; n = int(total * SR)
sc = tm['scenes']
if mode == 'music':
    mix = music(total, bpm=int(os.environ.get('POH_BPM_A', '100')), drums=True) * 0.9
    for k in (0, 7, 14, 21):                       # hook slams (frames, see Hook.tsx stagger)
        add(mix, thump(0.45 if k else 0.55), int((k + 3) / FPS * SR))
    for s in sc[1:]:
        add(mix, whoosh(0.18), int((s['start'] - 4) / FPS * SR))
    end = sc[-1]['start']
    for k in range(9):                              # grid covers snapping in
        add(mix, thump(0.12), int((end + 8 + k * 2) / FPS * SR))
else:
    voice = np.zeros(n)
    for s in sc:
        add(voice, load(os.path.join(vo_dir, s['wav'] + '.wav')), int(s['vo'] / FPS * SR))
    k = int(0.3 * SR)
    env = np.convolve(np.abs(voice), np.ones(k) / k, mode='same')
    env = np.clip(env / (env.max() * 0.25 + 1e-9), 0, 1)
    mix = voice * 1.0 + music(total, bpm=int(os.environ.get('POH_BPM_B', '92')), drums=False) * (0.30 - 0.20 * env) * 2.0
    for s in sc[1:]:
        add(mix, whoosh(0.07), int((s['start'] - 4) / FPS * SR))
    add(mix, thump(0.25), int(3 / FPS * SR))
mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
sf.write(out, np.stack([mix, mix], 1), SR)
print(out, round(len(mix) / SR, 2))
