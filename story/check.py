#!/usr/bin/env python3
"""QA for a finished story reel. usage: check.py ID  -> prints JSON, writes build/ID_sheet.jpg (one frame per spoken phrase, in order)"""
import sys,json,subprocess,re,os
ID=sys.argv[1];V=f'../post/{ID}.mp4';TL=json.load(open(f'build/{ID}.tl.json'));S=json.load(open(f'stories/{ID}.json'));J=open(f'stories/{ID}.js').read()
r=lambda *a:subprocess.run(a,capture_output=True,text=True)
d=float(r('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',V).stdout);st=r('ffprobe','-v','error','-show_entries','stream=codec_name,width,height','-of','csv=p=0',V).stdout.split()
lu=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r('ffmpeg','-hide_banner','-i',V,'-af','ebur128','-f','null','-').stderr)[-1])
bl=r('ffmpeg','-hide_banner','-i',V,'-vf','blackdetect=d=0.4:pix_th=0.06','-an','-f','null','-').stderr.count('black_start')
ts=[.3]+[(p[0]+p[1])/2+.12 for L in TL['lines'] for p in L['ph']]+[TL['end0']+1]
fs=[]
for i,t in enumerate(ts):
    f=f'build/_q{i:02d}.jpg';subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t:.2f}','-i',V,'-frames:v','1','-vf','scale=300:-1',f]);fs.append(f)
rows=-(-len(fs)//9);subprocess.run(['ffmpeg','-v','error','-y','-start_number','0','-i','build/_q%02d.jpg','-vf',f'tile=9x{rows}','-frames:v','1',f'build/{ID}_sheet.jpg']);[os.remove(f) for f in fs]
text=json.dumps(S,ensure_ascii=False)+J
bad=[w for w in ['follow','subscribe','फॉलो','फ़ॉलो','सब्सक्राइब'] if w in text.lower()]
o=dict(id=ID,dur=round(d,1),streams=st,lufs=lu,mb=round(os.path.getsize(V)/1e6,1),black=bl,first_voice=TL['lines'][0]['t0'],source=('src:' in J),banned=bad)
o['ok']=30<=d<=62 and 'h264,1080,1920' in st and 'aac' in st and abs(lu+14)<=1.2 and o['mb']<48 and bl==0 and o['source'] and not bad and o['first_voice']<=.2
print(json.dumps(o,ensure_ascii=False))
