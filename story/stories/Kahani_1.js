const STORY={hot:['जा!','मृत्यु','नचिकेता','मरने के बाद','यह मत पूछो','मरती है'],
 title:['मौत के घर','पहुँचा एक बच्चा'],next:'गार्गी का सवाल',num:1,src:'कठोपनिषद् 1.1 – 1.2.18'};
const SC=[
 t=>{ // father's anger
  const j=PH(0,1),hit=cl(1-(t-j)/.5)*(t>=j);g.save();const z=1.02+.03*t/4.4+(t>j?.10*eo((t-j)/.25):0);g.translate(W/2,1000);g.scale(z,z);g.translate(-W/2+Math.sin(t*70)*14*hit,-1000+Math.cos(t*63)*12*hit);
  sky('#4a1030','#c2391f','#ff9a3c');glow(540,760,760,'rgba(255,190,90,.6)');
  P('M-60,1250L-60,820L60,740L180,820L180,1250Z','#6b1f2c',8);P('M-90,830L60,700L210,830Z','#8c2f39',8);P('M1140,1250L1140,860L1010,770L900,860L900,1250Z','#6b1f2c',8);P('M1170,870L1010,730L870,870Z','#8c2f39',8);
  ground(1200,'#8a3a1c','#3a1210');motes(t,26,'#ffd27a');
  at(318,1290,.84,()=>father({point:t>j?.06*Math.sin(t*30)*hit-.05:.55-.6*es((t-j+.35)/.35)+0,talk:speak(t),tilt:.04*Math.sin(t*3)}));
  at(806,1290,.86,()=>boyStand({look:-1,lookY:-.6,brow:-1,mouth:t>j?'sad':'flat',tilt:-.05,eye:t>j?1.12:1}));
  g.restore();if(hit>.6){g.fillStyle=`rgba(255,240,210,${(hit-.6)})`;g.fillRect(0,0,W,H)}},
 t=>{ // walks to the gate
  const a=L0(1),k=cl((t-a)/5);g.save();const z=1+.10*k;g.translate(W/2,900);g.scale(z,z);g.translate(-W/2,-900);sky('#0f0620','#3a0f3a','#7a1d2e');stars(t);E(860,330,80,80,'#ffe9c2',0);glow(860,330,260,'rgba(255,220,160,.4)');
  P('M-100,1200L160,760L380,1120L560,800L820,1130L980,820L1200,1200Z','#1d0a24',0);
  at(W/2,1220,.78,()=>gate(t,.15+.5*es((t-PH(1,1))/1.4)));glow(540,980,620,'rgba(255,90,30,.5)');ground(1190,'#3b1226','#12040f');
  const s=mix(1.0,.62,es(k*1.2)),y=mix(1335,1285,es(k*1.2)),wk=k<.75?t*9:0;g.save();g.globalAlpha=.5;E(540,y+4,110*s,18*s,'#000',0);g.restore();at(540,y+Math.abs(Math.sin(wk))*-8,s*.86,()=>boyStand({walk:wk,look:0,lookY:-.3,brow:-.4,mouth:'flat'}));g.restore();
  const n=PH(1,2);if(t>n+.75){const q=back((t-n-.75)/.3);T('नचिकेता',W/2,320,140,'#ffd23f',{s:q})}},
 t=>{ // three nights
  const a=PH(2,1)-.1,b=TL.lines[2].t1,k=cl((t-a)/(b-a-.2)),n=Math.min(2,Math.floor(k*3)),f=(k*3)%1,day=t<a?0:Math.max(0,Math.sin((f-.62)/.38*3.14))*(f>.62&&n<2?1:0);
  sky('#0c0722','#2a1140','#5d1c33');if(day>0){g.globalAlpha=day;sky('#ff9a5a','#ffb86b','#ffd9a0');g.globalAlpha=1}
  g.globalAlpha=1-day;stars(t);g.globalAlpha=1;const ang=mix(-2.6,-.55,f);if(t>=a){E(540+Math.cos(ang)*430,900+Math.sin(ang)*560,62,62,'#ffeccb',0);glow(540+Math.cos(ang)*430,900+Math.sin(ang)*560,220,'rgba(255,230,180,.45)')}
  at(W/2,1200,.72,()=>gate(t,.0));ground(1180,'#3b1226','#12040f');g.save();g.globalAlpha=.5;E(540,1262,190,26,'#000',0);g.restore();
  at(540,1262,1.16,()=>boySit({bob:Math.sin(t*2)*3,blink:(t*.6%1)<.05,look:0,brow:-.5,mouth:'flat',tilt:t>PH(2,2)?.06*Math.sin(t*1.2):0}));
  if(t>=a){const q=back((t-a-n*(b-a-.2)/3)/.25);T('रात '+(n+1),W/2,330,150,'#ffd23f',{s:q})}},
 t=>{ // Yama returns, three boons
  const a=L0(3),k=eo((t-a)/.8);sky('#1a0420','#5a0f2a','#c0361d');glow(540,800,800,'rgba(255,110,40,.6)',.8+.2*Math.sin(t*5));motes(t,40,'#ff9a4a');ground(1240,'#3b1226','#12040f');
  at(540,mix(1700,1330,k),1.0,()=>yama({talk:speak(t),mouth:'open',lookY:.7,arm:-.24-1.0*es((t-PH(3,2)+.2)/.5)}));
  at(180,1310,.46,()=>boyStand({look:1,lookY:-1,brow:-.3,tilt:.08}));
  for(let i=0;i<3;i++){const p=PH(3,2)+i*.32,q=back((t-p)/.3);if(t<p)continue;const x=[800,900,960][i]-[0,0,40][i],y=[700,540,380][i];glow(x,y+Math.sin(t*3+i)*8,150*q,'rgba(255,220,90,.9)');at(x,y+Math.sin(t*3+i)*8,q,()=>{E(0,0,50,50,'#ffd23f');T(String(i+1),0,5,62,'#7d1128',{lw:1,stroke:'#ffd23f'})})}},
 t=>{ // the question, close-up
  const a=L0(4),q=PH(4,1);g.save();const z=1+.12*es((t-a)/3.6);g.translate(W/2,860);g.scale(z,z);g.translate(-W/2,-860);sky('#120726','#3d1246','#8a2436');glow(540,820,760,'rgba(255,150,70,.5)');stars(t,50,700);
  at(540,1290,2.3,()=>{P('M-170,400C-165,-10 -96,-60 0,-64C96,-60 165,-10 170,400Z','#d99762');P('M-72,-52C-10,50 70,180 168,330','',7,'#fff6de');g.save();g.translate(0,-160);g.rotate(.03*Math.sin(t*2));boyHead({lookY:-.5,brow:-.6,mouth:'open',talk:speak(t),eye:1.05});g.restore()});g.restore();
  if(t>q){for(let i=0;i<5;i++){const p=q+i*.13,k=back((t-p)/.3);if(t>p)T('?',[150,930,240,850,540][i],[640,560,400,350,310][i]+Math.sin(t*2+i)*14,[150,170,120,130,190][i],i%2?'#ffd23f':'#ff8a3d',{s:k})}}},
 t=>{ // temptations
  const no=PH(5,4);sky('#1a0420','#6a1230','#e0702a');glow(540,560,760,'rgba(255,200,90,.5)');motes(t,46,'#ffe27a');ground(1230,'#5a1c22','#1a0610');
  at(540,1500,.80,()=>yama({talk:speak(t),mouth:'open',brow:t>no?1.2:-.6,look:t<no?Math.sin(t*2.2):0,arm:t>no?-2.3:-.5,tilt:.03*Math.sin(t*4)}));
  [[1,gold,210,1220,1.05],[2,elephant,830,1236,1.0],[3,palace,540,590,1.15]].forEach(([j,f,x,y,s])=>{const p=PH(5,j)-.05;if(t<p)return;glow(x,y-120,330,'rgba(255,210,90,.55)');at(x,y,s*back((t-p)/.35),f)});
  if(t>no){const k=cl((t-no)/.2);g.fillStyle=`rgba(20,0,10,${.35*k})`;g.fillRect(0,0,W,H)}},
 t=>{ // he refuses; riches turn to dust
  const a=L0(6),d=cl((t-PH(6,1)-.2)/1.7);sky('#0f0a26','#2b1748','#6a2a4a');glow(540,900,720,'rgba(255,200,120,.45)');stars(t,50,800);ground(1230,'#33163a','#0f0515');
  g.save();g.filter=`grayscale(${d}) brightness(${1-.35*d})`;g.globalAlpha=1-es(d*1.15-.15);at(200,1240,.95,gold);at(880,1244,.95,elephant);at(850,640,.85,palace);g.restore();
  if(d>0&&d<1.2)for(let i=0;i<120;i++){const[x,y]=[[200,1160],[880,1080],[850,560]][i%3],q=cl(d*1.5-rnd(i)*.5);if(q<=0)continue;g.globalAlpha=(1-q)*.9;g.fillStyle='#d8c7b0';g.beginPath();g.arc(x+(rnd(i+4)-.5)*300+q*160*(rnd(i+8)),y+(rnd(i+2)-.5)*230-q*260,4+7*rnd(i+1),0,7);g.fill()}g.globalAlpha=1;
  const z=1.05+.12*es((t-a)/5);at(540,1290,1.5*z,()=>boyStand({mouth:'open',talk:speak(t),brow:.35,look:0,armR:-.14-1.5*es((t-PH(6,1))/.35)*(1-es((t-PH(6,2))/.4)),armL:.14}))},
 t=>{ // the secret
  const a=L0(7),r=es((t-PH(7,1)+.1)/1.2);sky('#070312','#170b33','#3a1a4d');stars(t,110,1500);
  g.save();g.globalAlpha=.9*(1-r*.55);at(540,1420,1.12,()=>yama({talk:speak(t),mouth:t<PH(7,1)?'open':'smile',brow:-.2,lookY:.5}));g.restore();
  const y=mix(1010,760,r),p=1+.05*Math.sin(t*4);glow(540,y,900*r*p+1,'rgba(255,190,80,.75)');glow(540,y,420*r*p+1,'rgba(255,245,200,.9)');
  if(r>0){g.save();g.translate(540,y);g.rotate(t*.15);for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.globalAlpha=.35*r;g.fillStyle='#ffe9a8';g.beginPath();g.moveTo(-8,-190);g.lineTo(0,-190-260*r*(i%2?.6:1));g.lineTo(8,-190);g.fill()}g.restore();
   at(540,y+60,1.35*r,()=>{const q=Math.sin(t*6)*8;P(`M-60,40C-84,-40 -30,-90 ${q},-190C40,-90 84,-40 60,40C40,84 -40,84 -60,40Z`,'#ff9f1c',0);P(`M-34,40C-50,-10 -16,-50 ${q*.6},-120C22,-50 50,-10 34,40C22,66 -22,66 -34,40Z`,'#fff6d0',0)})}
  motes(t,50,'#ffe9a8',300,1600)},
];
