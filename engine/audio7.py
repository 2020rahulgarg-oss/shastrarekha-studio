"""v7 score: arranged in sections that follow the picture.
cold open (drone+heartbeat+riser) -> BOOM drop (full) -> verse (light groove) -> build -> drop on big reveal -> calm (tanpura + flute) -> final drop on end.
96 bpm, motif seeded per video, lead instrument per episode. usage: audio7.py plan.json out.wav"""
import json, sys, numpy as np
SR = 44100
P = json.load(open(sys.argv[1])); D = P['dur']; N = int((D + 2) * SR)
L = np.zeros(N); R = np.zeros(N); duck = np.ones(N)
seed = P.get('seed', 3); rs = np.random.RandomState(seed)
SC = P.get('scale', [0, 2, 4, 7, 9]); ROOT = P.get('root', 146.83); LEAD = P.get('lead', 'synth')
def nf(d, o=0): q, i = divmod(d, len(SC)); return ROOT * 2 ** ((SC[i] + 12 * (q + o)) / 12)
def add(t, x, g=1.0, pan=0.0, side=False):
    i = int(t * SR)
    if i < 0 or i >= N: return
    x = x[:N - i] * g
    if side: x = x * duck[i:i + len(x)]
    L[i:i + len(x)] += x * (1 - max(0, pan)); R[i:i + len(x)] += x * (1 + min(0, pan))
def tt(d): return np.arange(max(1, int(d * SR))) / SR
def env(t, a, d): return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def edge(t, d, r=.03): return np.minimum(1, np.maximum(0, (d - t) / r))
# ---- drums
def kick(): t = tt(.45); f = 45 + 150 * np.exp(-t * 35); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6))
def clap():
    t = tt(.3); n = rs.randn(len(t)); e = sum(np.exp(-np.maximum(0, t - k) * 60) * (t >= k) for k in (0, .012, .024)) + .4 * np.exp(-t * 14); return n * e * .6
def hat(o=.05): t = tt(o); x = np.diff(np.concatenate([[0], rs.randn(len(t))])); return x * np.exp(-t * (60 if o < .1 else 15)) * .4
def shaker(): t = tt(.09); x = np.diff(np.concatenate([[0], rs.randn(len(t))])); return x * np.sin(np.pi * t / .09) ** 2 * .3
def snare(): t = tt(.25); return (rs.randn(len(t)) * .7 + np.sin(2 * np.pi * 190 * t) * .5) * np.exp(-t * 18)
def dhol_lo(): t = tt(.5); f = 70 + 60 * np.exp(-t * 18); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + rs.randn(len(t)) * np.exp(-t * 40) * .3
def dhol_hi(): t = tt(.18); return (np.sin(2 * np.pi * 420 * t) * .6 + rs.randn(len(t)) * .5) * np.exp(-t * 30)
def tabla_na(): t = tt(.35); return (np.sin(2 * np.pi * 520 * t) + .4 * np.sin(2 * np.pi * 1040 * t)) * np.exp(-t * 9) * .5
def tabla_ge(): t = tt(.5); f = 90 + 40 * np.exp(-t * 6); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) * .7
# ---- fx
def boom():
    t = tt(2.2); f = 30 + 160 * np.exp(-t * 5); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    nz = np.convolve(rs.randn(len(t)) * np.exp(-t * 5), np.ones(8) / 8, 'same'); return np.tanh(1.8 * (s + .6 * nz))
def hit(): t = tt(.7); return np.tanh(1.5 * (np.sin(2 * np.pi * (70 + 220 * np.exp(-t * 25)) * t) * np.exp(-t * 6) + rs.randn(len(t)) * np.exp(-t * 14) * .7))
def soft_whoosh(d=.7): t = tt(d); x = np.convolve(rs.randn(len(t)), np.ones(30) / 30, 'same'); return x * np.sin(np.pi * t / d) ** 2 * 2.5
def heartbeat():
    t = tt(.6); b = lambda o: np.sin(2 * np.pi * 52 * np.maximum(0, t - o)) * np.exp(-np.maximum(0, t - o) * 14) * (t >= o); return np.tanh(2 * (b(0) + .7 * b(.18)))
