// Shared cast, props and helpers for story reels. All drawn on a 1080x1920 canvas; every function is a pure function of time.
const W=1080,H=1920,INK='#1b0b1f';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,es=k=>{k=cl(k);return k*k*(3-2*k)},eo=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function P(d,fill,lw=7,stroke=INK){const p=typeof d==='string'?new Path2D(d):d;if(fill){g.fillStyle=fill;g.fill(p)}if(lw){g.lineWidth=lw;g.strokeStyle=stroke;g.lineJoin=g.lineCap='round';g.stroke(p)}}
function E(x,y,rx,ry,fill,lw=7,rot=0){const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,7);P(p,fill,lw)}
function at(x,y,s,f,rot=0,sx=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(s*sx,s);f();g.restore()}
function lin(y0,y1,...c){const G=g.createLinearGradient(0,y0,0,y1);c.forEach((q,i)=>G.addColorStop(i/(c.length-1),q));return G}
function glow(x,y,r,c,a=1){g.save();g.globalAlpha*=a;g.globalCompositeOperation='lighter';const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,c);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function sky(...c){g.fillStyle=lin(0,H,...c);g.fillRect(-200,-200,W+400,H+400)}
function stars(t,n=70,yMax=1000){for(let i=0;i<n;i++){g.globalAlpha=.35+.6*Math.abs(Math.sin(t*1.3+i));g.fillStyle='#fff3d6';g.beginPath();g.arc(rnd(i)*W,rnd(i+99)*yMax,1.5+rnd(i+7)*3,0,7);g.fill()}g.globalAlpha=1}
function motes(t,n,c,y0=300,y1=1700){for(let i=0;i<n;i++){const y=y1-((t*(40+60*rnd(i))+rnd(i+5)*(y1-y0))%(y1-y0));g.globalAlpha=.5*Math.sin((y-y0)/(y1-y0)*3.14);g.fillStyle=c;g.beginPath();g.arc(rnd(i+31)*W+Math.sin(t+i)*30,y,2+4*rnd(i+3),0,7);g.fill()}g.globalAlpha=1}
function face(o){ // eyes + brows + mouth around 0,0 ; o.look -1..1, o.brow angry(+)/worried(-), o.mouth
  const lx=(o.look||0)*9,ly=(o.lookY||0)*8,w=o.eye||1,bl=o.blink?.12:1,d=o.gap||46;
  for(const s of[-1,1]){E(s*d,0,25*w,30*w*bl,'#fff',5);if(!o.blink){E(s*d+lx,ly+2,13*w,16*w,INK,0);E(s*d+lx+5,ly-5,4.5*w,5*w,'#fff',0)}
    const b=(o.brow||0)*14;g.lineWidth=o.bw||9;g.strokeStyle=o.bc||INK;g.lineCap='round';g.beginPath();g.moveTo(s*(d-26),-46*w+b);g.quadraticCurveTo(s*d,-58*w,s*(d+28),-46*w-b*.6);g.stroke()}
  g.lineWidth=7;g.strokeStyle=INK;g.beginPath();const m=o.mouth||'flat',my=o.my||58;
  if(m==='open'){E(0,my,17,8+15*(o.talk==null?1:o.talk),'#7a1420',6)}else if(m==='smile'){g.moveTo(-22,my-4);g.quadraticCurveTo(0,my+18,22,my-4);g.stroke()}else if(m==='sad'){g.moveTo(-20,my+6);g.quadraticCurveTo(0,my-10,20,my+6);g.stroke()}else{g.moveTo(-16,my);g.lineTo(16,my);g.stroke()}}
function boyHead(o={}){ // origin = centre of face
  E(-98,8,18,24,'#c98553');E(98,8,18,24,'#c98553');
  P('M-100,0C-104,-78 -60,-120 0,-120C60,-120 104,-78 100,0C98,66 52,108 0,108C-52,108 -98,66 -100,0Z','#d99762');
  P('M-104,-6C-112,-96 -58,-142 0,-142C58,-142 112,-96 104,-6C92,-44 70,-66 44,-72C20,-58 -30,-56 -58,-74C-80,-60 -94,-40 -104,-6Z','#241019');
  P('M-6,-140C-34,-176 -14,-208 8,-206C34,-204 34,-166 10,-140Z','#241019');E(2,-143,20,9,'#f59e0b',5);
  P('M0,-58L-6,-34L0,-22L6,-34Z','#e4572e',0);
  g.globalAlpha*=.35;E(-66,42,18,11,'#e0564b',0);E(66,42,18,11,'#e0564b',0);g.globalAlpha/=.35;
  g.save();g.translate(0,6);face({gap:44,...o});g.restore()}
