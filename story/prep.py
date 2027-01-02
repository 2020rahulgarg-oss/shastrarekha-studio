#!/usr/bin/env python3
"""Voice -> timeline. usage: prep.py ID   (needs vo/ID/0.wav.. one per line)
Tightens long pauses, works out when each phrase is spoken, makes music, writes build/ID.wav and build/ID.tl.json"""
import json,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
ID=sys.argv[1];S=json.load(open(f'stories/{ID}.json'));SR=48000;TEMPO=1.0 if 'tone' in S and len(next(iter(S['tone'].values()))[0])>2 else 1.05;MAXGAP=.30;BETWEEN=.22
BREAKS='tone' in S and len(next(iter(S['tone'].values()))[0])>2  # takes voiced with ~1.1 s breaks between phrases
def segs(x,need,ph):
    """Split a spoken line into its written phrases: use the longest pauses, checked against expected length; never fails."""
    e=np.sqrt(np.convolve(x**2,np.ones(1440)/1440,'same'));on=np.where(e>.012)[0];a0,b0=on[0],on[-1]
    gi=np.where(np.diff(on)>.05*SR)[0];gaps=[(on[i],on[i+1]) for i in gi]
    big=sorted(g for g in gaps if (g[1]-g[0])/SR>1.15)
    if BREAKS and len(big)==need-1:  # the written breaks are the longest silences: cut exactly there
        st=[a0]+[c[1] for c in big];en=[c[0] for c in big]+[b0];return list(zip(st,en))
    w=np.cumsum([len(p) for p in ph])/sum(len(p) for p in ph);cuts=[];lo=a0
    for j in range(need-1):
        ex=a0+w[j]*(b0-a0);best=max((g for g in gaps if g[0]>lo),key=lambda g:(g[1]-g[0])/SR-.55*abs((g[0]+g[1])/2-ex)/SR,default=None)
        if best is None or abs((best[0]+best[1])/2-ex)>1.3*SR:
            m=int(max(ex,lo+.15*SR));best=(m,m+1);print(f'NOTE phrase {j+1} "{ph[j]}": no clear pause, cut by length')
        cuts.append(best);lo=best[1]
    st=[a0]+[c[1] for c in cuts];en=[c[0] for c in cuts]+[b0];return list(zip(st,en))
import os
def trim(x):
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'));on=np.where(e>.01)[0]
    return x[max(0,on[0]-600):min(len(x),on[-1]+1800)] if len(on) else x
def gap_after(p):  # pause after a phrase, from its punctuation: '…' = dramatic pause
    p=p.strip();return .38 if p.endswith('…') else .26 if p[-1:] in '।.!?' else .18 if p.endswith(',') else .14
TONE=S.get('tone',{})
t=.10;vo=[];tl=[]
for i,ph in enumerate(S['lines']):
    if all(os.path.exists(f'vo/{ID}/{i}_{j}.wav') for j in range(len(ph))):  # phrase mode: one take per phrase
        L={'t0':t,'ph':[]}
        for j,p in enumerate(ph):
            c,sr=sf.read(f'vo/{ID}/{i}_{j}.wav');c=c if c.ndim==1 else c.mean(1);assert sr==SR;c=trim(c)
            pace=S.get('pace',1.05) if i<len(S['lines'])-2 else 1.0  # story body a touch quicker; the ending unhurried
            if pace!=1:c=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={pace}','-f','f32le','-'],input=c.astype('float32').tobytes(),capture_output=True).stdout,'float32').astype(float)
            vol=(TONE.get(str(i)) or [[1,1]]*len(ph))[j][1];c=c/np.sqrt(np.mean(c[np.abs(c)>.02]**2)+1e-9)*.16*vol
            f=300;c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
            vo.append((t,c));L['ph'].append([round(t,3),round(t+len(c)/SR,3),p]);t+=len(c)/SR
            if j<len(ph)-1:t+=gap_after(p)
        L['t1']=t;tl.append(L);t+=max(.3,gap_after(ph[-1]));continue
    x,sr=sf.read(f'vo/{ID}/{i}.wav');x=x if x.ndim==1 else x.mean(1);assert sr==SR
    x=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={TEMPO}','-f','f32le','-'],input=x.astype('float32').tobytes(),capture_output=True).stdout
    x=np.frombuffer(x,'float32').astype(float);sg=segs(x,len(ph),ph)
    if str(i) in S.get('cuts',{}):  # optional manual pauses [[a,b],..] in seconds of the original clip
        e=np.sqrt(np.convolve(x**2,np.ones(1440)/1440,'same'));on=np.where(e>.012)[0];cs=[(int(a/TEMPO*SR),int(b/TEMPO*SR)) for a,b in S['cuts'][str(i)]]
        sg=list(zip([on[0]]+[c[1] for c in cs],[c[0] for c in cs]+[on[-1]]));x=x/np.sqrt(np.mean(x[sg[0][0]:sg[-1][1]]**2))*.2
    L={'t0':t,'ph':[]}
    tn=TONE.get(str(i))  # performed script: [speed, volume, pause_after] per phrase, applied here (Cartesia ignores most mid-take speed tags)
    if tn:ref=np.sqrt(np.mean(np.concatenate([x[a:b] for a,b in sg])**2))+1e-9
    for j,(a,b) in enumerate(sg):
        a=max(0,a-1400);b=min(len(x),b+2400);c=x[a:b].copy()
        if tn:
            sp=min(1.16,tn[j][0]*(S.get('pace',1.05) if i<len(S['lines'])-2 else 1.0))
            if abs(sp-1)>.005:c=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={sp:.3f}','-f','f32le','-'],input=c.astype('float32').tobytes(),capture_output=True).stdout,'float32').astype(float)
            c=c/ref*.16*tn[j][1]
        f=300;c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
        vo.append((t,c));L['ph'].append([round(t,3),round(t+len(c)/SR,3),ph[j]]);t+=len(c)/SR
        if j<len(sg)-1:t+=(tn[j][2]*S.get('pausek',1) if tn and len(tn[j])>2 else min(MAXGAP,(sg[j+1][0]-sg[j][1])/SR)*.7)
    L['t1']=t;tl.append(L);t+=(tn[-1][2]*S.get('pausek',1) if tn and len(tn[-1])>2 else BETWEEN)
