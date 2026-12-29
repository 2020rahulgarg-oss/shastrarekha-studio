const STORY={hot:['सब लौटा दो','बड़ा पाप','अकेला','घमंड','उगल दिया','तीतर','तैत्तिरीय','घोड़े','नहीं जानते'],
 title:['सीखा हुआ सब…','लौटा दो!'],next:'बिना पिता के नाम का शिष्य',num:3,src:'विष्णु पुराण 3.5; भागवत 12.6'};
const YJ={robe:'#e8622c',robe2:'#a63a12',shawl:'#ffd27a',beard:'#3a2a2a',hair:'#3a2a2a'},VA=GURU;
const SYL=['ॐ','य','जु','मं','त्र','ऋ','वे','द','स्व','हा'];
// glowing syllables streaming from (x0,y0) toward (x1,y1) between times a and b
function stream(t,a,x0,y0,x1,y1,n=14,dur=1.6,col='#fff2b0',keep=1){for(let i=0;i<n;i++){const s=a+i*.09,k=(t-s)/dur;if(k<0||(!keep&&k>1))continue;const q=Math.min(k,1),x=mix(x0,x1,es(q))+Math.sin(i*2.1+t*3)*60*Math.sin(q*3.14),y=mix(y0,y1,es(q))-Math.sin(q*3.14)*180;glow(x,y,70,'rgba(255,210,90,.55)');T(SYL[i%SYL.length],x,y,64+20*rnd(i),col,{stroke:'#8a4b00',lw:12})}}
function gem(t,n,cx,cy,w){for(let i=0;i<n;i++){const x=cx+(rnd(i+40)-.5)*w,y=cy+(rnd(i+70)-.5)*60;glow(x,y,46,'rgba(255,210,90,.5)');T(SYL[i%SYL.length],x,y,52,'#fff2b0',{stroke:'#8a4b00',lw:10})}}
function rock(){P('M-260,0C-250,-120 -120,-180 0,-176C130,-180 250,-120 260,0Z','#6b5a6e');P('M-150,-110C-80,-140 40,-140 120,-100','',6,'#4a3c4e')}
const SC=[
 t=>{const b=PH(0,2),hit=cl(1-(t-b)/.5)*(t>=b);g.save();const z=1+.015*t+(t>b?.1*eo((t-b)/.25):0);g.translate(W/2,1100);g.scale(z,z);g.translate(-W/2+Math.sin(t*70)*12*hit,-1100);
  forest(t);glow(330,800,520,'rgba(255,80,40,.35)');at(800,1240,.55,hut);
  at(300,1330,.86,()=>person({...VA,brow:1.3,mouth:'open',talk:speak(t),look:1,armR:t>PH(0,1)?-1.5+.05*Math.sin(t*25):-.6}));
  at(790,1330,.84,()=>person({...YJ,look:-1,brow:-.8,eye:t>b?1.15:1,mouth:t>b?'sad':'flat'}));g.restore();
  if(hit>.55){g.fillStyle=`rgba(255,240,210,${hit-.55})`;g.fillRect(0,0,W,H)}},
 t=>{const a=PH(1,1),c=PH(1,2);
  if(t<a){forest(t);at(540,1560,1.35,()=>person({...VA,mouth:'smile',brow:.2,look:.3}));T('वैशम्पायन',W/2,430,104,'#ffd23f',{s:back((t-L0(1))/.3)})}
  else if(t<c){sky('#ffd89a','#f0a060','#7fb35e');at(540,1560,1.35,()=>person({...YJ,mouth:'smile',brow:.6,look:-.3,armR:-.4}));T('याज्ञवल्क्य',W/2,430,104,'#ffd23f',{s:back((t-a)/.3)})}
  else{const k=es((t-c)/1.4);sky(`#2a1838`,'#4a2048','#7a3040');for(let i=0;i<5;i++)E(150+i*200+Math.sin(t+i)*20,300+rnd(i)*120,180,70,'#3a2a44',0);
   at(540,1450,1.15,()=>person({...VA,sit:1,mouth:'sad',brow:-1.2,lookY:.8,tilt:.08*k,armR:-.2,armL:-.2}));glow(540,900,600,'rgba(120,60,200,.25)')}},
 t=>{const y=PH(2,1),q=PH(2,2),m=PH(2,3);hall(t,'#2e1a12','#7a4020');
  if(t<y){at(540,1100,.45,()=>fire(0,0,1,t));at(540,1000,.62,()=>person({...VA,sit:1,mouth:'open',talk:speak(t),brow:-.8}));sagesRow(t,4,0)}
  else{const up=back((t-y)/.35);at(540,1080,.45,()=>fire(0,0,1,t));sagesRow(t,4,t>q?1:0);
   at(mix(760,560,cl(up)),mix(1500,1330,cl(up)),1.0,()=>person({...YJ,mouth:'open',talk:speak(t),brow:t>m?1.1:.6,look:t<m?-1:0,armL:t>q&&t<m?-1.3:-.2,armR:t>m?-2.2*es((t-m)/.25):-.2,tilt:t>m?-.05:0}));
   if(t>m)glow(560,800,520,'rgba(255,200,80,.6)',es((t-m)/.3))}},
 t=>{const y=PH(3,1),u=PH(3,2);
  if(t<y){sky('#3a0810','#8a1a20','#c04020');glow(540,800,700,'rgba(255,60,20,.5)');at(540,1600,1.4,()=>person({...VA,brow:1.6,mouth:'open',talk:speak(t),eye:1.1,armR:-1.2}))}
  else{sky('#1a0b2a','#3d1a4a','#6a2a5a');stars(t,50,900);glow(540,900,500,'rgba(255,200,90,.4)',es((t-u)/.4));
   at(330,1500,1.1,()=>person({...YJ,brow:-.4,blink:t<u,mouth:t>u?'open':'flat',talk:.9,lookY:-.3,look:.6}));
   if(t>u)stream(t,u,400,1500-1.1*590,880,560,16,1.3,'#fff2b0',0)}},
 t=>{const p=PH(4,1),c=PH(4,2);forest(t);g.fillStyle='rgba(30,10,40,.35)';g.fillRect(0,0,W,H);
  const xs=[150,400,680,930],eat=cl((t-c)/1.1),left=Math.round(14*(1-eat));
  if(t<p){gem(t,14,540,1250,900);for(let i=0;i<4;i++)at(xs[i],1180,.55,()=>person({...SHISHYA,beard:i%2?'#3a2a2a':null,robe:['#e8622c','#d9702a','#c9503a','#e0a030'][i],look:(540-xs[i])/400,lookY:.6,mouth:'open',talk:.6}))}
  else{const f=cl(1-(t-p)/.35);for(let i=0;i<4;i++){const k=back((t-p-i*.06)/.3);at(xs[i],1280,1.35*k,()=>partridge({peck:t>c?.5+.5*Math.abs(Math.sin(t*9+i)):0,flap:t<c?.5+.5*Math.sin(t*20+i):0}),0,i<2?1:-1)}
   gem(t,left,540,1250,900);if(f>0){g.fillStyle=`rgba(255,250,220,${f})`;g.fillRect(0,0,W,H)}}},
 t=>{const n=PH(5,1);sky('#1e0f3a','#43205a','#9a4a3a');glow(540,800,640,'rgba(255,200,90,.55)');motes(t,30,'#ffe9a8');
  at(540,880,1,()=>{P('M-280,-180L280,-180L280,180L-280,180Z','#f6e2b3',9);P('M-300,-200C-320,-200 -320,200 -300,200M300,-200C320,-200 320,200 300,200','',14,'#b06a2a');for(let i=0;i<4;i++)P(`M-220,${-110+i*70}L220,${-110+i*70}`,'',8,'#c9a26a')});
  for(let i=0;i<4;i++)at([170,380,700,910][i],1290,.9,()=>partridge({peck:.3*Math.abs(Math.sin(t*3+i))}),0,i<2?1:-1);
  if(t>n){T('तैत्तिरीय',W/2,560,170,'#ffd23f',{s:back((t-n)/.3),stroke:'#5a1a00',lw:30});T('संहिता',W/2,880,90,'#7a2a10',{s:back((t-n-.1)/.3),lw:0})}else T('यजुर्वेद',W/2,880,110,'#7a2a10',{s:back((t-L0(5))/.3),lw:0})},
 t=>{const s=PH(6,1),d=PH(6,2);
  if(t<s){sky('#0e0a1e','#241a3a','#3a2a44');stars(t,40,900);at(540,1440,.9,rock);at(540,1300,1.05,()=>person({...YJ,sit:1,mouth:'sad',brow:-1.3,lookY:.9,tilt:-.06}))}
  else{const cyc=t>d?(t-d)*2.2:0,day=.5+.5*Math.cos(cyc*Math.PI);g.globalAlpha=1;sky('#0e0a1e','#241a3a','#3a2a44');g.globalAlpha=day;sky('#ffd27a','#ff9a4a','#c05a3a');g.globalAlpha=1;stars(t,60*(1-day),900);
   const r=es((t-s)/1.2);at(mix(540,780,r),mix(1100,430,r),1,()=>sunDisk(t,150,day));if(day<.5)at(260,380,.5,()=>{E(0,0,100,100,'#f4f0e0',6);E(40,-20,90,90,'#241a3a',0)});
   at(540,1440,.9,rock);at(540,1300,1.05,()=>person({...YJ,sit:1,mouth:'open',talk:speak(t)*.6,brow:-.4,lookY:-1,armR:-2.7,armL:-2.7}))}},
 t=>{const a=L0(7),m=PH(7,1),z=PH(7,2),hit=cl(1-(t-a-.1)/.5);sky('#ffe6a0','#ffb24a','#e0703a');glow(540,600,900,'rgba(255,240,180,.8)');
  const k=es((t-a)/1.3);at(mix(540,700,k),mix(620,420,k),mix(1,.7,k),()=>sunDisk(t,170));
  glow(mix(960,720,k),1000,520,'rgba(255,220,120,.7)');at(mix(960,720,k),1350,mix(.3,.95,back((t-a)/.9)),()=>horse({step:Math.sin(t*6)*(t<m?1:0)}),0,-1);
  if(t>z)glow(220,850,460,'rgba(255,230,140,.8)',es((t-z)/.4));at(220,1400,.85,()=>person({...YJ,look:1,lookY:-.4,brow:t>z?.8:.2,mouth:t>z?'smile':'open',talk:.7,armR:-.5,armL:-.5}));
  if(t>m)stream(t,m,720-.95*410,1350-.95*490,240,1400-.85*800,16,1.0,'#fffbe0',0);
  if(t>z){T('शुक्ल यजुर्वेद',W/2,560,112,'#ffd23f',{s:back((t-z-.3)/.35),stroke:'#5a1a00',lw:24})}
  if(hit>.4){g.fillStyle=`rgba(255,250,220,${hit-.4})`;g.fillRect(0,0,W,H)}},
];
