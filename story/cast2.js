// person(o): any adult. Origin = feet, ~780 tall. o: skin,robe,robe2,shawl,hair,beard(colour|null),crown,woman,armR/armL (radians; 0 down, negative = raised outwards on the right),
// plus face options: look,lookY,brow,mouth('flat'|'open'|'smile'|'sad'),talk,eye,blink,tilt. sit:true = seated cross-legged (~560 tall).
function person(o={}){const sk=o.skin||'#c98553',r1=o.robe||'#e8622c',r2=o.robe2||'#a63a12',sh=o.shawl||'#ffb347',hr=o.hair||'#241019',wo=o.woman;
  g.save();
  if(o.sit){P('M-210,-4C-226,-80 -130,-140 0,-140C130,-140 226,-80 210,-4C120,20 -120,20 -210,-4Z',r1);P('M-170,-26C-70,-76 60,-76 172,-28','',6,r2);g.translate(0,210)}
  else{P(wo?'M-96,-420C-130,-260 -190,-90 -180,0L180,0C190,-90 130,-260 96,-420Z':'M-116,-420C-146,-260 -156,-90 -138,0L138,0C156,-90 146,-260 116,-420Z',r1);P('M-24,-410C-44,-260 -40,-110 -20,-6M54,-400C76,-260 78,-120 66,-6','',6,r2);if(wo)P('M-181,-34C-60,-8 60,-8 181,-34L180,0L-180,0Z',sh,6)}
  const arm=(s,a)=>{g.save();g.translate(s*(wo?92:110),-498);g.scale(s,1);g.rotate(a);P('M24,-4C40,64 36,140 22,190C10,204 -14,200 -20,184C-22,120 -26,60 -24,2Z',sk);P('M20,176C30,206 26,240 10,250C-8,254 -22,232 -20,178Z',sk,6);if(wo){P('M-28,-6C-30,30 -28,60 -26,82L34,84C38,50 34,20 26,-8Z',r2,6);P('M-22,150L30,152L29,166L-22,164Z','#ffcf4a',5)}else P('M-24,128L34,132L33,150L-24,146Z','#ffcf4a',5);g.restore()};
  arm(-1,o.armL==null?-.12:o.armL);
  if(wo){P('M-104,-520C-120,-450 -104,-410 -96,-392C-30,-368 30,-368 96,-392C104,-410 120,-450 104,-520C50,-552 -50,-552 -104,-520Z',r2);P('M-108,-524C-50,-440 40,-400 100,-396L92,-340C0,-350 -96,-420 -128,-480Z',sh)}
  else{P('M-120,-520C-144,-440 -134,-400 -120,-366C-40,-336 40,-336 120,-366C134,-400 144,-450 118,-520C60,-554 -60,-554 -120,-520Z',o.chest||sk);P('M-124,-524C-60,-460 30,-396 126,-358L114,-304C10,-344 -90,-412 -142,-470Z',sh)}
  if(o.crown||o.neck)P('M-70,-536C-54,-460 54,-460 70,-536','',12,'#ffcf4a');
  arm(1,o.armR==null?-.12:o.armR);
  g.save();g.translate(0,-652);g.rotate(o.tilt||0);
  if(wo)P('M-112,-10C-132,60 -120,120 -84,132C-40,140 40,140 84,132C120,120 132,60 112,-10Z',hr);
  E(-102,6,17,25,sk);E(102,6,17,25,sk);P('M-102,-8C-106,-92 -60,-126 0,-126C60,-126 106,-92 102,-8C100,62 58,'+(wo?108:112)+' 0,'+(wo?108:112)+'C-58,'+(wo?108:112)+' -100,62 -102,-8Z',sk);
  if(o.beard){P('M-100,20C-108,112 -56,'+(o.long?210:160)+' 4,'+(o.long?232:176)+'C62,'+(o.long?206:156)+' 108,112 100,20C82,56 48,46 0,40C-48,46 -82,56 -100,20Z',o.beard)}
  if(wo){P('M-108,2C-118,-100 -60,-148 0,-148C60,-148 118,-100 108,2C96,-54 44,-82 0,-104C-44,-82 -96,-54 -108,2Z',hr);E(0,-172,48,40,hr);for(let i=-2;i<3;i++)E(i*20,-150+Math.abs(i)*5,11,11,'#fff4e0',4);E(0,-52,9,9,'#d7263d',0);E(-104,40,10,14,'#ffcf4a',4);E(104,40,10,14,'#ffcf4a',4);P('M0,-104L0,-78','',5,'#ffcf4a')}
  else{P('M-108,-4C-118,-102 -60,-148 0,-148C60,-148 118,-102 108,-4C96,-58 60,-90 0,-90C-60,-90 -96,-58 -108,-4Z',hr);if(!o.crown){P('M-26,-144C-42,-192 -10,-216 12,-210C38,-202 34,-166 22,-144Z',hr);E(0,-146,24,9,'#f59e0b',5)}P('M0,-80L-7,-52L0,-38L7,-52Z','#e4572e',0)}
  if(o.crown)P('M-112,-70L-126,-168L-70,-128L-36,-206L0,-146L36,-206L70,-128L126,-168L112,-70C70,-96 -70,-96 -112,-70Z','#ffcf4a',8),E(0,-124,14,17,'#d7263d',5);
  g.save();g.translate(0,-6);face({gap:43,my:o.beard?72:58,bc:o.beard&&o.beard!==INK?o.beard:hr,bw:wo?7:11,...o});
  if(wo)for(const s of[-1,1])P(`M${s*66},-10L${s*82},-22`,'',6);if(o.beard)P('M-48,46C-24,28 -10,32 2,40C16,32 32,28 54,46C34,58 16,58 2,50C-14,58 -30,58 -48,46Z',o.beard,5);g.restore();g.restore();g.restore()}
