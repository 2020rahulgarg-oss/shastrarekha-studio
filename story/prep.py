#!/usr/bin/env python3
"""Voice -> timeline. usage: prep.py ID   (needs vo/ID/0.wav.. one per line)
Tightens long pauses, works out when each phrase is spoken, makes music, writes build/ID.wav and build/ID.tl.json"""
import json,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
ID=sys.argv[1];S=json.load(open(f'stories/{ID}.json'));SR=48000;TEMPO=1.05;MAXGAP=.30;BETWEEN=.22
def segs(x,need):
    e=np.sqrt(np.convolve(x**2,np.ones(2400)/2400,'same'))
    for mg in (.18,.15,.12,.22,.26,.3,.35,.4):
        on=e>.012;nz=np.where(on)[0];out=[];s=nz[0];k=nz[0]
        d=np.where(np.diff(nz)>mg*SR)[0]
        st=[nz[0]]+[nz[i+1] for i in d];en=[nz[i] for i in d]+[nz[-1]]
        if len(st)==need:return list(zip(st,en))
    raise SystemExit(f'phrase count mismatch: {len(st)} spoken vs {need} written')
t=.10;vo=[];tl=[]
for i,ph in enumerate(S['lines']):
    x,sr=sf.read(f'vo/{ID}/{i}.wav');x=x if x.ndim==1 else x.mean(1);assert sr==SR
    x=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={TEMPO}','-f','f32le','-'],input=x.astype('float32').tobytes(),capture_output=True).stdout
    x=np.frombuffer(x,'float32').astype(float);sg=segs(x,len(ph));x=x/np.sqrt(np.mean(x[sg[0][0]:sg[-1][1]]**2))*.2
    L={'t0':t,'ph':[]}
    for j,(a,b) in enumerate(sg):
        a=max(0,a-1400);b=min(len(x),b+2400);c=x[a:b].copy();f=300;c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
        vo.append((t,c));L['ph'].append([round(t,3),round(t+len(c)/SR,3),ph[j]]);t+=len(c)/SR
        if j<len(sg)-1:t+=min(MAXGAP,(sg[j+1][0]-sg[j][1])/SR)*.7
    L['t1']=t;tl.append(L);t+=BETWEEN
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
for i,at in enumerate(np.arange(0,D-S['end'],B/2)):
    p=i%8
    if p in(0,3,6):add(m,at,drum(58 if p==0 else 84),.30 if p==0 else .13)
sc=np.array([0,1,4,5,7,8,11,12]);pos=4
def flute(f,d):
    k=np.arange(int(d*SR))/SR;vib=1+.006*np.sin(2*np.pi*5.2*k)*np.minimum(1,k/.4);ph=2*np.pi*np.cumsum(f*vib)/SR
    y=np.sin(ph)+.28*np.sin(2*ph)+.08*np.sin(3*ph)+.03*rng.standard_normal(len(k));return y*np.minimum(1,k/.09)*np.minimum(1,(d-k)/.18)
at=B*2
while at<D-1:
    d=rng.choice([B/2,B,B,B*1.5]);pos=int(np.clip(pos+rng.choice([-2,-1,-1,1,1,2]),0,7))
    if rng.random()<.75:add(m,at,flute(2*r*2**(sc[pos]/12),d*1.1),.030)
    at+=d
def boom():
    k=np.arange(int(1.6*SR))/SR;return np.sin(2*np.pi*(40*k+30*(1-np.exp(-k*9))/9))*np.exp(-k*2.6)+.12*rng.standard_normal(len(k))*np.exp(-k*14)
def whoosh():
    n=int(.45*SR);y=sosfilt(butter(2,[500,3500],'band',fs=SR,output='sos'),rng.standard_normal(n));return y*np.hanning(n)
for L in tl[1:]:add(m,L['t0']-.32,whoosh(),.11)
for at in [tl[a]['ph'][b][0] for a,b in S.get('booms',[[0,1],[3,0],[4,1],[7,1]])]:add(m,at-.03,boom(),.42)
env=np.convolve(np.abs(v),np.ones(7200)/7200,'same');g=np.convolve(np.clip(env/.03,0,1),np.ones(9600)/9600,'same')
m*=np.minimum(1,(D-T)/.6);mix=v+m*(1-.45*g);mix/=max(1,np.abs(mix).max()/.95)
sf.write(f'build/{ID}.raw.wav',mix,SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'build/{ID}.raw.wav','-af','loudnorm=I=-14:TP=-1:LRA=11','-ar','48000',f'build/{ID}.wav'],check=True)
json.dump({'id':ID,'dur':D,'end0':t,'lines':tl},open(f'build/{ID}.tl.json','w'),ensure_ascii=False)
print('dur',D);[print(round(L['t0'],2),L['ph']) for L in tl]