def riser(d): t = tt(d); f = 150 + 2400 * (t / d) ** 2.2; return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .35 + np.convolve(rs.randn(len(t)), [1, -1], 'same') * .25) * (t / d) ** 2
def tick(): t = tt(.035); return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 110) * .5
def chime(f): t = tt(2.5); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.5 + k)) / k for k in (1, 2.76, 5.4)) * .4
# ---- melodic instruments
def inst(name, f, d):
    t = tt(d)
    if name == 'santoor':
        x = sum(np.sin(2 * np.pi * f * h * 1.0008 ** h * t) * np.exp(-t * (3 + h * 1.5)) / h for h in range(1, 7)); return x * np.minimum(1, t / .002)
    if name == 'sitar':
        ff = f * (1 + .012 * np.exp(-t * 20)); ph = 2 * np.pi * np.cumsum(ff) / SR
        x = sum(np.sin(ph * h) * np.exp(-t * (1.5 + h * .4)) * (1 / h ** .6) for h in range(1, 14)); return np.tanh(1.4 * x) * np.minimum(1, t / .003) * .6
    if name == 'bansuri':
        ph = 2 * np.pi * np.cumsum(f * (1 + .009 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / .2))) / SR
        return (np.sin(ph) + .25 * np.sin(2 * ph) + .08 * np.sin(3 * ph) + rs.randn(len(t)) * .04) * np.minimum(1, t / .06) * edge(t, d, .08)
    if name == 'shehnai':
        ph = 2 * np.pi * np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 6 * t))) / SR
        x = sum(np.sin(ph * h) * (1 / h if h % 2 else .5 / h) * (1.6 if 3 <= h <= 6 else 1) for h in range(1, 12)); return np.tanh(1.2 * x) * .5 * np.minimum(1, t / .04) * edge(t, d, .06)
    if name == 'harmonium':
        x = sum((np.sin(2 * np.pi * f * h * t) + np.sin(2 * np.pi * f * 1.004 * h * t)) / h ** 1.1 for h in range(1, 9)); return np.tanh(x * .7) * .55 * np.minimum(1, t / .05) * edge(t, d, .08)
    ph = 2 * np.pi * np.cumsum(f * (1 + .006 * np.sin(2 * np.pi * 5.5 * t))) / SR   # synth
    x = sum(np.sin(ph * h) / h * .72 ** (h - 1) for h in range(1, 9)) + .5 * sum(np.sin(ph * 1.006 * h) / h for h in range(1, 6)); return np.tanh(1.3 * x) * env(t, .006, d * .7) * edge(t, d)
def pad(fs, d): t = tt(d); x = sum(np.sin(2 * np.pi * f * t * k) for f in fs for k in (1, 1.003, .997)); return x / len(fs) * np.minimum(1, t / .5) * edge(t, d, .5) * .35
def b808(f, d): t = tt(d); return np.tanh(2.5 * np.sin(2 * np.pi * f * t)) * np.exp(-t / (d * .8))
def tanpura(d):
    out = np.zeros(int(d * SR)); pat = [nf(-1, -1) * 1.0 if False else ROOT * 1.5 / 2, ROOT, ROOT, ROOT / 2]; k = 0; t0 = 0
    while t0 < d:
        f = pat[k % 4]; n = min(int(2.4 * SR), len(out) - int(t0 * SR)); t = np.arange(n) / SR
        x = sum(np.sin(2 * np.pi * f * h * t + h) * (1 / h) * (1 + .5 * np.sin(2 * np.pi * .7 * t * h)) for h in range(1, 10)) * np.exp(-t * .9) * np.minimum(1, t / .02)
        out[int(t0 * SR):int(t0 * SR) + n] += x * .18; t0 += .9; k += 1
    return out * edge(np.arange(len(out)) / SR, d, .6)
# ---- motif (seeded per video)
RHY = [[(0, .75), (.75, .25), (1, .5), (1.5, .5), (2, 1), (3, .5), (3.5, .5)], [(0, .5), (.5, .5), (1, 1), (2, .5), (2.5, .25), (2.75, .25), (3, 1)], [(0, 1), (1, .5), (1.5, .5), (2, .75), (2.75, .25), (3, 1)]]
mr = np.random.RandomState(seed * 7 + 1)
def make_motif():
    r = RHY[mr.randint(3)]; d = mr.randint(2, 5); out = []
    for b, l in r: d = int(np.clip(d + mr.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(SC) + 3)); out.append((b, d, l))
    out[-1] = (out[-1][0], [0, 2, 4][mr.randint(3)], out[-1][2]); return out
MA, MB = make_motif(), make_motif()
bpm = P.get('bpm', 96); b = 60 / bpm; B0 = P['boom']; scenes = P['scenes']
def section(t):
    if t < B0: return 'open'
    for s in scenes:
        if s['t0'] <= t < s['t1']:
            if s['kind'] == 'hook': return 'drop'
            if s['kind'] == 'end': return 'drop' if t >= s['t0'] + 1.3 else 'build'
            if s.get('calm'): return 'calm'
            if s.get('big'): return 'drop' if t >= s['t0'] + 1.2 else 'build'
            nxt = [x for x in scenes if x['t0'] > s['t0']]
            if nxt and (nxt[0].get('big') or nxt[0]['kind'] == 'end') and t >= s['t1'] - 1.6: return 'build'
            return 'verse'
    return 'verse'
