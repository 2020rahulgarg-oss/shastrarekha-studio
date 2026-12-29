#!/usr/bin/env python3
"""Recut a 42 s painted reel to story-first. usage: recut_painted.py SRC OUT "line1|line2" "next title" PART
0-6.1 s: finished story pictures + big Hindi question under the original hook voice; then the 3 scenes; 1.8 s end card."""
import sys,subprocess,os,glob
from playwright.sync_api import sync_playwright
SRC,OUT,Q,NXT,PART=sys.argv[1:6];os.makedirs('build',exist_ok=True);X=OUT.split('/')[-1][:-4]
F=os.path.abspath('node_modules/@fontsource/baloo-2/files');css=f"<style>@font-face{{font-family:B;font-weight:800;src:url(file://{F}/baloo-2-devanagari-800-normal.woff2);unicode-range:U+0900-097F}}@font-face{{font-family:B;font-weight:800;src:url(file://{F}/baloo-2-latin-800-normal.woff2);unicode-range:U+0-FF,U+2026}}*{{margin:0}}body{{width:1080px;height:1920px;font:800 130px/1.18 B;text-align:center;color:#fff;-webkit-text-stroke:26px #14060f;paint-order:stroke fill}}</style>"
a,b=Q.split('|');pages={'q':f"<body style='background:linear-gradient(rgba(16,4,28,.97),rgba(16,4,28,.97) 30%,transparent 39%)'><div style='padding-top:215px'>{a}<br><span style='color:#ffd23f'>{b}</span></div>",
'e':f"<body style='background:radial-gradient(circle at 50% 40%,#8a2436,#14062a 75%)'><div style='padding-top:640px;font-size:76px'>अगला भाग</div><div style='color:#ffd23f;font-size:124px;padding:0 60px'>{NXT}</div><div style='font-size:44px;-webkit-text-stroke:10px #14060f;padding-top:80px'>@shastrarekha</div>"}
exe=next(p for p in ['/usr/bin/google-chrome',*glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')] if os.path.exists(p))
with sync_playwright() as p:
    br=p.chromium.launch(executable_path=exe,args=['--allow-file-access-from-files']);pg=br.new_page(viewport={'width':1080,'height':1920})
    for k,h in pages.items():
        open(f'build/{X}_{k}.html','w').write('<meta charset=utf-8>'+css+h);pg.goto('file://'+os.path.abspath(f'build/{X}_{k}.html'));pg.evaluate('document.fonts.ready');pg.screenshot(path=f'build/{X}_{k}.png',omit_background=True)
    br.close()
for i,t in enumerate((25.4,34.4,15.9)):subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',SRC,'-frames:v','1',f'build/{X}_s{i}.png'],check=True)
inp=['-i',SRC];[inp.extend(['-i',f'build/{X}_s{i}.png']) for i in range(3)];inp+=['-loop','1','-t','6.1','-r','30','-i',f'build/{X}_q.png','-loop','1','-t','1.8','-r','30','-i',f'build/{X}_e.png']
fr=[61,61,61];z=''.join(f"[{i+1}:v]scale=2160:-1,zoompan=z='1.06+0.0014*on':x='iw/2-iw/zoom/2':y='ih*0.55-ih/zoom*0.55':d={fr[i]}:s=1080x1920:fps=30,setsar=1[z{i}];" for i in range(3))
fc=z+"[z0][z1][z2]concat=n=3:v=1[z];[z][4:v]overlay=shortest=1,format=yuv420p,setsar=1[i];[0:v]trim=7:35,setpts=PTS-STARTPTS,setsar=1,format=yuv420p[m];[5:v]format=yuv420p,setsar=1[e];[i][m][e]concat=n=3:v=1[v];[0:a]atrim=0.3:6.4,asetpts=PTS-STARTPTS,afade=t=out:st=5.9:d=0.2[a1];[0:a]atrim=7:36.8,asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=29:d=0.8[a2];[a1][a2]concat=n=2:v=0:a=1[a]"
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',fc,'-map','[v]','-map','[a]','-r','30','-c:v','libx264','-preset','fast','-crf','21','-maxrate','6M','-bufsize','12M','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUT],check=True)