function boyStand(o={}){const w=Math.sin((o.walk||0))*1; // origin = feet, height ~ 560
  for(const s of[-1,1]){g.save();g.translate(s*28,-120);g.rotate(s*w*.28);P('M-17,0L-15,104L-26,120L22,120L17,0Z','#d99762',6);g.restore()}
  P('M-66,-270C-76,-190 -84,-130 -74,-88C-30,-70 30,-70 74,-88C84,-130 76,-190 66,-270Z','#ffc233');P('M-6,-262C-14,-190 -10,-120 4,-82','',5,'#c77d0a');P('M-60,-126C-20,-110 24,-110 72,-124','',5,'#d94f2a');
  g.save();g.translate(-62,-352);g.rotate(o.armL||.14);P('M-15,0C-24,50 -22,88 -14,122C-4,132 10,130 14,118C16,80 18,40 16,2Z','#d99762',6);g.restore();
  P('M-64,-364C-70,-320 -70,-280 -66,-258C-24,-244 24,-244 66,-258C70,-280 70,-320 64,-364C30,-384 -30,-384 -64,-364Z','#d99762');
  P('M-58,-366C-20,-330 30,-296 64,-262','',6,'#fff6de');
  g.save();g.translate(62,-352);g.rotate(o.armR||-.14);P('M15,0C24,50 22,88 14,122C4,132 -10,130 -14,118C-16,80 -18,40 -16,2Z','#d99762',6);g.restore();
  g.save();g.translate(0,-470);g.rotate(o.tilt||0);boyHead(o);g.restore()}
function boySit(o={}){ // origin = ground under him
  P('M-150,-4C-164,-60 -96,-104 0,-104C96,-104 164,-60 150,-4C90,16 -90,16 -150,-4Z','#ffc233');P('M-120,-20C-50,-60 40,-60 122,-22','',5,'#c77d0a');
  P('M-64,-230C-78,-170 -74,-110 -66,-84C-24,-70 24,-70 66,-84C74,-110 78,-170 64,-230C30,-250 -30,-250 -64,-230Z','#d99762');P('M-58,-232C-20,-190 30,-140 62,-90','',6,'#fff6de');
  P('M-62,-222C-108,-170 -108,-110 -66,-60C-52,-54 -44,-62 -50,-76C-74,-112 -66,-150 -44,-188Z','#d99762',6);P('M62,-222C108,-170 108,-110 66,-60C52,-54 44,-62 50,-76C74,-112 66,-150 44,-188Z','#d99762',6);
  g.save();g.translate(0,-336+(o.bob||0));g.rotate(o.tilt||0);boyHead(o);g.restore()}
function father(o={}){ // origin = feet, ~760 tall, faces right
  P('M-120,-420C-150,-260 -160,-90 -140,0L140,0C160,-90 150,-260 116,-420Z','#e8622c');P('M-20,-410C-40,-260 -34,-110 -10,-6','',6,'#a63a12');P('M60,-400C76,-260 74,-120 60,-6','',6,'#a63a12');
  P('M-124,-520C-150,-440 -140,-390 -126,-360C-40,-330 40,-330 124,-360C140,-400 146,-450 120,-520C60,-556 -60,-556 -124,-520Z','#c98553');
  P('M-126,-524C-60,-460 30,-390 130,-352L118,-300C10,-340 -90,-410 -146,-470Z','#ffb347');
  g.save();g.translate(-112,-500);g.rotate(.18);P('M-24,0C-40,70 -36,140 -22,190C-8,204 16,200 20,184C22,120 26,60 24,4Z','#c98553');g.restore();
  g.save();g.translate(108,-488);g.rotate(-1.18+(o.point||0));P('M24,-6C40,60 36,140 22,196C10,208 -14,204 -20,190C-24,120 -26,60 -24,2Z','#c98553');P('M12,196C16,222 14,252 6,266C-4,268 -8,256 -8,244L-10,200Z','#c98553',6);P('M-24,140L34,146L34,168L-24,162Z','#8a4b12',5);g.restore();
  g.save();g.translate(8,-660);g.rotate(o.tilt||0);
  E(-104,4,18,26,'#c98553');P('M-104,-10C-108,-96 -60,-128 0,-128C60,-128 108,-96 104,-10C102,60 60,110 0,110C-60,110 -102,60 -104,-10Z','#c98553');
  P('M-110,-2C-122,-104 -60,-150 0,-150C62,-150 122,-104 110,-2C98,-60 60,-92 0,-92C-60,-92 -98,-60 -110,-2Z','#efe9e2');P('M-26,-146C-44,-196 -10,-222 12,-216C40,-208 36,-168 22,-146Z','#efe9e2');
  P('M-102,20C-112,120 -60,210 6,236C66,206 112,120 102,20C84,56 50,46 0,40C-50,46 -84,56 -102,20Z','#efe9e2');P('M-40,96C-34,140 -20,176 0,200M44,96C36,140 26,170 10,196','',5,'#b9afa6');
  P('M-14,-84L-10,-54M0,-88L0,-54M14,-84L10,-54','',6,'#e4572e');
  g.save();g.translate(4,-14);face({gap:44,brow:1.2,bc:'#efe9e2',bw:13,mouth:'open',my:76,look:.9,...o});g.restore();
  P('M-52,48C-26,28 -10,34 2,42C16,34 34,28 58,48C36,62 18,60 2,52C-14,60 -32,62 -52,48Z','#efe9e2',5);g.restore()}
