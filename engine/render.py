import asyncio, sys, json, subprocess, os
from playwright.async_api import async_playwright
# usage: render.py page.html cfg.json out.mp4 [stills t1,t2,...]
page, cfgf, out = sys.argv[1:4]; stills = sys.argv[4] if len(sys.argv) > 4 else None
cfg = json.load(open(cfgf)); W, H = cfg['W'], cfg['H']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': W, 'height': H})
        await pg.add_init_script(f'window.CFG={json.dumps(cfg)};')
        await pg.goto('file://' + os.path.abspath(page)); await pg.wait_for_function('window.READY===true', timeout=60000)
        D = await pg.evaluate('window.DUR')
        P = await pg.evaluate('window.PLAN')
        if P is not None:
            sc = P['scenes']; json.dump({'dur': D, 'scenes': sc, 'hookHits': P['hookHits'], 'hookEnd': sc[0]['t1'], 'endStart': sc[-1]['t0'], 'seed': cfg.get('seed', 3), 'scale': cfg.get('scale', [0, 2, 4, 7, 9]), 'root': cfg.get('root', 146.83), 'heart': P.get('heart', []), 'boom': P.get('boom', 0), 'bpm': P.get('bpm', 112), 'lead': cfg.get('lead', 'synth')}, open(out[:-4] + '_plan.json', 'w'))
        if stills:
            for t in stills.split(','):
                await pg.evaluate(f'render({t})'); await pg.screenshot(path=f'{out}_{t}.jpg', type='jpeg', quality=85)
        else:
            tmp = out[:-4] + '.tmp.mp4'
            mr = '10M' if W > H else '12M'
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-maxrate', mr, '-bufsize', '24M', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
            n = int(os.environ.get('NFRAMES', round(D * 30)))
            import base64
            for i in range(n):
                u = await pg.evaluate(f"(render({i / 30}), document.getElementById('c').toDataURL('image/jpeg', .92))"); ff.stdin.write(base64.b64decode(u.split(',', 1)[1]))
            ff.stdin.close(); ff.wait(); os.rename(tmp, out)
        await b.close()
asyncio.run(main())
