const STORY={hot:['हज़ारों साल','ऋग्वेद','विश्वतः','शुभ विचार','भला सुनें','भला देखें','पूरी उम्र','शुभ नव वर्ष'],
 title:['नया साल,','वेदों वाला'],next:'बिना पिता के नाम का शिष्य',num:'विशेष',src:'ऋग्वेद 1.89.1, 1.89.8'};
const night=(t,a='#0a0626',b='#24124a',c='#5a2a5a')=>{sky(a,b,c);stars(t,80,1100)};
const SC=[
 t=>{const j=PH(0,1),hit=cl(1-(t-j)/.5)*(t>=j);
  if(t<j){night(t);fireworks(t,6,560,820);T('2027',W/2,650,230,'#ffd23f',{stroke:'#5a1a00',lw:36,s:1+.03*Math.sin(t*4)});ground(1230,'#2a1a3a','#100818');
   at(540,1290,.62,()=>fire(0,0,1,t));at(250,1330,.6,()=>person({...RISHI,sit:1,look:1,lookY:-.6,brow:.6,mouth:'smile'}));at(830,1330,.6,()=>person({woman:1,robe:'#d7263d',robe2:'#8c1230',shawl:'#ffc233',look:-.4,lookY:-.7,mouth:'smile',armR:-.5}))}
  else{g.save();g.translate(Math.sin(t*60)*10*hit,0);sky('#2a1040','#6a2a5a','#d08a3a');glow(540,860,700,'rgba(255,210,120,.6)');motes(t,40,'#ffe9a8');
   at(540,960,2.1*back((t-j)/.35),pothi);T('ऋग्वेद',W/2,700,150,'#ffd23f',{stroke:'#5a1a00',lw:34,s:back((t-j-.15)/.3)});g.restore()}},
 t=>{const a=PH(1,1);
  if(t<a){night(t,'#120a2a','#2a1a4a','#7a3a3a');glow(540,1100,500,'rgba(255,150,60,.4)');ground(1220,'#5a3020','#1a0c08');at(540,1260,.75,()=>fire(0,0,1,t));
   at(230,1330,.8,()=>person({...RISHI,sit:1,look:1,brow:.4,mouth:'flat'}));at(850,1330,.8,()=>person({robe:'#d9702a',robe2:'#8a3a14',beard:'#3a2a2a',hair:'#241019',sit:1,look:-1,brow:.4,mouth:'flat'}))}
  else{sky('#1a0f3a','#3a2a6a','#c0703a');glow(540,520,600,'rgba(255,230,170,.6)');stars(t,50,700);motes(t,30,'#ffe9a8');
   at(540,1640,1.45,()=>person({...RISHI,lookY:-.8,brow:.9,mouth:'open',talk:speak(t),armR:-2.3,armL:-2.3}))}},
 t=>{const a=PH(2,1);sky('#2a1a10','#6a3a1a','#c08040');glow(540,860,650,'rgba(255,220,140,.6)');
  at(540,900,mix(1.6,2.4,es((t-L0(2))/2.5)),pothi);
  if(t>=a){motes(t,50,'#fff4c0');const k=back((t-a)/.35);T('ऋग्वेद 1.89.1',W/2,560,120,'#ffd23f',{stroke:'#5a1a00',lw:30,s:k});
   for(let i=0;i<6;i++){const ang=i*1.047+t;at(540+Math.cos(ang)*380,900+Math.sin(ang)*240,k,()=>P('M0,-18L6,0L0,18L-6,0Z','#fff',3))}}},
 t=>{const k=es((t-L0(3))/2.6);sky(mix(0,1,k)>.5?'#ffcf8a':'#2a1a4a','#f29b5a','#c0603a');
  at(540,1180,1,()=>sunDisk(t,170,k));glow(540,1050,600,'rgba(255,200,120,.5)',k);ground(1230,'#b98a52','#4a2a14');
  at(540,1330,.95,()=>person({...RISHI,sit:1,eye:.45,brow:.3,mouth:'open',talk:speak(t),armR:-.4,armL:-.4}));
  at(180,1250,.8,()=>diya(t,1));at(900,1250,.8,()=>diya(t,2))},
 t=>{const a=PH(4,1),k=cl((t-L0(4))/1.4);sky('#1a1240','#3a2a7a','#7a5ab0');stars(t,60,1100);
  lightRays(t,540,820,k);if(k>=1)glow(540,820,560,'rgba(255,235,170,.55)');
  at(540,1340,.95,()=>person({woman:1,robe:'#2a8f6a',robe2:'#145a40',shawl:'#ffd23f',mouth:t>a?'smile':'flat',brow:.6,eye:t>a?.8:1,armR:t>a?-1.0:-.2,armL:t>a?-1.0:-.2,lookY:-.3}));
  if(t>a)motes(t,40,'#fff4c0')},
 t=>{const a=PH(5,1),b=PH(5,2);
  if(t<a){sky('#ffe0a8','#f3b070','#d08a4a');glow(540,900,600,'rgba(255,240,200,.6)');ground(1220,'#8fbf6a','#3f6f2a');at(160,1240,.7,()=>tree());at(940,1240,.7,()=>tree());
   at(540,1330,.9,()=>person({...RISHI,sit:1,mouth:'open',talk:speak(t),brow:.5,armR:-.9}))}
  else if(t<b){sky('#14324a','#1f5f7a','#3a8fa8');glow(540,700,600,'rgba(180,230,255,.5)');
   at(540,1640,1.45,()=>person({robe:'#7b2cbf',robe2:'#4a1780',shawl:'#ffcf4a',hair:'#241019',eye:.5,brow:.6,mouth:'smile',tilt:.12,look:.4}));soundArcs(t,700,700,1);soundArcs(t,380,700,-1)}
  else{sky('#ffd23f','#f08a3a','#b8452a');glow(540,700,700,'rgba(255,255,220,.6)');
   at(540,1640,1.45,()=>person({woman:1,robe:'#d7263d',robe2:'#8c1230',shawl:'#ffc233',eye:1.15,brow:.8,mouth:'smile'}));
   for(let i=0;i<10;i++){const an=i*.63+t,r=360+30*Math.sin(t*5+i);at(540+Math.cos(an)*r,690+Math.sin(an)*r*.45,1.3*back((t-b)/.25),()=>P('M0,-12L5,0L0,12L-5,0Z','#fff',3))}}},
 t=>{const a=PH(6,1);
  if(t<a){sky('#ffe7b0','#ffb24a','#e0803a');at(540,1060,1,()=>sunDisk(t,160,1));ground(1220,'#8fbf6a','#3f6f2a');
   at(540,1360,1.0,()=>person({robe:'#e8622c',robe2:'#a63a12',shawl:'#ffd27a',hair:'#241019',mouth:'smile',brow:.5,armR:-2.4,armL:-2.4}))}
  else{sky('#ffd9a0','#f3a26a','#c97a4a');glow(540,760,600,'rgba(255,220,150,.45)');at(540,980,.9,()=>sunDisk(t,130,1));ground(1220,'#b98a52','#6a4424');
   at(360,1340,.9,()=>person({robe:'#2a6f97',robe2:'#1a4a6a',shawl:'#fff1c8',beard:'#efe9e2',hair:'#efe9e2',look:.6,mouth:'smile',brow:.6}));
   at(720,1340,.86,()=>person({woman:1,robe:'#d7263d',robe2:'#8c1230',shawl:'#fff1c8',hair:'#d8d2cc',look:-.6,mouth:'smile',brow:.6}))}},
 t=>{const a=PH(7,1),b=PH(7,2);
  if(t<a){sky('#22184a','#4a2a5a','#a0603a');glow(540,800,600,'rgba(255,210,140,.5)');motes(t,30,'#ffe9a8');
   at(540,1640,1.45,()=>person({...RISHI,mouth:'smile',talk:speak(t),brow:.8,eye:.8,armR:-1.9}))}
  else if(t<b){night(t,'#1a0f3a','#3a1a5a','#a0503a');fireworks(t,4,200,600);ground(1230,'#3a2a20','#120a08');
   at(180,1340,.62,()=>person({robe:'#2a6f97',robe2:'#1a4a6a',beard:'#efe9e2',hair:'#efe9e2',mouth:'smile',look:.5}));
   at(420,1340,.68,()=>person({robe:'#e8622c',robe2:'#a63a12',shawl:'#ffd27a',mouth:'smile',look:.3,armR:-.6}));
   at(650,1340,.64,()=>person({woman:1,robe:'#d7263d',robe2:'#8c1230',shawl:'#ffc233',mouth:'smile',look:-.3,armL:-.6}));
   at(880,1340,.8,()=>boyStand({}));for(let i=0;i<5;i++)at(120+i*210,1420,.5,()=>diya(t,i))}
  else{const k=back((t-b)/.35);night(t,'#0a0626','#2a1050','#7a2a5a');fireworks(t+3,8,180,1000);
   T('शुभ नव वर्ष',W/2,640,150,'#fff',{stroke:'#5a1a00',lw:32,s:k});T('2027',W/2,880,230,'#ffd23f',{stroke:'#5a1a00',lw:36,s:k});
   for(let i=0;i<5;i++)at(120+i*210,1240,.7,()=>diya(t,i))}},
];
