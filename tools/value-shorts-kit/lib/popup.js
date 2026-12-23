import * as T from '/node_modules/three/build/three.module.js';
const SPEC=await (await fetch('spec.json')).json(),TM=await (await fetch('tm.json')).json();
await Promise.all([document.fonts.load('100px Cor'),document.fonts.load('100px Jo')]);
const loadImg=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
const PG=[];for(let i=1;i<=6;i++){try{PG.push(await loadImg(`assets/page${i}.png`))}catch(e){break}}
const W=1080,H=1920,ALPHA=101*Math.PI/180,PW=4.7,PL=4.5;
const INK='#4a2c3b',PLUM='#6E4A5E',GOLD='#B98A33',IVORY='#FBF6EC';
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const h1=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const io=x=>{x=cl(x);return x*x*(3-2*x)};
const back=x=>{x=cl(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
// ---------- renderer
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene();S.background=new T.Color('#e9d3c6');S.fog=new T.Fog('#e9d3c6',24,36);
const cam=new T.PerspectiveCamera(27,W/H,.1,80);
const key=new T.DirectionalLight('#fff1dc',2.7);key.position.set(-5,9.5,8);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:26});key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.012;S.add(key,key.target);
S.add(new T.HemisphereLight('#fff6ee','#c9a593',1.35));
// ---------- paper textures
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
const[gc,gx]=cv(512,512);{const d=gx.createImageData(512,512);const n=new Float32Array(512*512);for(let i=0;i<n.length;i++)n[i]=rnd();
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){let v=0;for(const[s,a]of[[1,.45],[3,.35],[9,.3]])v+=a*n[(((y/s|0)*7919+(x/s|0)*31)%n.length)];const g=205+v*44;const i=(y*512+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=g;d.data[i+3]=255}gx.putImageData(d,0,0);
 gx.globalAlpha=.16;for(let i=0;i<420;i++){gx.strokeStyle=rnd()>.5?'#fff':'#8a7a70';gx.lineWidth=.8;gx.beginPath();const x=rnd()*512,y=rnd()*512;gx.moveTo(x,y);gx.quadraticCurveTo(x+rnd()*20-10,y+rnd()*20-10,x+rnd()*36-18,y+rnd()*36-18);gx.stroke()}}