const GARGI={woman:1,robe:'#d7263d',robe2:'#8c1230',shawl:'#ffc233'},YAJNA={robe:'#e8622c',beard:'#3a2a2a',hair:'#3a2a2a',long:1},JANAKA={robe:'#7b2cbf',robe2:'#4a1780',shawl:'#ffcf4a',crown:1,beard:'#241019'};
function hall(t,a='#3d1433',b='#8c2f39'){sky(a,b,'#e08a3c');glow(540,700,700,'rgba(255,190,100,.45)');for(const x of[60,1020,250,830]){const n=x===60||x===1020,w=n?74:48;g.globalAlpha=n?1:.75;P(`M${x-w/2},260L${x+w/2},260L${x+w/2},1240L${x-w/2},1240Z`,n?'#b5523b':'#92403a',7);for(const y of[250,1200])P(`M${x-w*.8},${y}L${x+w*.8},${y}L${x+w*.65},${y+50}L${x-w*.65},${y+50}Z`,'#ffcf4a',6)}g.globalAlpha=1;
  P('M-20,180L1100,180L1100,262L-20,262Z','#6b1f2c',7);for(let i=0;i<9;i++){const x=60+i*120;P(`M${x-60},262C${x-40},330 ${x+40},330 ${x+60},262Z`,i%2?'#ffcf4a':'#d7263d',5)}
  for(const x of[250,830])at(x,560,.42,()=>fire(0,0,1,t+x));ground(1210,'#5a1f2a','#1c0812')}
function cow(o={}){P('M-150,-60C-170,-190 -90,-220 0,-214C90,-222 150,-190 156,-110L150,0L112,0L106,-70L-80,-70L-88,0L-128,0L-132,-60Z',o.c||'#fff4e6');E(-40,-160,44,28,'#c98553',0);E(60,-120,30,20,'#c98553',0);P('M-150,-150C-190,-120 -186,-70 -176,-40','',7);P('M-176,-44L-188,-10L-164,-12Z',INK,4);
  P('M118,-196C120,-250 170,-268 206,-246C236,-226 240,-180 218,-150C196,-132 160,-140 140,-160Z',o.c||'#fff4e6');P('M150,-252C130,-300 146,-326 166,-336C164,-306 172,-282 182,-256Z','#ffcf4a',6);P('M196,-252C200,-296 226,-310 246,-306C232,-288 226,-264 220,-240Z','#ffcf4a',6);if(o.shine)glow(196,-300,90,'rgba(255,220,90,.9)',o.shine);E(186,-206,8,10,INK,0);E(222,-168,20,16,'#e8a598',5);P('M126,-216L96,-232L104,-200Z',o.c||'#fff4e6',6)}
