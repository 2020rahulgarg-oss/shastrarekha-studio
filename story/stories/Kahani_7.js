const STORY={hot:['बेजान','सवालों का जवाब','गिर पड़े','वही ग़लती','पानी नहीं पिया','आश्चर्य','अमर','एक भाई','नकुल को','माद्री','स्वयं धर्म','जीवन दे दिया','सबसे बड़ा धर्म'],
 title:['तालाब, चार लाशें','और एक सवाल'],next:'जिसने यमराज को हरा दिया',num:7,src:'महाभारत, वन पर्व (यक्ष प्रश्न)'};
const mixC=(a,b,k)=>{const h=q=>[1,3,5].map(i=>parseInt(q.substr(i,2),16)),x=h(a),y=h(b);return'rgb('+x.map((v,i)=>Math.round(mix(v,y[i],k))).join(',')+')'};
const F4=[SAHADEVA,ARJUNA,BHIMA,NAKULA];
const night=(a='#0b1030',b='#20305a',c='#3a5a6a')=>{sky(a,b,c);stars(0,50,800);ground(1120,'#2f5a3a','#0f2014')};
const wood=(t,a='#ffcf8a',b='#f29b5a',c='#8fbf6a')=>{sky(a,b,c);for(let i=0;i<5;i++)at(80+i*240,1180,.8+.2*rnd(i+3),()=>tree());ground(1150,'#6aa84f','#2f5f2a')};
const fourLying=(y,s=.42)=>{[[280,y-165],[800,y-165],[280,y],[800,y]].forEach(([x,yy],i)=>lying(F4[i],x+390*s,yy,s))};
const walk=(t,t0,dur,x0,x1)=>mix(x0,x1,es((t-t0)/dur));
const bob=t=>Math.abs(Math.sin(t*9))*8;
const SC=[
 // 0: four brothers / by a lake / lifeless
 t=>{const a=PH(0,1),b=PH(0,2),hit=cl(1-(t-b)/.5)*(t>=b);
  if(t<a){night();lake(900,t,560,120);fourLying(1200,.38)}
  else if(t<b){const z=es((t-a)/1.1);night('#101436','#2a3a6a','#4a6a7a');g.save();g.translate(540,1100);g.scale(1+.25*z,1+.25*z);g.translate(-540,-1100);lake(960,t,680,180);lying(NAKULA,780,1220,.6);g.restore()}
  else{g.save();g.translate(Math.sin(t*60)*14*hit,0);sky('#0a0a24','#2a1a4a','#5a2a4a');glow(540,1000,700,'rgba(120,150,255,.25)');ground(1000,'#2a4a3a','#0c1a10');
   [[270,1000,SAHADEVA],[810,1000,ARJUNA],[270,1220,BHIMA],[810,1220,NAKULA]].forEach(([x,y,o])=>lying(o,x+390*.6,y,.6));g.restore()}},
 // 1: Pandavas thirsty / Nakula goes for water
 t=>{const a=PH(1,1);
  if(t<a){wood(t,'#ffd27a','#f0a04a','#c0a050');glow(540,300,400,'rgba(255,220,120,.6)');
   [[150,SAHADEVA],[345,ARJUNA],[540,YUDH],[735,BHIMA],[930,NAKULA]].forEach(([x,o],i)=>at(x,1330,.5,()=>person({...o,mouth:'sad',brow:-.6,eye:.9,lookY:.3,tilt:.04*Math.sin(t*2+i),armR:-.1,armL:-.1})))}
  else{wood(t);const x=walk(t,a,1.3,180,760);at(x,1330-bob(t),.72,()=>person({...NAKULA,look:1,mouth:'flat',brow:-.2,armR:-.35+.2*Math.sin(t*9),armL:-.35-.2*Math.sin(t*9)}));
   at(900,1350,.6,()=>lotus(1))}},
 // 2: then a voice rang out / "Stop! Answer my questions first."
 t=>{const a=PH(2,1);
  if(t<a){night('#1a2a4a','#3a5a7a','#6a8a8a');lake(1180,t,600,150);at(840,1120,.55,()=>crane());soundArcs(t,930,820,1);at(230,1330,.7,()=>person({...NAKULA,look:1,lookY:-.2,brow:-.8,eye:1.15,mouth:'open',talk:.3}))}
  else{sky('#1a2a4a','#3a6a8a','#8ab0b0');glow(540,900,600,'rgba(200,240,255,.35)');at(440,1500,1.55,()=>crane({talk:speak(t)}));soundArcs(t,860,700,1);
   T('?',880,560,220,'#ffd23f',{stroke:'#0a1a3a',lw:34,s:back((t-a)/.3)})}},
 // 3: but the thirst was strong / Nakula drank... and fell right there
 t=>{const b=PH(3,1);
  if(t<b){sky('#ffcf8a','#f0a050','#c07040');glow(540,600,400,'rgba(255,230,150,.6)');lake(1500,t,760,260);
   at(540,1700,1.3,()=>person({...NAKULA,lookY:.6,brow:-.7,eye:.9,mouth:'open',talk:.2,tilt:.05*Math.sin(t*3),armR:-.3,armL:-.3}))}
  else{const f=es((t-b-1.0)/.45);night('#14203e','#2a4a6a','#5a7a7a');lake(1080,t,600,150);at(930,1020,.5,()=>crane());
   at(650,1200-150*.72*f,.72,()=>person({...NAKULA,look:.6,lookY:.5,blink:f>.5?1:0,brow:f>.5?0:.2,mouth:f>.5?'flat':'smile',armR:-.6*(1-f),armL:-.2}),-Math.PI/2*f)}},
 // 4: Sahadeva, Arjuna, Bhima / the same mistake
 t=>{const a=PH(4,1),d=(PH(4,1)-L0(4))/3;
  if(t<a){const i=Math.min(2,Math.floor((t-L0(4))/d)),o=[SAHADEVA,ARJUNA,BHIMA][i],tt=t-L0(4)-i*d;
   wood(t,['#c0d8f0','#e0b0a0','#f0c070'][i],['#7a9ac0','#b07a8a','#c0804a'][i],'#6a8a5a');
   at(walk(t,L0(4)+i*d,d,140,560),1330-bob(t),.74,()=>{person({...o,look:1,brow:.3,mouth:'flat',armR:-.35+.2*Math.sin(t*9),armL:-.35-.2*Math.sin(t*9)});if(o===ARJUNA)at(150,-420,.7,()=>arrow(),-1.3)});
   at(900,1340,.6,()=>lotus(1))}
  else{night('#0a1028','#1a2a4a','#3a4a5a');lake(980,t,620,130);at(900,920,.42,()=>crane());fourLying(1190,.4)}},
 // 5: then came Yudhishthira / did not drink / answered first
 t=>{const a=PH(5,1),b=PH(5,2);
  if(t<a){night('#1a1a3a','#3a3a6a','#6a5a6a');lake(1000,t,560,110);[[520,1130,SAHADEVA],[860,1130,ARJUNA],[520,1260,BHIMA],[860,1260,NAKULA]].forEach(([x,y,o])=>lying(o,x+390*.3,y,.3));at(walk(t,L0(5),1,80,190),1250-bob(t)*.6,.6,()=>person({...YUDH,look:1,lookY:.5,brow:-.9,eye:1.1,mouth:'sad',armR:-.2,armL:-.2}))}
  else if(t<b){sky('#1a2a4a','#3a5a8a','#7a9ab0');lake(1500,t,700,220);at(540,1660,1.38,()=>person({...YUDH,look:.2,brow:-.2,eye:1,mouth:'flat',armR:-1.3,armL:-.15}))}
  else{night('#120a2a','#2a1a4a','#5a3a5a');at(820,1250,.62,()=>yakshaForm(t));at(300,1330,.72,()=>person({...YUDH,look:1,lookY:-.5,brow:0,mouth:'open',talk:speak(t),armR:-.5,armL:-.5}))}},
 // 6: the greatest wonder? / people die every day / yet all think they are immortal
 t=>{const a=PH(6,1),b=PH(6,2);
  if(t<a){sky('#0b0f2a','#1d1a4a','#4a2a5a');stars(t,90,1200);at(540,1300,.95,()=>yakshaForm(t));T('?',540,620,240,'#ffd23f',{stroke:'#2a0a3a',lw:36,s:back((t-L0(6)-.3)/.3)})}
  else if(t<b){const k=(t-a)/(b-a);sky('#2a1a3a','#8a3a3a','#e08a4a');glow(540,760,420,'rgba(255,180,80,.5)',1-k*.6);
   for(let i=0;i<5;i++){const off=k*5.5>i+.5;at(160+i*190,1240,1.3,()=>off?(P('M-80,-24C-70,24 70,24 80,-24C40,-34 -40,-34 -80,-24Z','#8a4a2c',6)):diya(t,i))}}
  else{sky('#ffe7b0','#ffc46a','#e08a5a');ground(1220,'#f0d9a8','#c8a070');
   [[200,{robe:'#e0803a',robe2:'#9a4a1a',shawl:'#fff1c8',hair:'#241019'},-1],[540,{woman:1,robe:'#e05a8a',robe2:'#9a2a5a',shawl:'#ffd27a',hair:'#1a0c14'},0],[880,{robe:'#5a8ad0',robe2:'#2a4a8a',shawl:'#ffcf4a',hair:'#3a2a2a',beard:'#3a2a2a'},1]].forEach(([x,o,l])=>at(x,1330,.66,()=>person({...o,look:-l*.5,mouth:'smile',brow:.5,eye:.8,tilt:-l*.06,armR:-.5,armL:-.5})));
   T('∞',540,640,200,'#ffd23f',{stroke:'#5a2a00',lw:30,s:back((t-b)/.3)})}},
 // 7: only one brother will live / Yudhishthira chose / Nakula!
 t=>{const a=PH(7,1),b=PH(7,2);
  if(t<a){night('#120a2a','#2a1a4a','#5a3a5a');at(540,1060,.6,()=>yakshaForm(t));fourLying(1250,.34);T('1',860,720,260,'#ffd23f',{stroke:'#2a0a3a',lw:34,s:back((t-PH(7,0)-1.2)/.3)})}
  else if(t<b){sky('#1a1a3a','#3a2a5a','#6a4a6a');at(540,1660,1.38,()=>person({...YUDH,look:Math.sin(t*3),brow:-.7,eye:1,mouth:'flat',armR:-.15,armL:-.15}))}
  else{night('#0b1030','#20305a','#3a5a6a');glow(540,1180,380,'rgba(255,240,180,.75)');lying(NAKULA,720,1300,.6);motes(t,30,'#ffe9a8',800,1400)}},
 // 8: "Not Bhima? Not Arjuna?" / Kunti's son - me / so Madri's son should live too
 t=>{const a=PH(8,1),b=PH(8,2);
  if(t<a){night('#1a1a3a','#3a3a6a','#6a5a6a');lying(BHIMA,280+390*.55,1100,.55);lying(ARJUNA,780+390*.55,1270,.55);
   T('?',300,760,200,'#ffd23f',{stroke:'#2a0a3a',lw:32,s:back((t-L0(8))/.3)});if(t>L0(8)+.9)T('?',780,760,200,'#ffd23f',{stroke:'#2a0a3a',lw:32,s:back((t-L0(8)-.9)/.3)})}
  else if(t<b){sky('#ffe0c0','#f0b080','#c07a5a');glow(540,700,500,'rgba(255,240,200,.5)');ground(1220,'#c8a070','#7a5a3a');
   at(330,1330,.72,()=>person({...KUNTI,look:1,mouth:'smile',brow:0}));at(760,1330,.72,()=>person({...YUDH,look:-1,mouth:'open',talk:speak(t),brow:0,armR:-.5}))}
  else{sky('#ffd0b0','#e0907a','#a06a6a');glow(540,700,500,'rgba(255,230,200,.5)');ground(1220,'#c8a070','#7a5a3a');
   glow(260,1000,330,'rgba(255,245,220,.55)');at(260,1330,.72,()=>person({...MADRI,look:1,mouth:'smile',brow:0}));glow(760,1200,300,'rgba(255,240,180,.6)');
   lying(NAKULA,1010,1330,.56)}},
 // 9: the Yaksha was pleased - Dharma himself / and gave life to all four brothers
 t=>{const a=PH(9,1),k=es((t-a-.6)/1.6);sky('#ffe7b0','#ffc46a','#e08a5a');glow(540,520,600,'rgba(255,250,220,.8)');
  const d=es((t-L0(9))/1.2);at(540,840,.56,()=>{g.globalAlpha=d;person({...DHARMA,mouth:'smile',brow:0,eye:.9,armR:-.6-.5*k,armL:-.6-.5*k});g.globalAlpha=1});if(t>=a)motes(t,40,'#fff2b0',700,1300);
  [[130,SAHADEVA],[320,ARJUNA],[540,YUDH],[760,BHIMA],[950,NAKULA]].forEach(([x,o],i)=>{if(o===YUDH)at(x,1250,.46,()=>person({...o,lookY:-.6,mouth:'smile',brow:.2,armR:-.4,armL:-.4}));
   else{const kk=cl(k*1.6-i*.15);if(kk<1)lying(o,x+40,1250,.28,1-kk);else at(x,1250,.46,()=>person({...o,lookY:-.6,mouth:'smile',brow:.2,eye:.9}))}})},
 // 10: not causing pain to anyone / that is the highest dharma  (the warm close)
 t=>{const k=es((t-L0(10))/2.5);sky(mixC('#2a1a5a','#ffd9a0',k),mixC('#8a4a7a','#ffb870',k),'#ffe9c0');
  at(540,mix(1180,980,k),1,()=>sunDisk(t,150,.9));ground(1120,'#c8a070','#7a5a3a');lake(1330,t,640,110);
  [[190,SAHADEVA],[365,ARJUNA],[540,YUDH],[715,BHIMA],[890,NAKULA]].forEach(([x,o],i)=>at(x,1170,.38,()=>person({...o,mouth:'smile',brow:.1,eye:.85,blink:Math.sin(t*1.3+i)>.97?1:0,armR:-.25,armL:-.25})));
  motes(t,36,'#fff2c0',500,1250);glow(540,1000,500,'rgba(255,230,170,.35)')},
];
