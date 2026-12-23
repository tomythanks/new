#!/usr/bin/env python3
"""Voiceover from vo-lines.json, one line at a time with a pause between lines (voice.py finds line starts on pauses).
  python3 tts.py <project> [--engine kokoro|edge] [--voice af_heart | en-US-AvaNeural] [--speed 0.9]
kokoro: offline neural TTS, model from GitHub releases (works in Claude cloud sessions). edge: Microsoft edge-tts (needs network to
speech.platform.bing.com: GitHub Actions / Claude Code, usually blocked in claude.ai sessions).
Optional "say" key in a line = pronunciation text (the "text" stays for alignment). Writes <project>/voice.mp3"""
import os, sys, json, subprocess, asyncio
import numpy as np

proj = os.path.abspath(sys.argv[1]); A = sys.argv
arg = lambda k, d: A[A.index(k) + 1] if k in A else d
eng = arg("--engine", "kokoro"); spd = float(arg("--speed", "0.9")); gap = float(arg("--gap", "0.45"))
lines = json.load(open(os.path.join(proj, "vo-lines.json"), encoding="utf8"))
say = lambda l: l.get("say", l["text"]).replace("KJV", "K J V")
W = os.path.join(proj, "work"); os.makedirs(W, exist_ok=True)

if eng == "kokoro":
    import soundfile as sf
    from kokoro_onnx import Kokoro
    M = os.path.expanduser("~/kokoro"); os.makedirs(M, exist_ok=True)
    for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
        if not os.path.exists(os.path.join(M, f)):
            subprocess.check_call(["curl", "-sSL", "-o", os.path.join(M, f), f"https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/{f}"])
    k = Kokoro(os.path.join(M, "kokoro-v1.0.onnx"), os.path.join(M, "voices-v1.0.bin")); out = []; sr = 24000
    for l in lines:
        a, sr = k.create(say(l), voice=arg("--voice", "af_heart"), speed=spd, lang="en-us"); out += [a, np.zeros(int(sr * gap), np.float32)]
    sf.write(os.path.join(W, "tts.wav"), np.concatenate([np.zeros(int(sr * .15), np.float32)] + out), sr)
else:
    import edge_tts
    rate = f"{int(round((spd - 1) * 100)):+d}%"; parts = []

    async def go():
        for i, l in enumerate(lines):
            p = os.path.join(W, f"tts_{i:02d}.mp3"); await edge_tts.Communicate(say(l), arg("--voice", "en-US-AvaNeural"), rate=rate).save(p); parts.append(p)
    asyncio.run(go())
    sil = os.path.join(W, "gap.wav"); subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r=24000:cl=mono", "-t", str(gap), sil])
    lst = os.path.join(W, "tts_list.txt"); open(lst, "w").write("".join(f"file '{p}'\nfile '{sil}'\n" for p in parts))
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-ar", "24000", "-ac", "1", os.path.join(W, "tts.wav")])
subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(W, "tts.wav"), "-b:a", "160k", os.path.join(proj, "voice.mp3")])
print("OK", os.path.join(proj, "voice.mp3"))