function sagesRow(t,n=4,down=0){for(let i=0;i<n;i++){const x=540+(i-(n-1)/2)*250;at(x,1290,.52,()=>person({sit:1,robe:['#f0a030','#d9702a','#c9503a','#e0b050'][i%4],beard:['#efe9e2','#3a2a2a','#bdb2a6','#efe9e2'][i%4],hair:['#efe9e2','#3a2a2a','#bdb2a6','#efe9e2'][i%4],mouth:down>i/n?'sad':'flat',lookY:down>i/n?1:-.3,tilt:down>i/n?.16*(i%2?1:-1):0,brow:down>i/n?-1:0}))}}
function wave(y,a,t,c,sp=1){g.fillStyle=c;g.beginPath();g.moveTo(-60,H+60);for(let x=-60;x<=W+60;x+=20)g.lineTo(x,y+Math.sin(x*.012+t*2*sp)*a+Math.sin(x*.027-t*1.3)*a*.4);g.lineTo(W+60,H+60);g.fill()}
function earth(r){glow(0,0,r*1.7,'rgba(90,170,255,.4)');E(0,0,r,r,'#2f80d8',8);g.save();g.beginPath();g.arc(0,0,r-4,0,7);g.clip();P('M-120,-160C-40,-190 40,-150 60,-90C70,-40 10,-30 20,20C30,70 -10,130 -50,100C-90,70 -60,20 -110,0C-170,-30 -180,-120 -120,-160Z','#4fb36b',6);P('M100,-20C150,-60 220,-30 210,40C200,100 130,120 110,80C90,50 60,10 100,-20Z','#4fb36b',6);P('M-60,150C0,130 70,150 60,190C20,230 -60,220 -60,150Z','#4fb36b',6);g.restore()}
function arrow(){P('M-200,-7L150,-7L150,7L-200,7Z','#8a4b12',5);P('M140,-34L226,0L140,34L160,0Z','#ffd23f',6);P('M-200,0L-240,-34L-170,-34L-130,0L-170,34L-240,34Z','#d7263d',5)}
// --- added for Kahani_3 / Kahani_4 ---
function partridge(o={}){ // origin = feet, ~150 tall, faces right. o.peck 0..1 (head down), o.flap 0..1, o.c body colour
  const pk=o.peck||0,fl=o.flap||0,c=o.c||'#a8784a';
  P('M-14,-6L-20,0M14,-6L10,0','',5);P('M-18,-30L-14,-4M12,-30L14,-4','',5,'#e0803a');
  P('M-92,-70C-96,-120 -40,-150 20,-140C70,-130 92,-96 84,-60C72,-24 20,-18 -30,-24C-66,-28 -90,-44 -92,-70Z',c);
  for(let i=0;i<7;i++)E(-50+i*16,-86+((i%2)*16),5,4,'#fff3dc',0);
  g.save();g.translate(-10,-92);g.rotate(-.3-fl*1.1);P('M0,0C-40,-6 -80,10 -96,34C-60,40 -24,30 0,14Z','#7a5030',6);g.restore();
  P('M-92,-74L-128,-88L-118,-62Z','#7a5030',5);
  g.save();g.translate(64,-120);g.rotate(pk*1.1);E(0,-24,34,32,'#c4936a',6);P('M28,-30L56,-20L28,-12Z','#e9a320',5);E(10,-32,6,7,INK,0);P('M-22,-6C-6,0 12,0 26,-8','',5,'#7a1e1e');g.restore()}