t+=S.get('hold',1.0)  # let the last scene settle before the end card
D=round(t+S['end'],2);N=int(D*SR);v=np.zeros(N)
for a,c in vo:
    i=int(a*SR);v[i:i+len(c)]+=c[:N-i]
# ---- music: tanpura, low drum, flute motif (bhairav-like), different per seed
rng=np.random.default_rng(S['seed']);T=np.arange(N)/SR;r=S['root'];m=np.zeros(N)
def add(buf,at,y,g=1):
    i=int(at*SR);n=min(len(y),N-i)
    if n>0 and i>=0:buf[i:i+n]+=y[:n]*g
def pluck(f,d=3.):
    k=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*f*h*k*(1+.00006*h*h))*np.exp(-k*(.9+.35*h))/h**.8 for h in range(1,11))*np.minimum(1,k/.006)
for i,at in enumerate(np.arange(0,D,.8)):add(m,at,pluck([r*.75,r,r,r/2][i%4]),.05)
def drum(f=62):
    k=np.arange(int(.7*SR))/SR;return np.sin(2*np.pi*(f*k+18*(1-np.exp(-k*22))/22*2.2))*np.exp(-k*6)
B=.8
tL=tl[-1]['t0']
for i,at in enumerate(np.arange(0,tL-.3,B/2)):
    p=i%8
    if p in(0,3,6):add(m,at,drum(58 if p==0 else 84),.30 if p==0 else .13)
sc=np.array(S.get('scale',[0,1,4,5,7,8,11,12]));pos=4
def flute(f,d):
    k=np.arange(int(d*SR))/SR;vib=1+.006*np.sin(2*np.pi*5.2*k)*np.minimum(1,k/.4);ph=2*np.pi*np.cumsum(f*vib)/SR
    y=np.sin(ph)+.28*np.sin(2*ph)+.08*np.sin(3*ph)+.03*rng.standard_normal(len(k));return y*np.minimum(1,k/.09)*np.minimum(1,(d-k)/.18)
at=B*2
while at<tL-.2:
    d=rng.choice([B/2,B,B,B*1.5]);pos=int(np.clip(pos+rng.choice([-2,-1,-1,1,1,2]),0,7))
    if rng.random()<.75:add(m,at,flute(2*r*2**(sc[pos]/12),d*1.1),.030)
    at+=d
def boom():
    k=np.arange(int(1.6*SR))/SR;return np.sin(2*np.pi*(40*k+30*(1-np.exp(-k*9))/9))*np.exp(-k*2.6)+.12*rng.standard_normal(len(k))*np.exp(-k*14)
def whoosh():
    n=int(.45*SR);y=sosfilt(butter(2,[500,3500],'band',fs=SR,output='sos'),rng.standard_normal(n));return y*np.hanning(n)
for L in tl[1:]:add(m,L['t0']-.32,whoosh(),.11)
for at in [tl[a]['ph'][b][0] for a,b in S.get('booms',[[0,1],[3,0],[4,1],[7,1]]) if a<len(tl)-1]:add(m,at-.03,boom(),.42)
# ---- a warm ending: the melody comes home to the root over a soft major chord, bells, long fade
def bell(f,d=4.):
    k=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*k)*np.exp(-k*dc) for h,a,dc in[(1,1,1.1),(2.0,.5,1.8),(2.76,.3,2.6),(5.4,.12,4)])*np.minimum(1,k/.004)
def pad(f0,d):
    k=np.arange(int(d*SR))/SR;y=sum(np.sin(2*np.pi*f0*q*k+.3*np.sin(2*np.pi*.2*k))*a for q,a in[(1,1),(1.5,.6),(2,.5),(2.5198,.35),(3,.2)])
    return y*np.minimum(1,k/1.8)*np.minimum(1,(d-k)/2.5)
add(m,tL-.3,pad(r,D-tL+.3),.05)
cad=[7,4,2,4,0];c0=tL+.4
for q,n in enumerate(cad):
    d=B*1.5 if q<len(cad)-1 else max(1.5,D-c0-.8);add(m,c0,flute(2*r*2**(n/12),d),.028 if q<len(cad)-1 else .024);c0+=B*1.5
add(m,tL-.05,bell(4*r),.07);add(m,t,bell(4*r*1.5),.05);add(m,t+.9,bell(4*r),.06)
env=np.convolve(np.abs(v),np.ones(7200)/7200,'same');g=np.convolve(np.clip(env/.03,0,1),np.ones(9600)/9600,'same')
m*=np.minimum(1,(D-T)/2.2);mix=v+m*(1-.45*g);mix/=max(1,np.abs(mix).max()/.95)
sf.write(f'build/{ID}.raw.wav',mix,SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'build/{ID}.raw.wav','-af','loudnorm=I=-14:TP=-1:LRA=11','-ar','48000',f'build/{ID}.wav'],check=True)
json.dump({'id':ID,'dur':D,'end0':t,'lines':tl},open(f'build/{ID}.tl.json','w'),ensure_ascii=False)
print('dur',D);[print(round(L['t0'],2),L['ph']) for L in tl]
