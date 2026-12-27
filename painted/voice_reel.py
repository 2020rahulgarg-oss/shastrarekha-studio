#!/usr/bin/env python3
"""Mix 5 Cartesia lines (hook, s1, s2, s3, end) onto a painted reel and run the delivery checks.
usage: painted/voice_reel.py ID SRC_VIDEO CLIP_PREFIX [scene starts, default 7,16.4,26 end 35]
  clips: <CLIP_PREFIX>_hook.wav _s1 _s2 _s3 _end.wav   ->  post/<ID>.mp4 + prints a JSON check line
Run from the repo root."""
import json, sys, subprocess, os, re
ID, SRC, PRE = sys.argv[1:4]
starts = [float(x) for x in (sys.argv[4].split(',') if len(sys.argv) > 4 else ['7', '16.4', '26'])]
end0 = float(sys.argv[5]) if len(sys.argv) > 5 else 35.0
nxt = end0 + 7 * 0.34 + 0.12             # NEXT UP card appears 34% into the 7 s end screen
bounds = starts + [end0]
lines = [dict(t0=0.5, win=6.0, wav=f'{PRE}_hook.wav')]
for j, s in enumerate(starts):
    lines.append(dict(t0=round(s + 0.2, 2), win=round(bounds[j + 1] - s - 0.7, 2), wav=f'{PRE}_s{j + 1}.wav'))
lines.append(dict(t0=round(nxt, 2), win=round(end0 + 7 - nxt - 0.5, 2), wav=f'{PRE}_end.wav'))
os.makedirs('build/painted', exist_ok=True); os.makedirs('post', exist_ok=True)
plan = dict(video=SRC, out=f'build/painted/{ID}.vo.mp4', lines=lines); json.dump(plan, open(f'build/painted/{ID}.mix.json', 'w'))
r = subprocess.run(['python3', 'tools/vo_mix.py', f'build/painted/{ID}.mix.json'], capture_output=True, text=True, check=True).stdout
rep = [json.loads(l[7:]) for l in r.splitlines() if l.startswith('report ')]
out = f'post/{ID}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', plan['out'], '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-maxrate', '5M', '-bufsize', '10M', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out], check=True)
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
streams = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.split()
lu = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', lu)[-1])
mb = os.path.getsize(out) / 1e6
res = dict(id=ID, dur=round(dur(out), 2), src_dur=round(dur(SRC), 2), streams=sorted(set(streams)), lufs=I, mb=round(mb, 1),
           min_margin=min(x['margin_db'] for x in rep), max_speed=max(x['speed'] for x in rep), lines=rep)
res['ok'] = (abs(res['dur'] - res['src_dur']) <= 0.1 and res['streams'] == ['audio', 'video'] and abs(I + 14) <= 1.0
             and res['min_margin'] >= 6 and res['max_speed'] <= 1.10 and mb < 48)
print(json.dumps(res, ensure_ascii=False))