# ---- cold open
t = tt(B0); add(0, (np.sin(2 * np.pi * ROOT / 2 * t) + .5 * np.sin(2 * np.pi * ROOT * .75 * t)) * np.minimum(1, t / .3) * .25, .8)
for h in P['heart']: add(h, heartbeat(), 1.0)
add(max(0, B0 - 1.2), riser(1.2), .7)
for k in range(10): add(B0 - .5 + k * .05, tick(), .3 + k * .05)
# ---- beat grid
prog = [0, 5, 3, 4]; beat_i = 0; tq = B0; calm_done = set()
while tq < D - .3:
    sec = section(tq); bar = beat_i // 4; q = beat_i % 4; root = prog[bar % 4]
    if q == 0 and sec != 'calm':
        i = int(tq * SR); k = np.minimum(1, np.arange(min(int(4 * b * SR), N - i)) / (b * SR * .45)) ** .7
        kk = np.tile(k[:int(b * SR)], 4)[:len(k)]; duck[i:i + len(kk)] = .4 + .6 * kk if sec == 'drop' else .75 + .25 * kk
    if sec == 'drop':
        add(tq, kick(), .95)
        if q in (1, 3): add(tq, clap(), .5)
        for s16 in range(4): add(tq + s16 * b / 4, hat(.05 if s16 % 2 == 0 else .03), .2 if s16 % 2 == 0 else .12, .35 if s16 % 2 else -.35)
        add(tq, dhol_lo(), .5, -.2); add(tq + b * .5, dhol_hi(), .3, .3); add(tq + b * .75, dhol_hi(), .2, .3)
        if q in (0, 2): add(tq, b808(nf(root - 5, -1) / 2, b * 1.8), .45, 0, True)
    elif sec == 'verse':
        if q in (0, 2): add(tq, kick(), .55)
        if q in (1, 3): add(tq, clap(), .22)
        add(tq, tabla_ge() if q == 0 else tabla_na(), .35, -.2); add(tq + b / 2, tabla_na(), .22, .25)
        for e8 in range(2): add(tq + e8 * b / 2, shaker(), .25, .4)
        if q == 0: add(tq, b808(nf(root - 5, -1) / 2, b * 3.5), .22, 0, True)
    elif sec == 'build':
        add(tq, kick(), .6); n = 2 if q < 2 else 4
        for r in range(n): add(tq + r * b / n, snare(), .15 + .1 * q)
    if q == 0 and sec in ('drop', 'verse', 'build'):
        add(tq, pad([nf(root - 5), nf(root - 3), nf(root - 1)], 4 * b), .45 if sec == 'drop' else .35, 0, True)
    if q == 0 and sec in ('drop', 'verse'):
        m = MA if bar % 4 != 2 else MB; sh = 1 if bar % 4 == 1 else 0
        for (bt, dg, ln) in m:
            st = tq + bt * b
            if st < D - .3 and section(st) == sec: add(st, inst(LEAD, nf(dg + sh, 1), ln * b * .95), (.2 if sec == 'drop' else .14), -.12, True)
    beat_i += 1; tq += b
# ---- calm sections: tanpura + bansuri phrase, chimes
for s in scenes:
    if s.get('calm'):
        d = s['t1'] - s['t0']; add(s['t0'], tanpura(d + .6), .6)
        ph = [(0, 4, 1.2), (1.3, 3, .6), (2.0, 2, .6), (2.7, 1, .8), (3.6, 0, 2.2)]
        for (o, dg, ln) in ph: add(s['t0'] + .5 + o, inst('bansuri', nf(dg, 1), ln), .16, .15)
        add(s['t0'] + .2, chime(nf(4, 2)), .35, .3)
# ---- fx at structure points
add(B0, boom(), 1.2); add(B0, hit(), .6)
for h in P['hookHits'][1:]: add(h, hit(), .5, rs.uniform(-.3, .3))
for s in scenes:
    if s['kind'] == 'hook': continue
    add(s['t0'] - .5, soft_whoosh(), .5, rs.uniform(-.4, .4))
    if s['kind'] == 'scene':
        if s.get('count'):
            for k in range(14): add(s['t0'] + .55 + k * .1, tick(), .25)
        if s.get('big'): add(s['t0'] + .1, riser(1.1), .4); add(s['t0'] + 1.2, boom(), .9); add(s['t0'] + 1.2, hit(), .5)
        elif not s.get('calm'): add(s['t0'] + .55, chime(nf(mr.randint(0, len(SC)), 2)), .12, mr.uniform(-.4, .4))
    if s['kind'] == 'end':
        for k, d2 in enumerate([0, .3, .6]): add(s['t0'] + .7 + d2, hit(), .5 + .15 * k)
        add(s['t0'] + 1.3, boom(), .7)
mix = np.stack([L, R], 1)[:int(D * SR)]
mix = np.tanh(mix / (np.percentile(np.abs(mix), 99.7) + 1e-9) * 1.05); mix /= np.abs(mix).max(); mix *= .89
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
import scipy.io.wavfile as wf; wf.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print('ok', D)