const grain=new T.CanvasTexture(gc);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(.55,.55);grain.colorSpace=T.SRGBColorSpace;
const mc={};const mat=(c,o={})=>mc[c+JSON.stringify(o)]??=new T.MeshStandardMaterial({color:c,map:grain,bumpMap:grain,bumpScale:1.2,roughness:.95,side:T.DoubleSide,...o});
const edge=c=>{const k=new T.Color(c).lerp(new T.Color('#fff8ee'),.55);return mat('#'+k.getHexString())};
const glow=(c,op=1)=>new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,side:T.DoubleSide,blending:op<1?T.AdditiveBlending:T.NormalBlending,depthWrite:op>=1,fog:false});
const shp=(pts)=>new T.Shape(pts.map(p=>new T.Vector2(...p)));
function ext(s,c,t=.045,m){const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:22});const e=new T.Mesh(g,m?[m,m]:[mat(c),edge(c)]);e.castShadow=e.receiveShadow=true;return e}
const at=(o,x=0,y=0,z=0,r=0,s=1)=>{o.position.set(x,y,z);o.rotation.z=r;o.scale.setScalar(s);return o};
const G=(...k)=>{const g=new T.Group;k.forEach(q=>g.add(q));return g};
const circ=(r,c,t,m)=>{const s=new T.Shape;s.absarc(0,0,r,0,Math.PI*2);return ext(s,c,t,m)};
const rect=(w,h,c,t,rad=.04)=>{const s=new T.Shape,x=-w/2,y=0,r=rad;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return ext(s,c,t)};
// ridge: spline top from x list, flat bottom
function ridge(p,c,o={}){const w=o.w??PW/2-.08;const s=new T.Shape;s.moveTo(-w,0);s.lineTo(-w,p[0]);const v=p.map((y,i)=>new T.Vector2(-w+2*w*i/(p.length-1),y));o.sharp?v.forEach(q=>s.lineTo(q.x,q.y)):s.splineThru(v.slice(1));s.lineTo(w,0);s.lineTo(-w,0);return ext(s,c,o.t)}
function waveS(h,a,n,ph,c,w=3.1){const s=new T.Shape;s.moveTo(-w,0);for(let i=0;i<=90;i++){const x=-w+2*w*i/90;s.lineTo(x,h+a*Math.abs(Math.sin(n*x+ph))*1.0)}s.lineTo(w,0);return ext(s,c)}
function cypress(h,c){const s=new T.Shape;s.moveTo(-.05,0);s.lineTo(-.05,h*.12);s.bezierCurveTo(-h*.2,h*.2,-h*.13,h*.7,0,h);s.bezierCurveTo(h*.13,h*.7,h*.2,h*.2,.05,h*.12);s.lineTo(.05,0);const v=new T.Shape;v.moveTo(-.012,0);v.lineTo(0,h*.8);v.lineTo(.012,0);return G(ext(s,c),at(ext(v,'#f4ecd8',.02),0,.02,.045))}
function olive(h,c1,c2){const s=new T.Shape;s.moveTo(-.12,0);s.bezierCurveTo(-.02,h*.2,-.12,h*.35,-.2,h*.55);s.lineTo(.18,h*.55);s.bezierCurveTo(.02,h*.35,.05,h*.2,.13,0);const g=G(ext(s,'#8a6246'));[[0,.72,.3],[-.27,.62,.22],[.28,.62,.23],[-.1,.86,.2],[.16,.86,.19]].forEach(([x,y,r],i)=>g.add(at(circ(r*h*.8,i%2?c1:c2),x*h,y*h,.02+i*.028)));return g}
function leafy(h,c){const g=new T.Group;const st=new T.Shape;st.moveTo(-.02,0);st.quadraticCurveTo(.08,h*.5,0,h);st.quadraticCurveTo(.13,h*.5,.03,0);g.add(ext(st,c,.03));for(let i=0;i<5;i++){const l=new T.Shape,b=h*.27;l.moveTo(0,0);l.quadraticCurveTo(b*.4,b*.32,b,0);l.quadraticCurveTo(b*.4,-b*.32,0,0);const y=h*(.2+i*.17);g.add(at(ext(l,c,.03),.05,y,.02,.6),at(ext(l,c,.03),.04,y+.04,.02,Math.PI-.6))}return g}
function flower(r,c,c2='#F3C765'){const g=new T.Group;for(let i=0;i<6;i++){const p=new T.Shape;p.moveTo(0,0);p.bezierCurveTo(-r*.55,r*.4,-r*.4,r,0,r);p.bezierCurveTo(r*.4,r,r*.55,r*.4,0,0);g.add(at(ext(p,c,.03),0,0,(i%2)*.025,i*Math.PI/3))}g.add(at(circ(r*.28,c2,.04),0,0,.05));return g}
function rays(n,r0,r1,c,m){const g=new T.Group;for(let i=0;i<n;i++){const a=.42*Math.PI/n,s=shp([[Math.cos(-a)*r0,Math.sin(-a)*r0],[Math.cos(-a)*r1,Math.sin(-a)*r1],[Math.cos(a)*r1,Math.sin(a)*r1],[Math.cos(a)*r0,Math.sin(a)*r0]]);g.add(at(ext(s,c,.025,m),0,0,0,i*2*Math.PI/n))}return g}
function cloud(w,c){const s=new T.Shape;s.moveTo(-w/2,0);s.absarc(-w*.3,w*.1,w*.16,Math.PI*1.2,Math.PI*.4,true);s.absarc(-w*.02,w*.2,w*.2,Math.PI*.9,Math.PI*.15,true);s.absarc(w*.28,w*.1,w*.16,Math.PI*.6,-Math.PI*.3,true);s.lineTo(-w/2+.05,0);return ext(s,c)}
function star(r,c,m){const p=[];for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;p.push([Math.cos(a)*q,Math.sin(a)*q])}return ext(shp(p),c,.02,m)}
// textured card
function card(w,h,draw,o={}){const px=o.px??260,[c,x]=cv(w*px|0,h*px|0);x.fillStyle=o.bg??IVORY;x.fillRect(0,0,c.width,c.height);draw(x,c.width,c.height);if(!o.clear){x.globalCompositeOperation='multiply';x.globalAlpha=o.px==400?.12:.5;x.drawImage(gc,0,0,c.width,c.height)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.95,transparent:!!o.clear}));m.position.set(0,h/2,.049);m.receiveShadow=true;return G(rect(w,h,o.bg??IVORY,.045,.02),m)}
const fit=(x,s,f,sz,w)=>{do{x.font=`${sz}px ${f}`;sz-=2}while(x.measureText(s).width>w);return sz};
const sign=(s,w,h,bg,fg=IVORY)=>card(w,h,(x,a,b)=>{x.strokeStyle=fg;x.globalAlpha=.55;x.lineWidth=3;x.strokeRect(9,9,a-18,b-18);x.globalAlpha=1;x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';fit(x,s,'Jo',b*.52,a*.84);x.fillText(s,a/2,b*.54)},{bg});
const tent=(a,b)=>card(3.75,1.1,(x,w,h)=>{x.strokeStyle=GOLD;x.lineWidth=5;x.strokeRect(14,14,w-28,h-28);x.textAlign='center';x.textBaseline='middle';x.fillStyle=INK;fit(x,a,'Cor',h*.58,w*.9);x.fillText(a,w/2,h*.37);if(b){x.fillStyle='#8f6417';fit(x,b,'Jo',h*.16,w*.86);x.fillText(b,w/2,h*.835)}});
// page art
function page(draw,base,flip){const px=200,[c,x]=cv(PW*px,PL*px);x.fillStyle=base;x.fillRect(0,0,c.width,c.height);draw&&draw(x,c.width,c.height);x.globalCompositeOperation='multiply';x.globalAlpha=.75;const p=x.createPattern(gc,'repeat');x.fillStyle=p;x.fillRect(0,0,c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.95,bumpMap:grain,bumpScale:.8})}
const grad=(...s)=>(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));x.fillStyle=g;x.fillRect(0,0,w,h)};
const bands=(...s)=>(x,w,h)=>{const n=s.length;s.forEach((c,i)=>{x.save();x.shadowColor='rgba(40,10,20,.35)';x.shadowBlur=16;x.shadowOffsetY=-3;x.fillStyle=c;x.beginPath();const y=i*h/n;x.moveTo(0,h);x.lineTo(0,i?y:0);for(let q=0;q<=w;q+=12)x.lineTo(q,i?y+Math.sin(q/95+i*1.9)*13+Math.sin(q/37+i)*5:0);x.lineTo(w,h);x.fill();x.restore()})};
// ---------- spreads: add(d, obj, x, delay, anim)
const SP=[];
function spread(name,backM,groundC,build){const s={name,backM,ground:page((x,w,h)=>{x.fillStyle='rgba(60,20,30,.10)';x.fillRect(0,0,w,40)},groundC),pcs:[],g:new T.Group};
 const add=(d,o,x=0,dl=0,an)=>{const a=new T.Group,b=new T.Group;b.add(o);o.position.x+=x;a.add(b);s.g.add(a);s.pcs.push({a,b,d,dl,an,o,id:SP.length*50+s.pcs.length})};
 build(add);S.add(s.g);SP.push(s)}
