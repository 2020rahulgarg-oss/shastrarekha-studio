#!/usr/bin/env python3
"""Turn one reel spec into an engine config + a voice plan.
usage: build_one.py specs/X.json build/X   ->  build/X.cfg.json, build/X.vo.json
Spec fields: id, pill (on-screen label, English, e.g. "PART 1.3" or "RAHASYA #4"), title (Hindi),
ep (palette/raga 1-6), hookStyle (0-3, optional), hook {icon,big,unit,icon2,q,flash[3]},
hookvo [direction, Hindi line], scenes: 9 x [icon, word, [direction, Hindi line], opts{big?,count?}],
next {icon, pill, title}. Icons must be names from engine/icons.js."""
import json, sys, re, os
sys.path.insert(0, os.path.dirname(__file__))
from data5 import COL, RAGA
CALM = re.compile('Wonder|Hushed|Tender|Calm|Meditative|Reverent|Poetic|Soft|Intimate|Emotional|Mystical')
LEAD = {1: 'santoor', 2: 'sitar', 3: 'bansuri', 4: 'shehnai', 5: 'synth', 6: 'harmonium'}
TEASE = ['ये सच जानकर चौंक जाओगे', 'ये बात कोई नहीं बताता', 'दिमाग़ घूम जाएगा', 'आख़िर तक देखना', 'ये राज़ बहुत पुराना है', 'सोचा भी नहीं होगा']
SHOUT = ['NO WAY?!', 'WHAT?!', 'FOR REAL?!', 'WAIT, WHAT?!', 'OMG!', 'SERIOUSLY?!']
S = json.load(open(sys.argv[1])); outp = sys.argv[2]
n = int(re.sub(r'\D', '', S['id']) or 0)
def scn(s):
    icon, word, vo, o = s; d = dict(icon=icon, word=word); d.update(o); d['dur'] = 8 if o.get('big') else 5.5; return d
sc = [scn(s) for s in S['scenes']]
cand = [i for i, s in enumerate(S['scenes']) if i >= 3 and not s[3].get('big') and not s[3].get('count') and CALM.search(s[2][0])]
if not cand: cand = [i for i, s in enumerate(S['scenes']) if i >= 2 and not s[3].get('big')]
if cand: sc[cand[0]]['calm'] = 1; sc[cand[0]]['dur'] = 7
h = dict(S['hook']); h.setdefault('tease', TEASE[n % 6]); h.setdefault('shout', SHOUT[(n * 5 + 1) % 6])
if h.get('unit') in ('वर्ष', 'साल'): h['unit'] = 'YEARS'
e = int(S.get('ep', 1))
v = dict(ep=e, pill=S['pill'], title=S['title'], col=COL[e], sceneDur=4, hook=h, hookStyle=S.get('hookStyle', n % 4), scenes=sc, next=S['next'])
cfg = dict(W=1080, H=1920, v=v, seed=S.get('seed', e * 10 + n % 10), scale=RAGA[e][0], root=RAGA[e][1], lead=S.get('lead', LEAD[e]))
json.dump(cfg, open(outp + '.cfg.json', 'w'), ensure_ascii=False)
lines = [dict(k='hook', t0=0.5, win=6.0, dir=S['hookvo'][0], text=S['hookvo'][1])]
rt = 7.0
for k, s in enumerate(S['scenes']):
    lines.append(dict(k=str(k + 1), t0=round(rt + .2, 2), win=sc[k]['dur'] - 1.0, dir=s[2][0], text=s[2][1])); rt += sc[k]['dur']
lines.append(dict(k='end', t0=round(rt + 1.0, 2), win=5.0, dir='Curious and smiling, a teaser', text=S.get('endvo', f"अगले भाग में… {S['next']['title']}!")))
json.dump(dict(id=S['id'], total=round(rt + 7, 1), lines=lines), open(outp + '.vo.json', 'w'), ensure_ascii=False, indent=1)
print('built', S['id'], 'length', round(rt + 7, 1), 's')
