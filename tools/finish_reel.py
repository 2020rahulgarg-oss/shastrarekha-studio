#!/usr/bin/env python3
"""After each line in build/ID.vo.json has a "url" (Cartesia download_url), download the lines,
mix them under the music, and write post/ID.mp4 (upload size, <= 48 MB).
usage: tools/finish_reel.py ID"""
import json, sys, subprocess, os
i = sys.argv[1]; V = json.load(open(f'build/{i}.vo.json')); os.makedirs('post', exist_ok=True)
lines = []
for L in V['lines']:
    w = f"build/{i}_{L['k']}.wav"
    subprocess.run(['curl', '-sfL', '-m', '60', '-o', w, L['url']], check=True)
    lines.append(dict(t0=L['t0'], win=L['win'], wav=w))
json.dump(dict(video=f'build/{i}.music.mp4', music=f'build/{i}.music.wav', out=f'build/{i}.vo.mp4', lines=lines), open(f'build/{i}.mix.json', 'w'))
subprocess.run(['python3', 'tools/vo_mix.py', f'build/{i}.mix.json'], check=True)
out = f'post/{i}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'build/{i}.vo.mp4', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-maxrate', '5M', '-bufsize', '10M', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out], check=True)
mb = os.path.getsize(out) / 1e6; print(f'ready {out} {mb:.1f} MB'); assert mb < 49, 'too big for GitHub; raise crf'
