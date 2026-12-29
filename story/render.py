#!/usr/bin/env python3
"""usage: render.py ID [stills t1,t2,..]   -> ../post/ID.mp4 (or build/ID_t.jpg)"""
import sys,json,subprocess,base64,os,glob
from multiprocessing import Process
from playwright.sync_api import sync_playwright
ID=sys.argv[1];TL=json.load(open(f'build/{ID}.tl.json'));FPS=30;N=round(TL['dur']*FPS)
EXE=next((p for p in ['/usr/bin/google-chrome',*glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')] if os.path.exists(p)),None)
def page(p):
    b=p.chromium.launch(executable_path=EXE,args=['--allow-file-access-from-files']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('JS',e));pg.add_init_script('window.TL='+json.dumps(TL)+';');pg.goto('file://'+os.path.abspath('story.html'));pg.wait_for_function('window.READY===true');return b,pg
def shot(pg,t):return base64.b64decode(pg.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/jpeg',.94))").split(',',1)[1])
def part(k,a,b):
    with sync_playwright() as p:
        br,pg=page(p);ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',f'build/{ID}.{k}.mp4'],stdin=subprocess.PIPE)
        for i in range(a,b):ff.stdin.write(shot(pg,i/FPS))
        ff.stdin.close();ff.wait();br.close()
if len(sys.argv)>2:
    with sync_playwright() as p:
        br,pg=page(p)
        for t in sys.argv[2].split(','):open(f'build/{ID}_{t}.jpg','wb').write(shot(pg,float(t)))
        br.close()
else:
    n=os.cpu_count() or 2;c=[round(N*i/n) for i in range(n+1)];ps=[Process(target=part,args=(i,c[i],c[i+1])) for i in range(n)];[p.start() for p in ps];[p.join() for p in ps]
    open(f'build/{ID}.txt','w').write(''.join(f"file '{ID}.{i}.mp4'\n" for i in range(n)));os.makedirs('../post',exist_ok=True)
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',f'build/{ID}.txt','-i',f'build/{ID}.wav','-c:v','libx264','-preset','medium','-crf','20','-maxrate','8M','-bufsize','16M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart',f'../post/{ID}.mp4'],check=True)
    print('ok',f'../post/{ID}.mp4')