function sunDisk(t,r=200,a=1){glow(0,0,r*2.6,'rgba(255,170,40,.6)',a);g.save();g.rotate(t*.25);for(let i=0;i<16;i++){g.rotate(Math.PI/8);P(`M${r*.85},-${r*.13}L${r*1.45+(i%2)*r*.25},0L${r*.85},${r*.13}Z`,'#ffcf4a',5)}g.restore();E(0,0,r,r,'#ffb21a',8);glow(0,0,r*.9,'rgba(255,250,210,.9)',a)}
function horse(o={}){ // origin = feet, faces right, ~620 tall, radiant
  const c=o.c||'#fff2c4',m=o.mane||'#ffb21a',k=o.step||0;
  for(const[x,s]of[[-150,1],[-110,-1],[120,1],[160,-1]]){g.save();g.translate(x,-250);g.rotate(s*k*.25);P('M-18,0L-16,200L-30,240L24,240L16,0Z',c,7);P('M-30,226L24,226L24,240L-30,240Z','#b06a00',5);g.restore()}
  g.translate(0,-10);
  P('M-210,-330C-230,-420 -150,-450 -40,-440C60,-450 160,-440 200,-380C220,-330 210,-270 170,-240C80,-220 -100,-220 -180,-240C-210,-260 -214,-300 -210,-330Z',c);
  P('M-208,-380C-280,-360 -300,-280 -290,-200C-270,-250 -250,-300 -206,-330Z',m,6);
  P('M110,-430C140,-520 190,-580 250,-610L330,-560C300,-500 260,-420 210,-300C190,-270 160,-250 130,-250Z',c);
  P('M236,-620C270,-660 330,-650 360,-610L430,-500C444,-470 420,-440 390,-446C360,-450 330,-470 300,-500C270,-530 240,-570 236,-620Z',c);
  P('M262,-626L262,-690L300,-640Z',c,6);P('M300,-640L316,-696L336,-640Z',c,6);E(318,-590,10,12,INK,0);E(320,-594,4,4,'#fff',0);E(410,-474,7,6,INK,0);P('M360,-450C380,-446 400,-446 416,-454','',5);
  P('M244,-616C200,-560 160,-490 110,-420C130,-440 140,-450 150,-452C130,-420 120,-400 116,-380C160,-440 200,-500 236,-540C226,-500 210,-470 196,-440C240,-490 266,-550 280,-596Z',m,6);
  P('M-120,-430C-60,-460 40,-460 100,-430L90,-400C30,-420 -50,-420 -110,-400Z','#d7263d',6);P('M-60,-412L-40,-300M40,-412L30,-300','',6,'#ffcf4a')}
function bull(o={}){g.save();cow({c:o.c||'#e9e2d6'});P('M-60,-200C-40,-262 40,-262 60,-206Z',o.c||'#e9e2d6');P('M-118,-226L106,-226','',0);g.restore()}
function swan(o={}){ // origin = water line, faces right
  const k=o.neck||0;P('M-120,-10C-140,-70 -90,-110 -10,-100C50,-96 90,-60 100,-20C60,0 -60,6 -120,-10Z','#fffaf0');P('M-80,-60C-40,-110 20,-100 40,-70C0,-74 -40,-60 -70,-40Z','#ece4d4',5);
  P(`M60,-60C100,-120 70,${-180-k*20} 90,${-230-k*20}C100,${-250-k*20} 130,${-250-k*20} 136,${-230-k*20}C120,${-200-k*20} 90,-150 84,-60Z`,'#fffaf0');P(`M134,${-236-k*20}L172,${-226-k*20}L134,${-216-k*20}Z`,'#ff8a3d',5);E(116,-236-k*20,5,6,INK,0)}
function diver(o={}){ // madgu: dark water bird on a rock, faces right
  P('M-120,0C-100,-40 100,-40 120,0Z','#5b5b6b');P('M-70,-40C-90,-110 -30,-150 30,-140C70,-130 80,-90 60,-50C20,-34 -40,-30 -70,-40Z','#2b3a46');P('M-70,-80L-120,-70L-76,-56Z','#1e2a33',5);
  P('M40,-120C60,-180 50,-220 80,-250C100,-262 120,-252 118,-232C100,-220 90,-190 76,-120Z','#2b3a46');P('M114,-246L160,-236L114,-226Z','#e9a320',5);E(98,-240,5,6,'#7fffd4',0)}
