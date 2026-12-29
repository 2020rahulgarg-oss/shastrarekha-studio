const STORY={hot:['मुझे नहीं पता','सत्यकाम।','नहीं जानती','वही सच','सच्चा शिष्य','चार सौ','हज़ार','चमक'],
 title:['तुम्हारा कुल?','मुझे नहीं पता!'],next:'पानी में छुपा जवाब',num:4,src:'छांदोग्य उपनिषद् 4.4–4.9'};
const GAU={...GURU,robe:'#c9503a',robe2:'#8a2a1a',shawl:'#ffe7b0'},JAB={woman:1,robe:'#2a8f6a',robe2:'#1a5f4a',shawl:'#ffcf4a'};
function herd(t,n,y0,sc=.42,thin=0){for(let i=0;i<n;i++){const r=Math.floor(i/6),x=90+(i%6)*180+(r%2)*90-40,y=y0+r*95;at(x,y,sc*(1+r*.12),()=>cow({c:thin?'#e8dccb':'#fff4e6'}),0,i%2?-1:1)}}
function counter(t,a,from,to,y=520){const k=es((t-a)/1.4),v=Math.round(mix(from,to,k)/10)*10;T(String(v),W/2,y,200,'#ffd23f',{stroke:'#5a1a00',lw:34,s:back((t-a)/.3)})}
const SC=[
 t=>{const b=PH(0,1),n=PH(0,2),hit=cl(1-(t-n)/.5)*(t>=n);g.save();const z=1+.015*t+(t>n?.1*eo((t-n)/.25):0);g.translate(W/2,1100);g.scale(z,z);g.translate(-W/2+Math.sin(t*60)*10*hit,-1100);
  forest(t);at(830,1230,.5,hut);
  at(300,1330,.86,()=>person({...GAU,sit:0,brow:.4,mouth:t<b?'open':'flat',talk:speak(t),look:1,armR:-.5}));
  at(770,1330,1.1,()=>boyStand({look:-1,brow:t>n?-.6:0,mouth:t>b?'open':'flat',talk:speak(t),eye:t>n?1.1:1}));g.restore();
  if(hit>.55){g.fillStyle=`rgba(255,240,210,${hit-.55})`;g.fillRect(0,0,W,H)}},
 t=>{const w=PH(1,1);
  if(t<w){sky('#ffe0a0','#f7a860','#8fbf6a');glow(540,800,600,'rgba(255,230,150,.5)');at(540,1560,1.75,()=>boyStand({mouth:'smile',brow:.4}));T('सत्यकाम',W/2,430,120,'#ffd23f',{s:back((t-L0(1))/.3)})}
  else{sky('#ffd89a','#f0a060','#7fb35e');const k=es((t-w)/1.5);at(780,mix(900,860,k),.5,hut);for(let i=0;i<3;i++)at(640+i*180,900,.35,()=>tree());ground(1000,'#7fb35e','#3f6f2a');
   g.lineWidth=60;g.strokeStyle='#d8b27a';g.beginPath();g.moveTo(300,1920);g.quadraticCurveTo(500,1200,760,920);g.stroke();
   at(mix(300,380,k),1450,1.05,()=>boyStand({look:1,lookY:-.6,mouth:'smile',brow:.5,walk:t*6}))}},
 t=>{const m=PH(2,1),j=PH(2,2),s=PH(2,3);sky('#5a2a1a','#a0522d','#d08a4a');glow(540,700,600,'rgba(255,200,120,.45)');
  P('M-20,1240L1100,1240L1100,1960L-20,1960Z','#6a3a1f',0);for(let i=0;i<6;i++)P(`M${i*200},1240L${i*200-60},1960`,'',4,'#5a2a14');
  at(880,700,.5,()=>{P('M-160,-160L160,-160L160,160L-160,160Z','#3a1a0a',8);P('M0,-160L0,160M-160,0L160,0','',8,'#8a5a2a')});
  if(t<m){at(330,1330,.85,()=>boyStand({look:1,lookY:-.4,mouth:'open',talk:speak(t),brow:-.3}));at(740,1330,.85,()=>person({...JAB,look:-1,mouth:'flat',brow:0}))}
  else if(t<s){at(540,1600,1.4,()=>person({...JAB,look:t<j?-.5:0,mouth:'open',talk:speak(t),brow:-.8,lookY:t>j?.3:0}))}
  else{at(330,1330,.85,()=>boyStand({look:1,lookY:-.4,mouth:'smile',brow:.4}));at(740,1330,.85,()=>person({...JAB,look:-1,mouth:'smile',brow:.4,armR:-.4,armL:-.7}));
   T('जबाला',740,450,96,'#ffd23f',{s:back((t-s)/.3)});T('सत्यकाम',330,620,86,'#fff',{s:back((t-s-.9)/.3)})}},
 t=>{const v=PH(3,1);forest(t);at(830,1220,.55,hut);
  at(300,1330,.82,()=>person({...GAU,sit:1,look:1,brow:t>v?.6:0,mouth:t>v?'smile':'flat'}));
  if(t>v)glow(760,900,420,'rgba(255,230,150,.7)',es((t-v)/.4));
  at(mix(1000,760,es((t-L0(3))/.9)),1330,1.0,()=>boyStand({look:-1,mouth:t>v?'open':'flat',talk:speak(t),brow:.3,walk:t<v?t*7:0}))},
 t=>{const s=PH(4,1);sky('#ffe6a0','#ffb24a','#e0803a');glow(540,800,800,'rgba(255,240,180,.7)');motes(t,30,'#fff3c8');
  at(540,1620,1.45,()=>person({...GAU,mouth:t<s?'open':'smile',talk:speak(t),brow:.8,look:0,armR:t>s?-.9:-.2,armL:t>s?-.9:-.2}));
  if(t>s)T('सत्य',W/2,440,190,'#ffd23f',{s:back((t-s)/.35),stroke:'#5a1a00',lw:34})},
 t=>{const b=PH(5,1),h=PH(5,2);sky('#ffe7b0','#f5c070','#a8c870');ground(1000,'#9cc46a','#4a7a2a');
  if(t<b){herd(t,12,1020,.42,1);counter(t,L0(5)+.6,0,400)}
  else{at(540,1560,1.6,()=>boyStand({mouth:'open',talk:speak(t),brow:t>h?1.2:.4,look:0,armR:t>h?-2.6:-.2}));if(t>h){glow(540,430,380,'rgba(255,210,80,.7)');T('1000',W/2,430,230,'#ffd23f',{stroke:'#5a1a00',lw:36,s:back((t-h)/.3)})}}},
 t=>{const a=L0(6),q=PH(6,1),d=PH(6,2);
  if(t<q){sky('#ffd8a0','#f0a060','#8fbf6a');ground(900,'#7fb35e','#3f6f2a');herd(t,30,930,.34);counter(t,a+.2,400,1000,480)}
  else{forest(t);g.fillStyle='rgba(20,10,40,.3)';g.fillRect(0,0,W,H);
   if(t>d+.9)glow(540,830,360,'rgba(255,240,180,.8)',es((t-d-.9)/.5));
   at(540,1330,.9,()=>boyStand({look:Math.sin(t*1.5),mouth:'open',talk:.5,brow:-.3,eye:1.1}));
   const it=[[q,190,1030,.85,()=>bull({})],[q+.55,890,1020,1.1,()=>fire(0,0,1,t)],[q+1.05,140,1320,1.0,()=>swan({neck:Math.sin(t*3)})],[d,870,1320,1.05,()=>diver({})]];
   for(const[p,x,y,s,f]of it)if(t>p){glow(x,y-160,230,'rgba(255,230,140,.6)');at(x,y,s*back((t-p)/.3),f,0,x>540?-1:1)}
   }},
 t=>{const c=PH(7,1);
  if(t<c){forest(t);at(830,1220,.55,hut);at(320,1330,.86,()=>person({...GAU,look:1,brow:.9,eye:1.15,mouth:'open',talk:speak(t)}));at(mix(1100,780,es((t-L0(7))/.8)),1330,1.0,()=>boyStand({look:-1,mouth:'smile',brow:.4,walk:t*7}))}
  else{const k=es((t-c)/.8);sky('#1a0b2a','#4a2a5a','#c0703a');glow(540,860,900*k+1,'rgba(255,220,130,.75)');glow(540,860,420*k+1,'rgba(255,250,220,.85)');motes(t,50,'#ffe9a8');
   at(540,1700,2.2,()=>boyStand({mouth:'smile',brow:.6,look:0}))}},
];