const w=(li,k)=>TM.words[li].words[k].t;

const cue=(li,word,occ=1)=>{let n=0;for(const q of TM.words[li].words){if(q.w.toLowerCase().replace(/[^a-z']/g,'')===word.toLowerCase()&&++n===occ)return q.t}throw new Error(`cue "${word}" #${occ} not in line ${li}`)};
// scenes.js calls spread(...) once per spec.scenes entry, in the same order. The recap and CTA spreads are added here.
const code=await (await fetch('scenes.js')).text();
const API={T,TM,SPEC,W,H,PW,PL,S,INK,PLUM,GOLD,IVORY,rnd,h1,cl,io,back,mat,edge,glow,shp,ext,at,G,circ,rect,ridge,waveS,cypress,olive,leafy,flower,rays,cloud,star,card,fit,sign,tent,page,grad,bands,spread,w,cue,cv,gc,PG};
new Function(...Object.keys(API),code)(...Object.values(API));
if(SP.length!==SPEC.scenes.length)throw new Error(`scenes.js made ${SP.length} spreads, spec has ${SPEC.scenes.length}`);
const HD=SPEC.scenes.map(q=>q.head||''),KK=SPEC.scenes.map(q=>q.kicker||''),TT=SPEC.scenes.map(q=>q.tent||null);
if(SPEC.recap){const RC=SPEC.recap.rows,n=RC.length,st=.95/n;HD.push(SPEC.recap.head||'Save this.');KK.push('');TT.push(null);
spread('recap',page((x,W,H)=>{grad('#e9b9ae','#f3d3c3')(x,W,H);for(let i=0;i<60;i++){x.fillStyle='rgba(255,250,240,.5)';x.beginPath();x.arc((i%8+.5+(i/8|0)%2*.5)*W/8,((i/8|0)+.5)*H/8,9,0,7);x.fill()}},'#f3d3c3'),'#dba596',add=>{
 add(.6,card(4.35,4.05,(x,a,b)=>{x.strokeStyle=GOLD;x.lineWidth=6;x.strokeRect(20,20,a-40,b-40);x.textBaseline='middle';RC.forEach(([f,k,c],i)=>{const y=b*(.025+st*(i+.5)),h=Math.min(120,b*st*.76);x.fillStyle=c;x.beginPath();x.roundRect(52,y-h/2,a*.42,h,14);x.fill();x.fillStyle=IVORY;x.textAlign='center';fit(x,f,'Jo',Math.min(62,h*.55),a*.37);x.fillText(f,52+a*.21,y+4);x.textAlign='left';x.fillStyle=INK;fit(x,k,'Cor',Math.min(96,h*.8),a*.46);x.fillText(k,a*.505,y+4)})}),0,.05);
 [[-1.95,.34,'#e4574e',3.1],[-1.4,.26,'#f0b04a',3.3],[1.45,.27,'#fbf3e4',3.3],[1.95,.34,'#7a4a67',3.1]].forEach(([x,r,c,d],i)=>add(d,G(leafy(.62,'#87a07a'),at(flower(r,c),.02,.62,.06)),x,.3+i*.06,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.05}))})}
HD.push(SPEC.cta.head);KK.push('');TT.push([SPEC.cta.title,SPEC.cta.sub]);
const pg=(im)=>{const r=im.height/im.width,w=r>1?2.55:3.3;return card(w,w*r,(x,a,b)=>{x.globalAlpha=1;x.drawImage(im,0,0,a,b)},{bg:'#ffffff',px:400})};
spread('cta',page((x,W,H)=>{grad('#7a4a5c','#8d5a6d')(x,W,H);x.translate(W/2,H*.62);for(let i=0;i<20;i++){x.rotate(Math.PI/10);x.fillStyle='rgba(233,190,110,.30)';x.beginPath();x.moveTo(0,0);x.lineTo(-62,-1100);x.lineTo(62,-1100);x.fill()}},'#7a4a5c'),'#caa06a',add=>{
 if(PG[1])add(.55,at(pg(PG[1]),0,.55,0,-.13),.92,.05,(o,t)=>{o.rotation.z=-.13+Math.sin(t*1.5)*.012});
 add(1.15,at(pg(PG[0]),0,.3,0,.06),PG[1]?-.55:0,.16,(o,t)=>{o.rotation.z=.055+Math.sin(t*1.7)*.012});
 [[-2.0,.36,'#f4d9c8',2.6],[2.0,.38,'#e4574e',2.5],[1.45,.25,'#f0b04a',2.9]].forEach(([x,r,c,d],i)=>add(d,G(leafy(.7,'#87a07a'),at(flower(r,c),.02,.72,.06)),x,.3+i*.06,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.05}))});
const NS=SP.length;if(TM.lines.length!==NS)throw new Error(`${TM.lines.length} voice lines for ${NS} spreads: every scene, the recap and the CTA need exactly one beat`);
SP.forEach((s,i)=>{if(TT[i]){const o=tent(...TT[i]);const a=new T.Group,b=new T.Group;b.add(o);a.add(b);s.g.add(a);s.pcs.push({a,b,d:3.35,dl:i==NS-1?.4:.62,o,id:i*50+40})}});
// ---------- book body
const PB=(w,h,d,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.castShadow=b.receiveShadow=true;return b};
const cov=mat('#54303f',{roughness:.7}),blk=page((x,w,h)=>{for(let i=0;i<h;i+=5){x.fillStyle=i%10?'rgba(150,110,70,.16)':'rgba(255,255,255,.25)';x.fillRect(0,i,w,2)}},'#f3e6cb');
const front=new T.Group;S.add(front);front.add(at(PB(PW+.28,.1,PL+.2,cov),0,-.4,PL/2+.05),at(PB(PW,.32,PL,blk),0,-.19,PL/2));
const backG=new T.Group;S.add(backG); // hinge at origin; local +z along page, +y = face normal toward viewer when flat? 
const [cc,cx]=cv(1000,960);{cx.fillStyle='#5a3344';cx.fillRect(0,0,1000,960);cx.strokeStyle='#d9b05c';cx.lineWidth=8;cx.strokeRect(46,46,908,868);cx.lineWidth=3;cx.strokeRect(66,66,868,828);cx.fillStyle='#e6c274';cx.textAlign='center';cx.font='168px Cor';cx.fillText('HOLY',500,360);cx.fillText('BIBLE',500,530);cx.font='52px Jo';cx.fillText('KING JAMES VERSION',500,780);cx.fillRect(488,590,24,130);cx.fillRect(454,626,92,24);cx.globalAlpha=.25;cx.globalCompositeOperation='multiply';cx.drawImage(gc,0,0,1000,960)}
const ct=new T.CanvasTexture(cc);ct.colorSpace=T.SRGBColorSpace;ct.anisotropy=8;
backG.add(at(PB(PW,.24,PL,blk),0,.16,PL/2),at(PB(PW+.28,.1,PL+.2,cov),0,.3,PL/2+.05));
const tl=new T.Mesh(new T.PlaneGeometry(PW+.2,PL+.12),new T.MeshStandardMaterial({map:ct,roughness:.6}));tl.rotation.x=-Math.PI/2;tl.position.set(0,.356,PL/2+.05);backG.add(tl);
// pages
const pgG=()=>{const g=new T.PlaneGeometry(PW-.04,PL-.04);return g};
const gp=new T.Mesh(pgG());gp.rotation.x=-Math.PI/2;gp.position.set(0,-.02,PL/2);gp.receiveShadow=true;S.add(gp);
const bp=new T.Mesh(pgG());S.add(bp);bp.receiveShadow=true;
const leaf=new T.Group;S.add(leaf);const lb=PB(PW-.04,.03,PL-.04,mat('#f3e6cb'));lb.position.z=PL/2;leaf.add(lb);
const lF=new T.Mesh(pgG()),lB=new T.Mesh(pgG());lF.position.set(0,-.018,PL/2);lF.rotation.set(Math.PI/2,0,0);lB.position.set(0,.018,PL/2);lB.rotation.x=-Math.PI/2;lF.receiveShadow=lB.receiveShadow=true;leaf.add(lF,lB);
// table
const tb=new T.Mesh(new T.PlaneGeometry(70,70),(()=>{const [c,x]=cv(1024,1024);x.fillStyle='#ecd6c8';x.fillRect(0,0,1024,1024);x.globalCompositeOperation='multiply';x.globalAlpha=.6;x.drawImage(gc,0,0,1024,1024);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(9,9);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:1})})());tb.rotation.x=-Math.PI/2;tb.position.y=-.46;tb.receiveShadow=true;S.add(tb);
// ---------- timeline
const TURN=.72;const starts=TM.lines.map((s,i)=>i==0?.5:s-.42); // turn begins
function pose(t){let k=0;for(let i=1;i<NS;i++)if(t>=starts[i])k=i;const p=cl((t-starts[k])/(k==0?1.0:TURN));return{k,p}}
function placeSpread(s,phi,al,pop,t,fold,bo){s.g.visible=true;const th=Math.PI/2-al;for(const q of s.pcs){const k=fold?1:back((pop-q.dl)/.38);q.a.visible=k>.02&&(!fold||fold<.97);q.a.position.set(0,q.d*Math.sin(phi)+.0,q.d*Math.cos(phi));q.a.rotation.x=th;const sy=fold?1-fold*.55:Math.max(k,.02);q.b.scale.set(1,sy,1);const j=h1(q.id*3.7+bo*1.31)-.5,j2=h1(q.id*5.1+bo*2.17)-.5;q.b.rotation.z=j*.009;q.b.position.set(j2*.012,0,0);if(q.an)q.an(q.o,t)}}
const [oc,ox]=cv(W,H);
function text(s,f,sz,x,y,c,o={}){ox.font=`${sz}px ${f}`;ox.textAlign='center';ox.textBaseline='middle';if(o.sh!==0){ox.save();ox.shadowColor='rgba(70,30,40,.32)';ox.shadowBlur=10;ox.shadowOffsetY=6;ox.fillStyle=c;ox.fillText(s,x,y);ox.restore()}ox.fillStyle=c;ox.fillText(s,x,y)}
function strip(s,y,hot,k,bo,id){let sz=hot?68:60;ox.font=`${sz}px Jo`;while(ox.measureText(s).width>930){sz-=2;ox.font=`${sz}px Jo`}const w=ox.measureText(s).width+70,h=sz*1.52;ox.save();ox.translate(W/2,y);ox.rotate((h1(id*9.1+bo)-.5)*.007+(h1(id)-.5)*.018);const q=.86+.14*k;ox.scale(q,q);ox.shadowColor='rgba(60,25,35,.38)';ox.shadowBlur=16;ox.shadowOffsetY=8;ox.fillStyle=hot?'#6a3c52':'#fffaf0';ox.beginPath();const n=16;ox.moveTo(-w/2,-h/2);for(let i=0;i<=n;i++)ox.lineTo(-w/2+w*i/n,-h/2+(h1(id*3+i)-.5)*5);for(let i=n;i>=0;i--)ox.lineTo(-w/2+w*i/n,h/2+(h1(id*7+i)-.5)*5);ox.fill();ox.restore();ox.save();ox.translate(W/2,y+3);ox.rotate((h1(id)-.5)*.018);ox.scale(q,q);ox.font=`${sz}px Jo`;ox.textAlign='center';ox.textBaseline='middle';ox.fillStyle=hot?'#ffe9b8':INK;ox.fillText(s,0,0);ox.restore()}
window.frame=(t)=>{
 const bo=Math.floor(t*7.5),{k,p}=pose(t);SP.forEach(s=>s.g.visible=false);const e=io(p);
 let al=ALPHA;leaf.visible=false;
 if(k==0){al=.0+ALPHA*(p>=1?1:back(io(p))*1);al=Math.min(al,ALPHA*1.03);gp.material=SP[0].ground;bp.material=SP[0].backM;bp.visible=gp.visible=true;if(p>.12)placeSpread(SP[0],0,al,t-starts[0]-.28,t,0,bo)}
 else{const A=SP[k-1],B=SP[k];bp.material=B.backM;const ph=ALPHA*(1-e);
  if(p<1){leaf.visible=true;leaf.rotation.x=-ph;lF.material=A.backM;lB.material=B.ground;gp.material=A.ground;if(ph>.1)placeSpread(A,0,ph,9,t,cl(1-ph/ALPHA),bo);placeSpread(B,ph,ALPHA,t-starts[k]-.33,t,0,bo)}
  else{gp.material=B.ground;placeSpread(B,0,ALPHA,t-starts[k]-.33,t,0,bo)}}
 backG.rotation.x=-al;
 // back page plane: at angle al, facing viewer
 bp.position.set(0,Math.sin(al)*PL/2,Math.cos(al)*PL/2);bp.rotation.x=Math.PI/2-al;bp.visible=al>.25;
 // orient plane so its normal faces +z
 // camera
 const tk=t-starts[k];const op=k==0?io((t-.35)/.85):1;const inn=k==0?0:io((tk-.4)/3.5);const bump=k&&p<1?Math.sin(p*Math.PI):0;
 const az=Math.sin(t*.42)*.10,dist=21.6-inn*.8+bump*.5+(1-op)*-2.2,el=.36+(1-op)*.5+bump*.04;
 cam.position.set(Math.sin(az)*dist*Math.cos(el),1.55+Math.sin(el)*dist,1.4+Math.cos(az)*dist*Math.cos(el));cam.lookAt(0,1.5-(1-op)*1.3,1.4);
 cam.setViewOffset(W,H,0,-128,W,H);
 key.intensity=2.7*(1+(h1(bo)-.5)*.018);
 R.render(S,cam);
 ox.drawImage(R.domElement,0,0);
 // vignette
 const v=ox.createRadialGradient(W/2,H*.5,H*.36,W/2,H*.5,H*.72);v.addColorStop(0,'rgba(80,30,40,0)');v.addColorStop(1,'rgba(80,30,40,.26)');ox.fillStyle=v;ox.fillRect(0,0,W,H);
 // header
 if(t<starts[1]){const L=SPEC.hook_title,n=L.length;let z=112;ox.font=`${z}px Cor`;while(Math.max(...L.map(s=>ox.measureText(s).width))>980){z-=3;ox.font=`${z}px Cor`}L.forEach((s,i)=>text(s,'Cor',z,W/2,(n>1?214:270)+i*z,INK))}
 else{const q=back((tk-.2)/.35);if(q>0){const s=HD[k];let z=158;ox.font=`${z}px Cor`;while(ox.measureText(s).width>940){z-=4;ox.font=`${z}px Cor`}ox.save();ox.translate(W/2,300);ox.scale(q,q);ox.rotate((h1(bo+k)-.5)*.006);if(KK[k])text(KK[k],'Jo',38,0,-104,GOLD,{sh:0});text(s,'Cor',z,0,0,INK);ox.restore()}}
 // caption
 let c=-1;TM.ph.forEach((q,i)=>{if(t>=q.t-.04)c=i});if(c>=0&&t<TM.vo+.5){const q=TM.ph[c];const hot=q.show[0]=='*',s=q.show.replaceAll('*','');if(s&&!(k>0&&q.t<starts[k]&&t>starts[k]+.12))strip(s,1592,hot,back((t-q.t+.04)/.22),bo,c+3)}
 return oc.toDataURL('image/jpeg',.93)};
window.ready=1;