function hut(){P('M-200,0L-200,-170L200,-170L200,0Z','#c9905a');P('M-250,-150L0,-320L250,-150Z','#d8b25a');for(let i=-4;i<5;i++)P(`M${i*52},-300L${i*60},-160`,'',4,'#a07a2a');P('M-50,0L-50,-110C-50,-140 50,-140 50,-110L50,0Z','#5a2a1a',6)}
function tree(s=1){P('M-24,0L-16,-240L16,-240L24,0Z','#6b3b1f');for(const[x,y,r]of[[0,-330,130],[-110,-260,100],[110,-260,100],[-60,-400,90],[70,-410,90]])E(x,y,r,r*.85,'#3f8f4a',6)}
function forest(t){sky('#ffcf8a','#f29b5a','#8fbf6a');for(let i=0;i<5;i++)at(80+i*240,1240,.9+.2*rnd(i+3),()=>tree());ground(1200,'#6aa84f','#2f5f2a')}
const GURU={robe:'#f0a030',robe2:'#b06a10',shawl:'#fff1c8',beard:'#efe9e2',hair:'#efe9e2',long:1},SHISHYA={robe:'#e8622c',robe2:'#a63a12',shawl:'#ffd27a',beard:'#3a2a2a',hair:'#241019'};
// --- added for Kahani_5 ---
function bowl(o={}){ // clay bowl of water. origin = bottom centre, ~300 wide, ~140 tall. o.salt 0..1 lump size, o.t time for ripples
  const t=o.t||0;P('M-150,-112C-150,-24 -84,0 0,0C84,0 150,-24 150,-112Z','#b5523b');P('M-120,-60C-60,-40 60,-40 120,-60','',5,'#7a2e1f');
  E(0,-112,152,30,'#7a2e1f');E(0,-110,134,22,'#6fc3e8',4);
  for(let i=0;i<2;i++){g.globalAlpha*=.5;E(0,-110,40+((t*40+i*50)%110),8+((t*8+i*10)%18),null,3);g.globalAlpha/=.5}
  if(o.salt>0){const s=o.salt;g.save();g.translate(-10,-116);g.scale(s,s);P('M-30,4L-22,-16L6,-22L30,-8L26,8L-6,14Z','#ffffff',5);P('M-22,-16L-2,-4L26,8M-2,-4L6,-22','',3,'#bcd6e6');g.restore()}
  if(o.spark)for(let i=0;i<8;i++){g.globalAlpha=o.spark*(.4+.6*Math.abs(Math.sin(t*3+i)));E(-110+rnd(i+4)*220,-110+(rnd(i+9)-.5)*24,4,4,'#fff',0)}g.globalAlpha=1}
function pothi(){ // bundle of palm-leaf manuscripts, origin centre, ~240 wide
  for(let i=0;i<4;i++)P(`M-120,${-40+i*20}L120,${-40+i*20}L120,${-24+i*20}L-120,${-24+i*20}Z`,i%2?'#e9c46a':'#f4d58d',4);
  P('M-130,-48L-110,-48L-110,44L-130,44Z','#8a4b12',5);P('M110,-48L130,-48L130,44L110,44Z','#8a4b12',5);P('M-40,-50L-40,46M40,-50L40,46','',6,'#d7263d')}
function potSection(t,o={}){ // cut-away water pot. origin = centre, ~640 wide, ~760 tall. o.lv: 0 top,1 middle,2 bottom highlighted band; o.k band alpha; o.spark 0..1; o.lump 0..1
  const body='M-150,-380L150,-380C150,-330 170,-300 250,-250C330,-190 330,250 220,340C140,390 -140,390 -220,340C-330,250 -330,-190 -250,-250C-170,-300 -150,-330 -150,-380Z';
  P(body,'#b5523b',10);g.save();const cp=new Path2D('M-130,-300L130,-300C150,-280 200,-250 250,-210C310,-150 300,240 200,320C130,360 -130,360 -200,320C-300,240 -310,-150 -250,-210C-200,-250 -150,-280 -130,-300Z');g.clip(cp);
  g.fillStyle=lin(-300,360,'#8fd8f5','#3d9bd0','#1c5f99');g.fillRect(-400,-300,800,700);
  g.fillStyle='rgba(255,255,255,.25)';g.beginPath();for(let x=-320;x<=320;x+=16)g.lineTo(x,-262+Math.sin(x*.03+t*3)*6);g.lineTo(320,-320);g.lineTo(-320,-320);g.fill();
  if(o.lv!=null){const y=[-200,20,240][o.lv];g.globalAlpha=(o.k==null?1:o.k)*.55;g.fillStyle='#fff6c8';g.fillRect(-340,y-70,680,140);g.globalAlpha=1;glow(0,y,260,'rgba(255,240,170,.7)',o.k==null?1:o.k)}
  const sp=o.spark||0;for(let i=0;i<70;i++){const x=(rnd(i)-.5)*480,y=-240+rnd(i+50)*560+Math.sin(t*1.5+i)*10;g.globalAlpha=sp*(.35+.65*Math.abs(Math.sin(t*2.5+i*1.7)));P(`M${x},${y-9}L${x+4},${y}L${x},${y+9}L${x-4},${y}Z`,'#ffffff',0)}g.globalAlpha=1;
  if(o.lump>0){const s=o.lump;g.save();g.translate(0,250);g.scale(s*2,s*2);P('M-30,4L-22,-16L6,-22L30,-8L26,8L-6,14Z','#ffffff',4);g.restore()}
  g.restore();P(body,'',10);P('M-160,-380L160,-380','',16,'#7a2e1f')}