function yamaHead(o={}){ // origin face centre, ~ radius 130
  P('M-128,0C-134,-96 -78,-140 0,-140C78,-140 134,-96 128,0C124,84 70,138 0,138C-70,138 -124,84 -128,0Z','#3f6d8e');E(-132,14,22,32,'#3f6d8e');E(132,14,22,32,'#3f6d8e');E(-134,58,14,18,'#ffcf4a',5);E(134,58,14,18,'#ffcf4a',5);
  P('M-140,-58L-164,-176L-96,-128L-58,-226L0,-150L58,-226L96,-128L164,-176L140,-58C90,-92 -90,-92 -140,-58Z','#ffcf4a',8);
  E(0,-140,22,26,'#d7263d',6);E(-88,-104,12,14,'#2ec4b6',5);E(88,-104,12,14,'#2ec4b6',5);P('M-140,-58C-90,-92 90,-92 140,-58L136,-34C88,-66 -88,-66 -136,-34Z','#f08a24',6);
  P('M0,-56L-8,-30L0,-16L8,-30Z','#ffcf4a',0);
  g.save();g.translate(0,4);face({gap:54,eye:1.08,brow:.7,bw:15,my:88,...o});g.restore();
  P('M-4,50C-40,38 -78,46 -104,84C-112,60 -120,50 -132,44C-116,96 -64,92 -4,68Z',INK,4);P('M4,50C40,38 78,46 104,84C112,60 120,50 132,44C116,96 64,92 4,68Z',INK,4)}
function yama(o={}){ // origin feet, ~1000 tall
  P('M-300,-640C-370,-380 -380,-140 -340,0L340,0C380,-140 370,-380 300,-640Z','#7d1128');
  P('M-150,-560C-190,-340 -200,-140 -180,0L180,0C200,-140 190,-340 150,-560Z','#b3202f');P('M-60,-420C-76,-260 -70,-100 -56,-6M60,-420C76,-260 70,-100 56,-6','',7,'#7d1128');
  P('M-206,-700C-250,-600 -224,-480 -176,-420C-80,-386 80,-386 176,-420C224,-480 250,-600 206,-700C110,-752 -110,-752 -206,-700Z','#3f6d8e');
  P('M-176,-430C-80,-392 80,-392 176,-430L180,-376C80,-338 -80,-338 -180,-376Z','#ffcf4a');E(0,-384,30,30,'#d7263d',6);
  P('M-120,-716C-96,-610 96,-610 120,-716L96,-724C70,-650 -70,-650 -96,-724Z','#ffcf4a',6);E(0,-634,20,24,'#2ec4b6',6);
  // mace arm (his right, screen left)
  g.save();g.translate(-216,-660);g.rotate(.22);P('M-34,0C-56,90 -50,180 -30,240C-10,256 22,250 28,230C34,150 40,70 34,4Z','#3f6d8e');P('M-44,86L42,92L40,124L-46,118Z','#ffcf4a',6);g.restore();
  g.save();g.translate(-272,-440);g.rotate(-.06);P('M-12,-330L12,-330L14,420L-14,420Z','#8a4b12');P('M-62,-430C-62,-500 62,-500 62,-430C62,-360 40,-330 0,-326C-40,-330 -62,-360 -62,-430Z','#ffcf4a');P('M-60,-440L60,-440M-54,-392L54,-392M0,-484L0,-330','',5,'#b06a00');E(-2,0,40,30,'#3f6d8e',6);g.restore();
  g.save();g.translate(212,-660);g.rotate(o.arm==null?-.24:o.arm);P('M34,0C56,90 50,180 30,240C10,256 -22,250 -28,230C-34,150 -40,70 -34,4Z','#3f6d8e');P('M44,86L-42,92L-40,124L46,118Z','#ffcf4a',6);P('M-26,232C-40,280 -20,316 4,318C32,316 44,280 28,232Z','#3f6d8e',6);g.restore();
  g.save();g.translate(0,-850);g.rotate(o.tilt||0);yamaHead(o);g.restore()}
