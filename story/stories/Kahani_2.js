const STORY={hot:['गार्गी! अब','सिर गिर','तब उठीं','बस, गार्गी','हारी नहीं','किस पर टिका','अक्षर','मिटता नहीं'],
 title:['एक सवाल और…','तो सिर गिरेगा!'],next:'जिसने ज्ञान उगल दिया',num:2,src:'बृहदारण्यक उपनिषद् 3.6, 3.8'};
const SC=[
 t=>{const j=PH(0,1),hit=cl(1-(t-j)/.5)*(t>=j);g.save();const z=1.02+.02*t+(t>j?.08*eo((t-j)/.25):0);g.translate(W/2,1000);g.scale(z,z);g.translate(-W/2+Math.sin(t*70)*12*hit,-1000);hall(t);motes(t,24,'#ffd27a');
  at(300,1300,.84,()=>person({...YAJNA,armR:t>j?-1.45+.05*Math.sin(t*28)*hit:-.9,look:1,brow:1.2,mouth:'open',talk:speak(t),tilt:.03*Math.sin(t*3)}));
  at(796,1300,.80,()=>person({...GARGI,look:-1,brow:t>j?-.7:.1,eye:t>j?1.12:1,mouth:'flat',tilt:-.03}));g.restore();if(hit>.6){g.fillStyle=`rgba(255,240,210,${hit-.6})`;g.fillRect(0,0,W,H)}},
 t=>{const a=L0(1),c=PH(1,1),s=PH(1,2);hall(t,'#2a0f45','#7b2f6a');const up=es((t-c+.3)/.6);
  at(540,mix(1290,900,up),mix(1.05,.72,up),()=>{P('M-230,20L-230,-560C-230,-760 230,-760 230,-560L230,20Z','#ffcf4a',9);P('M-180,10L-180,-540C-180,-690 180,-690 180,-540L180,10Z','#b3202f',7);person({...JANAKA,mouth:'smile',look:Math.sin(t*1.4)*.6,armR:-.5,armL:-.3})});
  for(let r=0;r<3;r++)for(let i=0;i<3;i++){const p=c+(r*3+i)*.09;if(t<p)continue;at(170+i*340-(r%2)*50+40,960+r*165,.86*back((t-p)/.3),()=>cow({shine:t>s+.6?.6+.4*Math.sin(t*5+i+r):0}))}},
 t=>{const d=cl((t-PH(2,1))/1.3),u=PH(2,2)+.35;hall(t);motes(t,24,'#ffd27a');
  if(t<u-.1){at(540,1090,.92,()=>person({...YAJNA,mouth:'smile',brow:.5,armR:-.6,armL:-.6,look:Math.sin(t*2)*.8}));sagesRow(t,4,d*1.1)}
  else{const k=back((t-u+.1)/.4);glow(540,800,760,'rgba(255,220,130,.8)',cl(k));sagesRow(t,4,1);at(540,mix(1480,1275,cl(k)),.95,()=>person({...GARGI,brow:.6,mouth:'smile',look:0,armR:-.35,armL:-.35}));if(t>u+.25)T('गार्गी',W/2,372,150,'#ffd23f',{s:back((t-u-.25)/.3)})}},
 t=>{const a=L0(3),w=PH(3,1),v=PH(3,2),q=PH(3,3);sky('#0b1a4a','#1d4b8f','#58a6d8');stars(t,40,500);const c=es((t-w+.2)/.7)*260+es((t-v+.2)/.7)*330;g.save();g.translate(0,-c);
  at(540,820+Math.sin(t*2)*10,1.25,()=>earth(220));wave(1010,16,t,'#2a7fd0');wave(1070,20,t+2,'#1d62b0',.8);
  g.fillStyle=lin(1330,2400,'#9fd6ea','#3c6ea0');g.fillRect(-60,1340,W+120,1400);g.lineCap='round';for(let i=0;i<16;i++){const y=1420+i*52,x=((t*(260+rnd(i)*240)+rnd(i+9)*1500)%1700)-350;g.globalAlpha=.75;g.lineWidth=10;g.strokeStyle='#fff';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+110,y-40,x+190,y+40,x+300,y);if(i%3===0)g.bezierCurveTo(x+360,y-26,x+340,y-80,x+300,y-60);g.stroke()}g.globalAlpha=1;g.restore();
  at(170,1560,.62,()=>person({...GARGI,look:.7,lookY:-.7,mouth:'open',talk:speak(t),armR:-1.5}));
  for(const[p,x]of[[w,810],[q,850]])if(t>p&&t<p+1.7)T('?',x,520,300,'#ffd23f',{s:back((t-p)/.3)})},
 t=>{const b=PH(4,3),r=PH(4,2),hit=cl(1-(t-b)/.5)*(t>=b);hall(t,'#2a0f2f','#7a2436');
  if(t<r-.05){const k=cl((t-L0(4))/(r-L0(4)));at(540,1330,1.25+.12*k,()=>person({...GARGI,mouth:'open',talk:speak(t),brow:.3,look:Math.sin(t*3)*.4,armR:-1.0-.3*Math.sin(t*6)}));for(let i=0;i<11;i++){const p=L0(4)+.1+i*.17;if(t>p)T('?',[150,930,270,820,110,980,400,690,200,880,540][i],[520,470,330,320,760,740,280,270,960,950,300][i]+Math.sin(t*3+i)*12,110+40*rnd(i),['#ffd23f','#ff8a3d','#fff'][i%3],{s:back((t-p)/.25)})}}
  else{glow(540,760,800,'rgba(255,80,40,.6)');g.save();g.translate(Math.sin(t*72)*16*hit,Math.cos(t*61)*12*hit);const z=1.45+(t>b?.22*eo((t-b)/.2):0);at(540,1580,z,()=>person({...YAJNA,brow:1.4,mouth:'open',talk:speak(t),armR:-2.2,eye:1.05}));g.restore()}},
 t=>{const u=PH(5,2),ar=PH(5,3);hall(t);motes(t,24,'#ffd27a');if(t<u){at(540,1290,1.15,()=>person({...GARGI,sit:1,blink:t<PH(5,1),brow:t<PH(5,1)?-.3:.8,mouth:t<PH(5,1)?'flat':'smile',lookY:-.2}))}
  else{const k=back((t-u)/.4);glow(540,780,800,'rgba(255,200,90,.75)');at(540,mix(1460,1290,cl(k)),1.1,()=>person({...GARGI,brow:.9,mouth:'open',talk:speak(t),armR:-1.75*es((t-ar+.1)/.3)-.12,armL:-1.75*es((t-ar+.1)/.3)-.12}));
   if(t>ar)for(const s of[-1,1]){const q=back((t-ar-(s>0?.75:0))/.3);if(t<ar+(s>0?.75:0))continue;const x=540+s*330,y=440;glow(x,y,220,'rgba(255,220,90,.8)');at(x,y,q,arrow,-Math.PI/2+s*.12)}}},
 t=>{const q=PH(6,1),a=L0(6);const k=es((t-a)/4);sky('#03020f','#100a35','#2b1a5e');g.save();g.translate(540,900);g.rotate(k*.12);g.scale(1+k*.12,1+k*.12);g.translate(-540,-900);stars(t,170,1900);g.restore();glow(760,520,420,'rgba(150,90,255,.35)');glow(260,760,360,'rgba(60,140,255,.3)');
  at(540,1330,.95,()=>person({...GARGI,lookY:-1,look:.1,brow:-.3,mouth:'open',talk:speak(t),armR:-2.3,armL:-.2}));if(t>q)T('?',W/2,440,330,'#ffd23f',{s:back((t-q)/.35)})},
 t=>{const w=PH(7,1),e=PH(7,3),r=es((t-w+.05)/.6);sky('#070312','#170b33','#4a2350');g.globalAlpha=1-.8*es((t-e)/.8);stars(t,130,1500);at(540,1420,1.05,()=>person({...YAJNA,mouth:t<w?'open':'smile',talk:speak(t),brow:-.2,armR:-.9*r-.12,armL:-.9*r-.12}));g.globalAlpha=1;
  if(t>w){const p=1+.04*Math.sin(t*4);glow(540,430,760*p*r+1,'rgba(255,190,80,.7)');glow(540,430,380*p*r+1,'rgba(255,245,200,.8)');T('अक्षर',W/2,430,240*p,'#fff6d0',{s:back((t-w)/.35),stroke:'#b0560a',lw:26})}motes(t,50,'#ffe9a8',300,1600)},
];