function drop(t){ // big water drop, origin centre, ~500 tall
  const d='M0,-260C60,-150 190,-20 190,80C190,190 100,250 0,250C-100,250 -190,190 -190,80C-190,-20 -60,-150 0,-260Z';
  glow(0,40,380,'rgba(140,210,255,.55)');g.fillStyle=lin(-260,250,'#bfeaff','#4fb0e6','#1f6fb0');g.fill(new Path2D(d));P(d,'',9);
  P('M-110,40C-110,-10 -80,-60 -50,-100','',14,'rgba(255,255,255,.7)');
  for(let i=0;i<22;i++){const a=rnd(i)*6.28,r=rnd(i+20)*140,x=Math.cos(a)*r,y=70+Math.sin(a)*r*.9;g.globalAlpha=.4+.6*Math.abs(Math.sin(t*3+i));P(`M${x},${y-10}L${x+4},${y}L${x},${y+10}L${x-4},${y}Z`,'#fff',0)}g.globalAlpha=1}
// --- added for NewYear_2027 ---
function fireworks(t,n=5,y0=180,y1=760){for(let i=0;i<n;i++){const per=2.0+rnd(i+1)*.9,ph=(t+rnd(i+3)*per)%per,x=110+rnd(i+11)*860,y=y0+rnd(i+17)*(y1-y0),c=['#ffd23f','#ff6b6b','#7fdcff','#c39bff','#9effa0','#ffa94d'][i%6];
  if(ph<.35){const yy=mix(H*.75,y,es(ph/.35));g.globalAlpha=.85;E(x,yy,5,14,c,0);g.globalAlpha=1}
  else{const k=(ph-.35)/(per-.35),r=40+260*es(Math.min(1,k*2.2));g.save();g.globalAlpha=Math.max(0,1-k*1.05);glow(x,y,r,'rgba(255,230,170,.3)');
   for(let j=0;j<20;j++){const a=j/20*6.283+i,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r+k*k*70,s=7*(1-k)+2.5;E(px,py,s,s,c,0);E(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6+k*k*50,s*.6,s*.6,'#fff',0)}g.restore()}}}
function diya(t,p=0){glow(0,-70,150,'rgba(255,170,60,.65)',.85+.15*Math.sin(t*8+p));P('M-80,-24C-70,24 70,24 80,-24C40,-34 -40,-34 -80,-24Z','#c8642c',6);P('M-60,-6C-20,6 20,6 60,-6','',4,'#8a3a14');
  const f=Math.sin(t*9+p)*5;P(`M-15,-28C-20,-56 ${f},-78 ${f},-104C${9+f},-78 20,-56 15,-28Z`,'#ffcf4a',4);P(`M-6,-32C-8,-50 ${f*.6},-62 ${f*.6},-74C${4+f*.6},-60 8,-48 6,-32Z`,'#fff4c0',0)}
function lightRays(t,cx,cy,k,n=8){for(let i=0;i<n;i++){const a=i/n*6.283+.2,d=mix(820,90,es(k)),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*1.1,c=['#ffd23f','#7fdcff','#ff9fd0','#9effa0'][i%4];
  g.save();g.globalAlpha=k<1?1:.0;for(let s=0;s<6;s++){const q=s*28,xx=x+Math.cos(a)*q,yy=y+Math.sin(a)*q*1.1;g.globalAlpha=(1-s/6)*(k<1?1:0);E(xx,yy,16-s*2,16-s*2,c,0)}g.restore();if(k<1)glow(x,y,90,'rgba(255,240,190,.55)')}
  if(k>.85)glow(cx,cy,520*cl((k-.85)/.4+.3),'rgba(255,235,170,.7)')}
function soundArcs(t,x,y,s=1){for(let i=0;i<3;i++){const k=((t*1.4+i/3)%1);g.globalAlpha=1-k;P(`M${x+s*(30+k*120)},${y-60-k*60}C${x+s*(60+k*150)},${y-20} ${x+s*(60+k*150)},${y+20} ${x+s*(30+k*120)},${y+60+k*60}`,'',10,'#ffd23f')}g.globalAlpha=1}
const RISHI={robe:'#f0a030',robe2:'#b06a10',shawl:'#fff1c8',beard:'#efe9e2',hair:'#efe9e2',long:1};
// --- added for Kahani_6 (Kena Upanishad: Agni, Vayu, Indra, the Yaksha, Uma) ---
const AGNI={robe:'#d7263d',robe2:'#8c1230',shawl:'#ff9f1c',crown:1,hair:'#5a1a10'},VAYU={robe:'#5fa8d3',robe2:'#2a6f97',shawl:'#f1f7ff',crown:1,hair:'#1d2a44'},
 INDRA={robe:'#2a5db0',robe2:'#163a78',shawl:'#ffcf4a',crown:1,hair:'#241019'},UMA={woman:1,robe:'#c2185b',robe2:'#7a0f3a',shawl:'#ffcf4a',hair:'#1a0c14'};