function fire(x,y,s,t){at(x,y,s,()=>{glow(0,-60,260,'rgba(255,140,30,.55)',.8+.2*Math.sin(t*9));for(const[c,k,p]of[['#f0471c',1,0],['#ff9f1c',.7,1],['#ffe27a',.38,2]]){const q=Math.sin(t*8+p)*14*k,h=170*k*(1+.08*Math.sin(t*11+p));P(`M${-70*k},0C${-90*k},${-h*.4} ${-30*k+q},${-h*.55} ${q},${-h}C${36*k+q},${-h*.6} ${90*k},${-h*.4} ${70*k},0Z`,c,k===1?6:0)}P('M-104,0L104,0L84,56L-84,56Z','#a4472a');P('M-94,26L94,26','',5,'#6d2a16')})}
function gate(t,open=.35){ // origin centre ground; ~ 700 wide, 1050 tall
  P('M-390,0L-390,-900L-300,-900L-300,-960L-200,-960L-200,-1030L200,-1030L200,-960L300,-960L300,-900L390,-900L390,0Z','#3a1f3d',9);
  g.fillStyle='rgba(255,255,255,.05)';for(let j=0;j<9;j++)for(let i=0;i<8;i++){if((i+j)%3)continue;g.fillRect(-380+i*96+(j%2)*30,-880+j*98,80,82)}
  P('M-230,0L-230,-560C-230,-740 -90,-820 0,-850C90,-820 230,-740 230,-560L230,0Z','#ff5a1f',9);const G=g.createRadialGradient(0,-300,20,0,-300,560);G.addColorStop(0,'#ffd27a');G.addColorStop(.5,'#e23a1c');G.addColorStop(1,'#4a0d1c');g.fillStyle=G;g.fill(new Path2D('M-226,0L-226,-560C-226,-736 -90,-816 0,-846C90,-816 226,-736 226,-560L226,0Z'));
  for(const s of[-1,1]){g.save();g.scale(s,1);const w=226*(1-open);P(`M226,0L226,-560C226,-690 ${226-w*.5},-770 ${226-w},-${790-(1-open)*0}L${226-w},0Z`,'#5b2331',8);P(`M${226-w*.5},-690L${226-w*.5},-10`,'',6,'#2c0f1a');for(let i=0;i<6;i++)E(226-w*.75,-90-i*100,9,9,'#e0a030',4);g.restore()}
  P('M-60,-900C-80,-950 -50,-990 0,-990C50,-990 80,-950 60,-900C50,-870 30,-860 0,-858C-30,-860 -50,-870 -60,-900Z','#e9dcc3');E(-24,-928,15,19,INK,0);E(24,-928,15,19,INK,0);P('M-24,-880L24,-880M-10,-890L-10,-868M10,-890L10,-868','',5);
  P('M-76,-930C-130,-940 -160,-990 -150,-1040C-120,-1000 -90,-990 -56,-972Z','#e9dcc3',6);P('M76,-930C130,-940 160,-990 150,-1040C120,-1000 90,-990 56,-972Z','#e9dcc3',6);
  for(const s of[-1,1]){at(s*310,-300,.62,()=>fire(0,0,1,t+s))}}
