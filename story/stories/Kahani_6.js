const STORY={hot:['जला तक नहीं','नहीं जला','जीत तो हमारी','यक्ष','तिनका','हिला तक नहीं','ग़ायब','उमा हैमवती','ब्रह्म था','महिमा','सबसे पहले','श्रेष्ठ'],
 title:['देवताओं का घमंड','किसने तोड़ा?'],next:'एक तालाब, चार लाशें, एक सवाल',num:6,src:'केन उपनिषद् 3–4'};
const field=(a='#1a1440',b='#4a2a6a',c='#c0703a')=>{sky(a,b,c);stars(0,40,700);ground(1220,'#5a6a3a','#1f2a14')};
const heaven=t=>{sky('#ffe7b0','#ffc46a','#e08a5a');glow(540,300,700,'rgba(255,250,220,.7)');for(let i=0;i<6;i++)E(100+i*190,1150+Math.sin(i*2)*30,170,60,'#fff4e6',0);ground(1220,'#fff1d6','#e8c79a')};
const SC=[
 // 0: Agni boasts / one blade / did not burn
 t=>{const a=PH(0,1),b=PH(0,2),hit=cl(1-(t-b)/.5)*(t>=b);
  if(t<a){field();at(880,1300,.62,()=>yakshaForm(t));at(300,1320,.82,()=>{flames(t,1.1);person({...AGNI,look:1,brow:.5,mouth:'open',talk:speak(t),armR:-1.0,armL:-.6})});at(700,1300,1,()=>tinka())}
  else{g.save();g.translate(Math.sin(t*60)*14*hit,0);sky('#1a0a20','#4a1420','#a03a1a');glow(540,1000,600,'rgba(255,140,40,.5)');ground(1240,'#4a3020','#1a1008');
   at(540,1270,2.6,()=>tinka({glow:t>=b?.8:.3}));at(540,1300,1,()=>flames(t,1.3,t<b?1:.55*(1-cl((t-b)/.6))));
   if(t>=b)T('!',860,620,280,'#ffd23f',{stroke:'#5a1a00',lw:40,s:back((t-b)/.3)});g.restore()}},
 // 1: victory / gods say ours
 t=>{const a=PH(1,1),b=PH(1,2);
  if(t<a){heaven(t);glow(540,200,500,'rgba(255,255,255,.6)');
   for(const[x,o]of[[200,AGNI],[540,INDRA],[880,VAYU]])at(x,1320,.66,()=>person({...o,lookY:-.6,mouth:'smile',brow:.3,armR:-.4,armL:-.4}))}
  else if(t<b){heaven(t);for(const[x,o,l]of[[200,AGNI,1],[540,INDRA,0],[880,VAYU,-1]])at(x,1320,.66,()=>person({...o,look:l*.6,lookY:-.4,tilt:-l*.08,mouth:'smile',brow:.7,eye:.8,armR:-.25,armL:-.25}))}
  else{sky('#ffd23f','#f08a3a','#b8452a');glow(540,780,650,'rgba(255,240,170,.6)');
   at(540,1660,1.42,()=>person({...INDRA,lookY:-.5,brow:.4,eye:.85,mouth:'open',talk:speak(t),armR:-2.2+.1*Math.sin(t*4),armL:-2.2+.1*Math.sin(t*4+1)}))}},
 // 2: a Yaksha appears / who is it?
 t=>{const a=PH(2,1),k=es((t-L0(2))/1.2);
  if(t<a){sky('#0b0f2a','#1d1a4a','#4a2a5a');stars(t,90,1200);at(540,1280,.95*k+.05,()=>yakshaForm(t,k));ground(1230,'#2a2440','#100c1c')}
  else{sky('#14102e','#2a1f5a','#6a3a6a');stars(t,60,900);at(540,1060,.5,()=>yakshaForm(t));ground(1230,'#2a2440','#100c1c');
   for(const[x,o,l]of[[200,AGNI,.6],[540,INDRA,0],[880,VAYU,-.6]])at(x,1360,.62,()=>person({...o,look:l,lookY:-.7,brow:-.6,mouth:'open',talk:.3}));
   T('?',540,560,220,'#ffd23f',{stroke:'#5a1a00',lw:34,s:back((t-a)/.3)})}},
 // 3: Agni goes / "I can burn all" / Yaksha places a blade
 t=>{const a=PH(3,1),b=PH(3,2);
  if(t<a){field('#120a2a','#3a1a4a','#8a3a3a');at(860,1300,.6,()=>yakshaForm(t));const x=mix(160,420,es((t-L0(3))/1.4));at(x,1330,.72,()=>person({...AGNI,look:1,brow:.4,mouth:'flat'}))}
  else if(t<b){sky('#3a0a10','#a02a1a','#f08a3a');at(540,1640,1.1,()=>flames(t,1.6));at(540,1660,1.42,()=>person({...AGNI,brow:.4,eye:.9,mouth:'open',talk:speak(t),look:.3,armR:-.9,armL:-.9}))}
  else{const k=es((t-b)/1.1);sky('#0b0f2a','#1d1a4a','#5a3a6a');glow(540,700,600,'rgba(255,240,190,.5)');ground(1220,'#3a3050','#1a1428');
   at(540,mix(700,1240,k),2.2,()=>tinka({glow:.9}));glow(540,mix(500,1040,k),180,'rgba(255,255,230,.7)')}},
 // 4: full force / did not burn
 t=>{const a=PH(4,1);
  if(t<a){sky('#2a0608','#8a1a10','#f05a1a');at(540,1300,1.6,()=>flames(t*1.6,1.25));at(540,1260,1.8,()=>tinka());at(250,1500,.82,()=>person({...AGNI,look:1,brow:-.3,eye:1.1,mouth:'open',talk:.5,armR:-1.5,armL:-.9}))}
  else{const k=es((t-a)/.6);sky('#1a1030','#3a2a4a','#5a3a3a');at(540,1300,1.6,()=>flames(t,1.1,.5*(1-k)));at(540,1260,2.6,()=>tinka({glow:.6}));
   at(820,1540,.8,()=>person({...AGNI,look:-1,lookY:.5,brow:-1,eye:1.1,mouth:'sad',armR:-.15,armL:-.15}))}},
 // 5: Vayu goes / "I can blow away all" / did not even move
 t=>{const a=PH(5,1),b=PH(5,2);
  if(t<a){sky('#cfe8ff','#8fc0e8','#6fa0c0');ground(1220,'#7fbf6a','#2f6a2a');at(880,1300,.6,()=>yakshaForm(t));windLines(t,.6);
   const x=mix(140,420,es((t-L0(5))/1));at(x,1330,.72,()=>person({...VAYU,look:1,brow:.4,mouth:'flat'}))}
  else if(t<b){sky('#e6f4ff','#9fd0f0','#5f98c8');windLines(t,.9,300,1250);at(540,1660,1.42,()=>person({...VAYU,brow:.4,eye:.9,mouth:'open',talk:speak(t),look:-.3,armR:-1.2,armL:-1.2}))}
  else{sky('#5a7a9a','#3a5a7a','#2a3a5a');for(let i=0;i<5;i++)at(80+i*230,1180,.7,()=>tree(),.25+.08*Math.sin(t*8+i));ground(1200,'#5f8f4a','#2a4a1a');windLines(t*1.6,1,350,1250);
   at(540,1240,2.6,()=>tinka({glow:.5}));T('!',860,620,260,'#ffd23f',{stroke:'#1a2a4a',lw:38,s:back((t-b)/.3)})}},
 // 6: Indra goes / Yaksha vanishes / Uma Haimavati
 t=>{const a=PH(6,1),b=PH(6,2);
  if(t<a){field('#0b0f2a','#22184a','#5a2a4a');at(860,1300,.62,()=>yakshaForm(t));at(mix(160,400,es((t-L0(6))/.8)),1330,.74,()=>person({...INDRA,look:1,brow:.3,mouth:'flat'}))}
  else if(t<b){const k=es((t-a)/.5);field('#0b0f2a','#22184a','#5a2a4a');at(860,1300,.62,()=>yakshaForm(t,1-k));
   at(360,1560,1.05,()=>person({...INDRA,look:1,brow:-.9,eye:1.2,mouth:'open',talk:.5,tilt:.05}))}
  else{const k=es((t-b)/.8);sky('#2a1a5a','#6a4a9a','#ffd8a0');peaks();glow(540,760,800*k+1,'rgba(255,220,150,.6)');glow(540,820,320,'rgba(255,250,230,.8)',k);motes(t,40,'#ffe9a8');
   at(540,1680,1.38,()=>{person({...UMA,mouth:'smile',brow:0,eye:1,look:0,neck:1});g.save();g.translate(0,-652);tiara();g.restore()})}},
 // 7: Indra asks / it was Brahman / the victory was Brahman's
 t=>{const a=PH(7,1),b=PH(7,2);
  if(t<a){sky('#2a1a5a','#6a4a9a','#ffd8a0');peaks();glow(760,800,500,'rgba(255,220,150,.5)');ground(1230,'#e9f2ff','#8fa8c8');
   at(300,1330,.8,()=>person({...INDRA,look:1,brow:-.3,mouth:'open',talk:speak(t),armR:-.6}));at(780,1330,.8,()=>{person({...UMA,look:-1,brow:0,mouth:'smile',neck:1});g.save();g.translate(0,-652);tiara();g.restore()})}
  else if(t<b){sky('#3a1a6a','#8a5aa0','#ffd8a0');glow(540,760,700,'rgba(255,230,160,.6)');motes(t,40,'#ffe9a8');
   at(540,1680,1.38,()=>{person({...UMA,mouth:'open',talk:speak(t),brow:-.1,look:0,neck:1,armR:-.7});g.save();g.translate(0,-652);tiara();g.restore()})}
  else{const k=es((t-b)/.9);sky('#120626','#3a1250','#8a3a5a');stars(t,80,1000);glow(540,420,900*k+1,'rgba(255,220,130,.6)');glow(540,420,300*k+1,'rgba(255,255,235,.9)');
   for(const[x,o]of[[220,AGNI],[540,INDRA],[860,VAYU]])at(x,1330,.72,()=>person({...o,lookY:mix(-.6,.8,k),tilt:0,brow:-.3,eye:mix(1,.7,k),mouth:'smile'}))}},
// 8: Indra was the first to know Brahman / so he became the foremost of the gods (the warm close)
 t=>{const a=PH(8,1),k=es((t-L0(8))/3);sky(`rgb(${mix(42,255,k)|0},${mix(26,214,k)|0},${mix(90,160,k)|0})`,'#f0a070','#ffe6b8');peaks('#fff6e8','#e8b890');
  glow(540,560,520,'rgba(255,245,210,.7)');motes(t,40,'#fff2c0',400,1250);ground(1220,'#f0d9a8','#c8a070');
  if(t<a){glow(540,900,380,'rgba(255,250,225,.8)',k);at(540,1660,1.38,()=>person({...INDRA,lookY:-.5,mouth:'smile',brow:-.1,eye:.95,armR:-.35,armL:-.35}))}
  else{for(const[x,o,l]of[[200,AGNI,1],[880,VAYU,-1]])at(x,1330,.62,()=>person({...o,look:l*.6,mouth:'smile',brow:-.1,eye:.9,armR:-.2,armL:-.2}));
   glow(540,1000,300,'rgba(255,245,210,.8)');at(540,1360,.78,()=>person({...INDRA,mouth:'smile',brow:-.1,eye:.95,armR:-.5,armL:-.5}))}},
];