function flames(t,s=1,a=1){ // a ring of flames rising behind a figure; origin = base centre
  g.save();g.globalAlpha*=a;glow(0,-260*s,420*s,'rgba(255,120,30,.55)');
  for(let i=0;i<7;i++){const x=(i-3)*70*s,h=(240+80*Math.sin(t*7+i*1.7))*s*(1-Math.abs(i-3)*.12),q=Math.sin(t*9+i)*18*s;
   for(const[c,k]of[['#f0471c',1],['#ff9f1c',.68],['#ffe27a',.38]])P(`M${x-46*s*k},0C${x-60*s*k},${-h*k*.45} ${x+q},${-h*k*.6} ${x+q},${-h*k}C${x+q+20*s*k},${-h*k*.6} ${x+60*s*k},${-h*k*.45} ${x+46*s*k},0Z`,c,k===1?5:0)}
  g.restore()}
function tinka(o={}){ // a single blade of grass, origin = base, ~260 tall; o.bend radians, o.glow 0..1
  const b=o.bend||0;g.save();if(o.glow)glow(0,-130,200,'rgba(255,250,200,.8)',o.glow);g.rotate(b);
  P('M-10,0C-14,-80 -10,-170 14,-262C22,-180 18,-90 12,0Z','#5fbf3a',6);P('M2,-10C4,-90 8,-170 13,-240','',4,'#2f7a1e');g.restore()}
function yakshaForm(t,a=1){ // the Yaksha: a radiant, unknowable form of light (no face is drawn). origin = feet, ~900 tall
  if(a<=0)return;g.save();g.globalAlpha*=a;glow(0,-450,760,'rgba(255,236,170,.55)');glow(0,-480,360,'rgba(255,255,240,.9)');
  g.save();g.translate(0,-560);g.rotate(t*.15);for(let i=0;i<24;i++){g.rotate(Math.PI/12);P(`M0,-250L${i%2?14:22},-${i%2?340:420}L0,-${i%2?360:450}L-${i%2?14:22},-${i%2?340:420}Z`,'rgba(255,230,140,.85)',0)}g.restore();
  g.lineWidth=8;g.strokeStyle='rgba(255,214,90,.9)';g.beginPath();g.arc(0,-560,250,0,7);g.stroke();
  g.globalAlpha=a*.85;P('M-150,0C-170,-200 -120,-420 -70,-520C-110,-560 -90,-700 0,-710C90,-700 110,-560 70,-520C120,-420 170,-200 150,0Z','rgba(255,252,236,.95)',0);
  g.globalAlpha=a;glow(0,-620,180,'rgba(255,255,255,.9)');for(let i=0;i<26;i++){const y=-((t*60*(1+rnd(i))+rnd(i+4)*900)%900),x=(rnd(i+8)-.5)*520;g.globalAlpha=a*.7*Math.sin(-y/900*3.14);g.fillStyle='#fff6c8';g.beginPath();g.arc(x,y,3+4*rnd(i+2),0,7);g.fill()}g.restore()}
function windLines(t,k=1,y0=500,y1=1300){g.save();g.lineCap='round';for(let i=0;i<14;i++){const y=y0+rnd(i+3)*(y1-y0),x=((t*900*(0.7+rnd(i)*.6)+rnd(i+9)*1600)%1700)-300,L=180+rnd(i+1)*260;
  g.globalAlpha=.75*k;g.lineWidth=8+rnd(i+5)*8;g.strokeStyle='#ffffff';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+L*.3,y-26,x+L*.6,y+26,x+L,y);if(i%3===0){g.arc(x+L,y-34,34,Math.PI/2,Math.PI*1.9,true)}g.stroke()}g.restore()}
