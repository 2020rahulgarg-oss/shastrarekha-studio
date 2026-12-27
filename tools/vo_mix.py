#!/usr/bin/env python3
"""Mix Cartesia voice lines under a reel's music and mux onto its video.
usage: vo_mix.py plan.json
plan.json = {"video": "in.mp4", "music": "music.wav" (optional; else taken from video),
             "out": "out.mp4", "lines": [{"t0": 0.5, "win": 6.0, "wav": "line.wav"}, ...]}
Output: H.264 copy, AAC 192k, loudness -14 LUFS / TP -1. Prints any line sped up to fit.
"""
import json, sys, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
P = json.load(open(sys.argv[1])); SR = 48000
def run(*a): return subprocess.run(a, check=True, capture_output=True)
mus_src = P.get("music")
if not mus_src:
    mus_src = "/tmp/_music.wav"; run("ffmpeg","-v","error","-y","-i",P["video"],"-vn","-ac","2","-ar",str(SR),mus_src)
mus, sr = sf.read(mus_src, always_2d=True)
if sr != SR: mus = resample_poly(mus, SR, sr, axis=0)
if mus.shape[1] == 1: mus = np.repeat(mus, 2, 1)
vo = np.zeros(len(mus)); spans = []
for L in P["lines"]:
    x, s = sf.read(L["wav"], always_2d=True); x = x.mean(1)
    if s != SR: x = resample_poly(x, SR, s)
    nz = np.where(np.abs(x) > 0.01)[0]
    if len(nz): x = x[max(nz[0]-int(.03*SR),0): nz[-1]+int(.08*SR)]
    d = len(x)/SR
    if d > L["win"]:
        f = min(d/L["win"], 1.18)
        open("/tmp/_a.raw","wb").write(x.astype("float32").tobytes())
        out = subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","/tmp/_a.raw","-af",f"atempo={f:.3f}","-f","f32le","-"],capture_output=True).stdout
        x = np.frombuffer(out,"float32").astype(float); print(f"line at {L['t0']}s: {d:.2f}s > {L['win']}s, sped x{f:.2f}")
    else: f = 1.0
    x = x/(np.sqrt(np.mean(x**2))+1e-9)*0.22
    i = int(L["t0"]*SR); n = min(len(x), len(vo)-i)
    if n > 0: vo[i:i+n] += x[:n]; spans.append((L["t0"], i, i + n, round(f, 3)))
env = np.convolve(np.abs(vo), np.ones(int(.15*SR))/int(.15*SR), "same")
g = np.clip(env/0.03, 0, 1); g = np.convolve(g, np.ones(int(.25*SR))/int(.25*SR), "same")
ducked = mus*(1-0.72*g)[:,None]
for t0, a, b, f in spans:  # per-line report: speed factor and voice-over-music margin (dB)
    m = np.sqrt(np.mean(ducked[a:b] ** 2)) + 1e-9; v = np.sqrt(np.mean(vo[a:b] ** 2)) + 1e-9
    print("report", json.dumps({"t0": t0, "speed": f, "margin_db": round(20 * np.log10(v / m), 1)}))
mix = ducked + vo[:,None]
pk = np.max(np.abs(mix)); mix = mix/pk*0.95 if pk > 0.95 else mix
sf.write("/tmp/_mix.wav", mix, SR)
run("ffmpeg","-v","error","-y","-i",P["video"],"-i","/tmp/_mix.wav","-map","0:v","-map","1:a","-c:v","copy",
    "-af","loudnorm=I=-14:TP=-1:LRA=11","-ar","48000","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart",P["out"])
print("ok", P["out"])