function elephant(){P('M-150,0L-150,-170C-160,-280 -60,-320 40,-310C90,-330 160,-310 180,-250C200,-190 190,-150 196,-90C198,-60 220,-56 232,-72L250,-56C232,-18 168,-16 160,-70C156,-110 150,-140 130,-150L120,0L56,0L52,-90L-70,-90L-76,0Z','#9fb0c6');P('M66,-290C10,-280 6,-190 50,-160C96,-160 120,-210 110,-262Z','#b9c8da');E(146,-244,8,10,INK,0);P('M158,-160C180,-140 206,-140 222,-152C206,-124 176,-124 154,-138Z','#fff',5);P('M-120,-280C-60,-330 10,-326 50,-300L36,-190C-20,-176 -80,-176 -124,-196Z','#d7263d');P('M-124,-196C-80,-176 -20,-176 36,-190','',9,'#ffcf4a')}
function gold(){P('M-170,0C-150,-70 -90,-120 0,-150C90,-120 150,-70 170,0Z','#e9a320');for(let i=0;i<15;i++){const r=Math.floor(i/5),x=-120+(i%5)*60+(r*14),y=-14-r*42;if(Math.abs(x)<150-r*42)E(x,y,30,17,i%2?'#ffd84d':'#ffc125',5)}P('M-40,-140L-52,-190L-20,-170L0,-206L20,-170L52,-190L40,-140Z','#ffd84d')}
function palace(){P('M-180,0L-180,-150L180,-150L180,0Z','#f7dcb4');P('M-60,-150L-60,-210L60,-210L60,-150Z','#f7dcb4');for(const[x,y,s]of[[0,-210,1.1],[-140,-150,.7],[140,-150,.7]])at(x,y,s,()=>{P('M-64,0C-84,-50 -40,-84 0,-120C40,-84 84,-50 64,0Z','#e8622c');P('M0,-120L0,-160L34,-146L0,-134','#ffcf4a',5)});for(const x of[-110,0,110])P(`M${x-26},0L${x-26},-70C${x-26},-104 ${x+26},-104 ${x+26},-70L${x+26},0Z`,'#8c2f39',6)}
function ground(y,c1,c2){g.fillStyle=lin(y,H+100,c1,c2);g.beginPath();g.moveTo(-100,y+16);g.quadraticCurveTo(W/2,y-34,W+100,y+16);g.lineTo(W+100,H+200);g.lineTo(-100,H+200);g.fill()}
function T(s,x,y,size,fill='#fff',o={}){g.save();g.translate(x,y);g.scale(o.s||1,o.s||1);g.font=`800 ${size}px B2`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=o.lw||size*.24;g.strokeStyle=o.stroke||'#14060f';g.strokeText(s,0,0);g.fillStyle=fill;g.fillText(s,0,0);g.restore()}
function wrap(s,size,max){g.font=`800 ${size}px B2`;const w=s.split(' ');let L=[''];for(const q of w){const n=(L[L.length-1]+' '+q).trim();if(g.measureText(n).width>max&&L[L.length-1])L.push(q);else L[L.length-1]=n}
  if(L.length===2){let b=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),m=Math.max(g.measureText(a).width,g.measureText(c).width);if(m<=max&&(!b||m<b[0]))b=[m,a,c]}if(b)L=[b[1],b[2]]}return L}
function caption(t){for(const L of TL.lines)for(let i=0;i<L.ph.length;i++){const[a,b,s]=L.ph[i],e=i<L.ph.length-1?L.ph[i+1][0]:Math.min(L.t1+.12,b+.4);if(t>=a-(L===TL.lines[0]&&i===0?.2:.04)&&t<e){const hot=(STORY.hot||[]).some(h=>s.includes(h)),z=hot?92:76,ln=wrap(s.replace(/[।…,]+$/,x=>x.includes('…')?'…':''),z,860),k=mix(.86,1,back((L===TL.lines[0]&&i===0?1:(t-a+.04)/.18)));ln.forEach((q,j)=>T(q,W/2-20,1392+(j-(ln.length-1)/2)*z*1.22,z,hot?'#ffd23f':'#fff',{s:k}));return}}}
function vignette(){const G=g.createRadialGradient(W/2,H*.45,500,W/2,H*.5,1250);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(8,0,12,.72)');g.fillStyle=G;g.fillRect(0,0,W,H);g.fillStyle=lin(1180,H,'rgba(8,0,12,0)','rgba(8,0,12,.62)','rgba(8,0,12,.8)');g.fillRect(0,1180,W,H-1180)}
function mark(){g.save();g.globalAlpha=.72;T('@shastrarekha',W/2,196,32,'#ffe9c2',{lw:7});g.restore()}
function speak(t){for(const L of TL.lines)for(const p of L.ph)if(t>=p[0]&&t<p[1])return .35+.65*Math.abs(Math.sin(t*15));return 0}
const PH=(i,j)=>TL.lines[i].ph[j][0],L0=i=>TL.lines[i].t0-.1;