function peaks(c1='#e9f2ff',c2='#8fa8c8'){P('M-100,1250L120,700L300,960L520,560L760,940L930,720L1180,1250Z',c2,7);for(const[x,y]of[[120,700],[520,560],[930,720]])P(`M${x-70},${y+110}L${x},${y}L${x+70},${y+110}L${x+30},${y+90}L${x},${y+120}L${x-30},${y+90}Z`,c1,5)}
function tiara(){P('M-80,-150L-60,-200L-30,-170L0,-222L30,-170L60,-200L80,-150C40,-166 -40,-166 -80,-150Z','#ffcf4a',6);E(0,-182,10,12,'#2ec4b6',4)}
// --- added for Kahani_7 (Mahabharata, Vana Parva: the Yaksha at the lake) ---
const YUDH={robe:'#f0a030',robe2:'#b06a10',shawl:'#fff1c8',beard:'#241019',hair:'#241019'},BHIMA={robe:'#2e7d32',robe2:'#1b5e20',shawl:'#ffcf4a',hair:'#241019',beard:'#241019'},
 ARJUNA={robe:'#1565c0',robe2:'#0d3c7a',shawl:'#ffd27a',hair:'#241019'},NAKULA={robe:'#8e24aa',robe2:'#5a1470',shawl:'#ffcf4a',hair:'#241019'},
 SAHADEVA={robe:'#00897b',robe2:'#005a50',shawl:'#fff1c8',hair:'#241019'},KUNTI={woman:1,robe:'#efe6d2',robe2:'#b8a88a',shawl:'#ffcf4a',hair:'#3a2a2a'},
 MADRI={woman:1,robe:'#d84315',robe2:'#8a2a0c',shawl:'#ffcf4a',hair:'#1a0c14'},DHARMA={robe:'#fbf6ea',robe2:'#c8b070',shawl:'#ffcf4a',crown:1,hair:'#241019',beard:'#241019'};
function lotus(s=1){g.save();g.scale(s,s);E(0,8,70,20,'#3f8f4a',5);for(const a of[-.9,-.45,0,.45,.9])at(0,0,1,()=>P('M0,0C-22,-30 -14,-66 0,-80C14,-66 22,-30 0,0Z','#ff8fb8',5),a);g.restore()}
function lake(y,t,w=620,h=130){E(540,y,w,h,'#2a5f96',8);E(540,y-8,w*.9,h*.74,'#3f86c4',0);
  g.save();g.lineWidth=5;g.strokeStyle='rgba(220,240,255,.6)';for(let i=0;i<5;i++){const k=(t*.35+i/5)%1;g.globalAlpha=.7*(1-k);g.beginPath();g.ellipse(540+(rnd(i)-.5)*w*.8,y+(rnd(i+3)-.5)*h*.6,30+k*120,8+k*28,0,0,7);g.stroke()}g.restore();
  for(const[x,yy,s]of[[-.6,-.2,.8],[.55,.15,.7],[.2,-.35,.55]])at(540+x*w,y+yy*h,1,()=>lotus(s))}
function crane(o={}){ // a white crane, origin = feet, ~520 tall, faces right; o.talk opens the beak
  g.save();P('M-24,0L-8,-210M22,0L8,-210','',9);P('M-44,0L0,0M-4,0L40,0','',7);
  P('M-150,-300C-120,-250 -60,-200 20,-205C100,-210 120,-270 90,-310C40,-350 -60,-330 -150,-300Z','#f4f4ee');
  P('M-160,-300C-110,-300 -30,-290 40,-260C-10,-240 -90,-250 -160,-300Z','#c9ccd2',6);P('M-150,-300L-200,-270L-150,-282Z','#2a2a30',5);
  g.lineCap='round';g.lineWidth=46;g.strokeStyle=INK;g.beginPath();g.moveTo(70,-300);g.bezierCurveTo(140,-360,40,-420,100,-480);g.stroke();g.lineWidth=32;g.strokeStyle='#f4f4ee';g.stroke();
  E(110,-490,38,30,'#f4f4ee',7);E(100,-516,16,9,'#d7263d',0);E(124,-494,6,6,INK,0);const k=(o.talk||0)*.18;
  P(`M140,-498L250,${-486-30*k}L142,-484Z`,'#f0a030',5);if(k)P('M142,-482L236,-470L140,-470Z','#e08a20',5);g.restore()}
function lying(o,x,y,s,k=1){at(x,y-150*s*k,s,()=>person({...o,blink:1,mouth:'flat',brow:0}),-Math.PI/2*k)}
