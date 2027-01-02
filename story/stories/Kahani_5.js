const STORY={hot:['ग़ायब','घमंड','अनसुना','नमकीन','हर बूँद','तत् त्वम् असि','तुम हो'],
 title:['पानी में नमक…','कहाँ गया?'],next:'देवताओं का घमंड किसने तोड़ा?',num:5,src:'छांदोग्य उपनिषद् 6.1, 6.13'};
const UDD={robe:'#2a6f97',robe2:'#1a4a6a',shawl:'#fff1c8',beard:'#efe9e2',hair:'#efe9e2',long:1},SVK={robe:'#e8a02c',robe2:'#a6650f',shawl:'#d7263d',hair:'#241019'};
const yard=()=>{sky('#ffd9a0','#f3a26a','#c97a4a');glow(540,760,600,'rgba(255,220,150,.45)');at(880,1210,.5,hut);at(120,1220,.8,()=>tree());ground(1200,'#b98a52','#6a4424')};
const SC=[
 t=>{const n=PH(0,2),hit=cl(1-(t-n)/.5)*(t>=n);
  if(t<n){yard();
   at(290,1330,.86,()=>person({...UDD,look:1,brow:.3,mouth:t<PH(0,1)?'open':'flat',talk:speak(t),armR:-1.1}));
   at(790,1330,.86,()=>person({...SVK,look:-.3,lookY:.6,brow:-.2,armL:-.55,armR:-.55}));at(790,1000,.75,()=>bowl({t}))}
  else{g.save();g.translate(Math.sin(t*60)*12*hit,0);sky('#20304a','#2f5f8a','#6fa3c8');glow(540,1000,700,'rgba(160,220,255,.4)');
   at(540,1240,2.6,()=>bowl({t}));T('?',W/2,640,260,'#ffd23f',{stroke:'#5a1a00',lw:40,s:back((t-n)/.3)});g.restore()}},
 t=>{const p=PH(1,1),k=es((t-L0(1))/2);
  if(t<p){sky('#ffe6b0','#f5b26a','#9cc46a');for(let i=0;i<4;i++)at(100+i*300,1150,.7,()=>tree());ground(1140,'#8fbf6a','#3f6f2a');
   at(mix(880,600,k),1360,.9,()=>person({...SVK,lookY:-.3,brow:.4,mouth:'smile',armL:-.5}));at(mix(880,600,k)-120,1000,.8,pothi)}
  else{sky('#ffd23f','#f08a3a','#b8452a');glow(540,800,700,'rgba(255,240,170,.6)');
   at(540,1640,1.45,()=>person({...SVK,lookY:-.7,tilt:-.12,brow:.7,eye:.75,mouth:'smile'}));at(830,1180,1.0,pothi,-.15)}},
 t=>{const q=PH(2,1);
  if(t<q){forest(t);at(330,1330,.9,()=>person({...UDD,sit:1,look:1,brow:.2,mouth:'open',talk:speak(t)}));at(800,1330,.86,()=>person({...SVK,look:-1,lookY:-.2,mouth:'flat',brow:.3}))}
  else{sky('#2a1a4a','#5a3a7a','#c0703a');glow(540,800,650,'rgba(255,220,140,.5)');motes(t,25,'#ffe9a8');
   at(540,1640,1.45,()=>person({...UDD,mouth:'open',talk:speak(t),brow:.6,look:.3,armR:-.8}));
   T('?',860,560,200,'#ffd23f',{stroke:'#5a1a00',lw:34,s:back((t-q)/.3)})}},
 t=>{const a=PH(3,1),b=PH(3,2);
  if(t<a){forest(t);at(330,1330,.9,()=>person({...UDD,sit:1,look:1,brow:.5,mouth:'smile'}));at(790,1330,.86,()=>person({...SVK,look:-1,lookY:.6,tilt:.18,brow:-.3,mouth:'open',talk:speak(t),armL:-.5,armR:-.5}))}
  else if(t<b){sky('#ffe0a8','#f3b070','#d08a4a');glow(540,1000,600,'rgba(255,240,200,.6)');const k=cl((t-a)/1.1),y=mix(520,1080,es(k));
   at(540,1300,2.4,()=>bowl({t,salt:t-a>1.1?1:0}));if(t-a<1.1)at(540,y,2.2,()=>{P('M-30,4L-22,-16L6,-22L30,-8L26,8L-6,14Z','#fff',5)});
   if(t-a>1.1){const r=es((t-a-1.1)/.6);g.globalAlpha=1-r;E(540,1032,120+220*r,26+40*r,null,6);g.globalAlpha=1}}
  else{sky('#0b0f2a','#1d2a5a','#3a3a6a');stars(t,80,1100);E(820,420,80,80,'#fff4d6',6);glow(820,420,260,'rgba(255,240,200,.5)');ground(1200,'#3a3050','#1a1428');
   at(540,1240,1.4,()=>bowl({t,salt:.85}))}},
 t=>{const a=PH(4,1),b=PH(4,2);
  if(t<a){sky('#ffe7b0','#ffb24a','#e0803a');at(540,1050,1,()=>sunDisk(t,150,es((t-L0(4))/.8)));ground(1200,'#b98a52','#6a4424');at(540,1250,1.4,()=>bowl({t}))}
  else if(t<b){sky('#ffe7b0','#f7b26a','#d08a4a');glow(540,900,600,'rgba(255,240,190,.5)');
   at(540,1700,1.45,()=>person({...SVK,lookY:.7,brow:-.9,eye:1.15,mouth:'open',talk:speak(t),look:Math.sin(t*3)*.5}));at(540,1240,1.7,()=>bowl({t}))}
  else{sky('#14324a','#1f5f7a','#3a8fa8');const k=es((t-b)/1.3);at(540,880,.95,()=>potSection(t,{spark:k,lump:1-k}))}},
 t=>{let j=0;while(j<5&&t>=PH(5,j+1))j++;const s0=PH(5,j);
  if(j%2===0){const lv=j/2;sky(['#14324a','#1a2f5a','#2a1f4a'][lv],'#1f5f7a','#3a8fa8');
   at(540,880,.95,()=>potSection(t,{spark:1,lv,k:es((t-s0)/.25)}));
   T(['ऊपर','बीच','तल'][lv],170,[690,900,1110][lv],86,'#fff',{s:back((t-s0)/.25)})}
  else{const c=['#ffd23f','#ff9f43','#ff6b6b'][(j-1)/2];sky(c,'#f08a3a','#b8452a');glow(540,780,600,'rgba(255,255,220,.6)');
   at(540,1640,1.45,()=>person({...SVK,eye:.55,brow:-.6,mouth:'open',talk:.6,tilt:[-.1,.1,0][(j-1)/2],look:[-.4,.4,0][(j-1)/2]}));
   for(let i=0;i<10;i++){const a=i*.63+t,r=420+30*Math.sin(t*5+i);at(540+Math.cos(a)*r,760+Math.sin(a)*r*.5,1.3*back((t-s0)/.2),()=>P('M0,-12L5,0L0,12L-5,0Z','#fff',3))}}},
 t=>{const a=PH(6,1),b=PH(6,2);
  if(t<a){sky('#2a1f4a','#3a4f8a','#7aa3c8');glow(540,800,700,'rgba(200,230,255,.45)');at(540,1640,1.45,()=>person({...UDD,mouth:'open',talk:speak(t),brow:.7,look:0}))}
  else if(t<b){sky('#0f2a4a','#1f5f8a','#4fa3c8');motes(t,30,'#dff4ff');at(540,900,1.25*back((t-a)/.35),()=>drop(t))}
  else{const k=es((t-b)/1);sky('#120a2a','#2a1a4a','#5a3a6a');stars(t,60,900);glow(540,950,350+250*k,'rgba(255,230,150,.75)',k);
   at(540,1520,1.12,()=>person({...SVK,mouth:'flat',brow:.3,eye:.9,lookY:.4}));glow(540,1040,140+60*Math.sin(t*3),'rgba(255,250,210,.9)',k)}},
 t=>{const a=PH(7,1),b=PH(7,2),c=PH(7,3);
  if(t<a){sky('#0b0f2a','#22184a','#5a2a4a');stars(t,60,800);at(540,1240,.5,()=>fire(0,0,1,t));glow(540,1150,400,'rgba(255,170,80,.4)');
   at(250,1330,.82,()=>person({...UDD,sit:1,look:1,brow:.5,mouth:'open',talk:speak(t)}));at(830,1330,.82,()=>person({...SVK,sit:1,look:-1,brow:.3,mouth:'flat'}))}
  else if(t<b){sky('#22184a','#4a2a5a','#a0603a');glow(540,800,600,'rgba(255,210,140,.5)');at(540,1640,1.45,()=>person({...UDD,mouth:'smile',talk:speak(t),brow:.8,look:.5,armR:-1.0}))}
  else{const k=es((t-b)/.8);sky('#120626','#3a1250','#8a3a5a');stars(t,90,1100);glow(540,1000,900*k+1,'rgba(255,210,120,.6)');glow(540,1000,380*k+1,'rgba(255,250,220,.8)');motes(t,50,'#ffe9a8');
   T('तत् त्वम् असि',W/2,500,124,'#ffd23f',{stroke:'#5a1a00',lw:30,s:back((t-b)/.35)});
   at(540,t<c?1430:1560,t<c?.95:1.25,()=>person({...SVK,sit:1,mouth:'smile',brow:.6,eye:t<c?.6:1,look:0}))}},
 // 8: pride dissolved like salt in water / "Father, explain more" (the warm close)
 t=>{const a=PH(8,1),k=es((t-L0(8))/3);sky(`rgb(${mix(42,255,k)|0},${mix(26,210,k)|0},${mix(90,150,k)|0})`,'#f0a070','#ffe2b0');at(540,mix(820,560,k),1,()=>sunDisk(t,110,.9));ground(1180,'#c8a070','#7a5a3a');
  if(t<a){at(540,1290,1.4,()=>bowl({t}));motes(t,40,'#fff6d0',700,1250);at(860,1330,.7,()=>person({...SVK,sit:1,look:-1,lookY:.5,mouth:'smile',brow:-.1,eye:.9}))}
  else{motes(t,36,'#fff2c0',500,1250);at(270,1330,.8,()=>person({...UDD,sit:1,look:1,mouth:'smile',brow:-.1,eye:.9}));
   at(810,1330,.8,()=>person({...SVK,sit:1,look:-1,mouth:'open',talk:speak(t),brow:-.15,eye:.95,tilt:.06,armR:-.5,armL:-.5}))}},
];
