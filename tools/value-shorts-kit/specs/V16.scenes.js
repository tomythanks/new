// V16 5 Reminders God Gave. 6 scenes.
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const gtex=(()=>{const [c,x]=cv(256,256),g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const halo=(w,h,c)=>{const m=new T.MeshBasicMaterial({map:gtex,color:c,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.m=m;return o};
const burst=(a,b,r1,r2,n=24)=>page((x,W,H)=>{grad(a,b)(x,W,H);x.translate(W/2,H*.4);for(let i=0;i<n;i++){x.rotate(2*Math.PI/n);x.fillStyle=i%2?r1:r2;x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1400);x.lineTo(90,-1400);x.fill()}},b);
const loop=(c,t)=>{const s=new T.Shape;s.moveTo(0,0);s.bezierCurveTo(.4,.75,1.5,.95,1.5,.1);s.bezierCurveTo(1.5,-.7,.4,-.45,0,0);const h=new T.Path;h.moveTo(.3,.04);h.bezierCurveTo(.6,-.2,1.24,-.38,1.26,.1);h.bezierCurveTo(1.26,.6,.6,.45,.3,.04);s.holes.push(h);return ext(s,c,t)};
const tail=(c)=>{const s=new T.Shape;s.moveTo(-.1,0);s.bezierCurveTo(.05,-.5,.35,-.6,.4,-1.15);s.lineTo(.56,-1.02);s.lineTo(.68,-1.2);s.bezierCurveTo(.62,-.6,.3,-.4,.12,0);return ext(s,c,.07)};
// S0 hook: red string bow with five tags
spread('hook',burst('#f6e2b8','#fbf3e2','rgba(201,152,60,.28)','rgba(255,255,255,.35)'),'#e8c7b8',add=>{
 const L=loop('#c4413a',.1),R=loop('#c4413a',.1),Lt=tail('#a8332e'),Rt=tail('#a8332e');
 const bw=G(at(G(Lt),0,0,-.03),at(G(Rt),0,0,-.03),L,R,at(circ(.24,'#d8564c',.17),0,0,.02));Lt.scale.x=-1.2;Rt.scale.x=1.2;L.scale.x=-1;
 add(1.3,G(at(rect(.16,.5,'#8a5736',.3),0,.12,-.3),bw),0,.05,(o,t)=>{o.position.y=2.75;bw.rotation.z=Math.sin(t*2)*.03;const k=1+.03*Math.sin(t*3);L.scale.set(-k,k,1);R.scale.set(k,k,1)});
 const tg=(s,c)=>card(1.2,.82,(x,a,b)=>{x.strokeStyle='rgba(255,240,205,.8)';x.lineWidth=5;x.strokeRect(13,13,a-26,b-26);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fdf3dd';fit(x,s,'Jo',b*.34,a*.76);x.fillText(s,a/2,b*.56)},{bg:c});
 [['BOW','#7a4a67',-1.45,3.42,.6],['STONES','#75876a',1.45,3.42,.6],['BLUE','#37477f',-1.42,1.0,2.0],['DOOR','#b4513f',0,.55,2.2],['BREAD','#a87a28',1.42,1.0,2.0]].forEach(([s,c,x,y,d],i)=>{const h=G(tg(s,c),at(rect(.03,.5,'#c4413a',.02,.01),0,.76));add(d,G(at(h,0,y)),x,.08+i*.07,(o,t)=>{h.rotation.z=Math.sin(t*2.2+i*1.3)*.035})});
 add(3.6,leafy(.55,'#87a07a'),-2.05,.5);add(3.6,leafy(.55,'#9bb08a'),2.05,.55)});
// S1 rainbow over the ark
{const s=cue(1,'set')-.45;spread('rainbow',page(bands('#8fc3d6','#b5dbe0','#d9ecdf','#f7e6bf'),'#b5dbe0'),'#7fae86',add=>{
 const rb=new T.Group;['#c4513f','#e58f4a','#f2c14e','#7fae5e','#4f8fae','#7a5a94'].forEach((c,i)=>{const r=2.02-i*.155,a=new T.Shape;a.absarc(0,0,r,0,Math.PI,false);a.absarc(0,0,r-.156,Math.PI,0,true);rb.add(at(ext(a,c,.04,new T.MeshBasicMaterial({color:c,side:T.DoubleSide})),0,0,.012*i))});
 add(.5,G(rb),0,0,(o,t)=>{o.position.y=1.75;o.visible=t>s;rb.rotation.z=Math.PI*(1-io((t-s)/1.0))});
 add(.75,ridge([1.88,1.98,1.92,1.9,1.92,2.0,1.88],'#8fb8a6'),0,.05);
 add(1.0,cloud(1.5,'#ffffff'),-1.55,.06,(o,t)=>{o.position.y=2.0+Math.sin(t)*.04;o.position.x=-1.55+Math.sin(t*.8)*.06});add(1.05,cloud(1.4,'#f4f8f8'),1.6,.08,(o,t)=>{o.position.y=2.1+Math.sin(t+1)*.04;o.position.x=1.6-Math.sin(t*.8)*.06});
 const mt=new T.Shape;mt.moveTo(-1.9,0);mt.quadraticCurveTo(-.9,1.35,-.5,1.45);mt.lineTo(.5,1.45);mt.quadraticCurveTo(.9,1.35,1.9,0);add(1.45,ext(mt,'#6d9f6a',.1),0,.12);
 const hu=new T.Shape;hu.moveTo(-1.15,.62);hu.quadraticCurveTo(-1.0,.02,-.7,0);hu.lineTo(.7,0);hu.quadraticCurveTo(1.0,.02,1.15,.62);
 const ark=G(ext(hu,'#a5673f',.34),at(rect(1.35,.5,'#c98f5c',.24),0,.6,.03),at(ext(shp([[-.85,1.08],[0,1.5],[.85,1.08]]),'#7a4a2e',.3),0,0,0),at(rect(1.9,.05,'#7f4c30',.02,.01),0,.4,.34),at(rect(1.65,.05,'#7f4c30',.02,.01),0,.2,.34),at(rect(.3,.32,'#6d432f',.02,.02),0,.62,.28));[-.42,.42].forEach(x=>ark.add(at(rect(.2,.2,'#ffe0a0',.02,.02),x,.74,.28)));
 add(1.7,ark,0,.18,o=>{o.position.y=1.32});
 add(2.4,ridge([.8,.95,1.05,1.05,1.05,.95,.85],'#8fbf80'),0,.24);
 add(2.6,olive(1.35,'#5f8f5a','#82ae6c'),-1.85,.3,(o,t)=>{o.rotation.z=Math.sin(t*1.4)*.015;o.position.y=.4});add(2.6,olive(1.2,'#5f8f5a','#82ae6c'),1.9,.32,o=>{o.position.y=.4})})}
// S2 twelve stones by the Jordan
{const a=cue(2,'stones',1)-.15,z=cue(2,'stones',2)-.1;spread('stones',page(bands('#f7ddb0','#f1c596','#dda083','#a97c8c'),'#f1c596'),'#c9a877',add=>{
 add(.25,G(at(rays(18,.6,1.0,'#fbd98a'),0,0,-.03),circ(.52,'#fff0c0',.05)),1.35,0,(o,t)=>{o.position.y=3.55;o.children[0].rotation.z=t*.12});
 add(.6,ridge([2.1,2.5,2.2,1.9,2.0,2.4,2.2],'#a7788a'),0,.04);
 [.95,1.2,1.45].forEach((d,i)=>add(d,waveS(1.75-i*.2,.09,3.8,i*1.2,['#3f7fa2','#5a9dba','#84bfcc'][i],2.25),0,.07+i*.04,(o,t)=>{o.position.x=Math.sin(t*1.6+i*1.7)*.1}));
 add(1.75,ridge([1.1,1.05,1.02,1.02,1.02,1.05,1.1],'#d6b27c'),0,.18);
 const P=[];[5,4,2,1].forEach((n,r)=>{for(let i=0;i<n;i++)P.push([(i-(n-1)/2)*.72+(r%2?.03:0),1.24+r*.5])});
 const C=['#a19a93','#8d8790','#b3aa9b','#97908a','#a8a2ac'];
 P.forEach(([x,y],i)=>{const w0=.36+h1(i+3)*.04,s=new T.Shape;s.moveTo(-w0,-.1);s.bezierCurveTo(-w0,.2,-w0*.7,.27,-.05,.26);s.bezierCurveTo(w0*.8,.27,w0,.16,w0,-.08);s.bezierCurveTo(w0,-.26,w0*.5,-.26,0,-.26);s.bezierCurveTo(-w0*.7,-.26,-w0,-.24,-w0,-.1);
  const T0=a+(z-a)*(i/11);add(2.0,G(ext(s,C[i%5],.34),at(el(w0*.5,.05,'#cfc8bd',.01),-.06,.14,.34)),x,0,(o,t)=>{const q=cl((t-T0+.3)/.3);o.visible=q>0;o.position.y=y+1.9*(1-q*q)+.05*Math.sin(cl((t-T0)/.2)*Math.PI);o.rotation.z=(h1(i+11)-.5)*.12+(1-q)*.4})});
 add(2.8,ridge([1.0,.95,.95,.95,.95,.95,1.0],'#e2c48d'),0,.26);
 add(3.05,leafy(.75,'#8f9f62'),-2.05,.36);add(3.05,leafy(.6,'#8f9f62'),2.05,.38)})}
// S3 blue ribbon on the edge of a robe
{const b=cue(3,'look')-.5;spread('thread',page(bands('#f6e7c9','#efd6b4','#e6c3a2','#d8a893'),'#efd6b4'),'#c99a80',add=>{
 add(.45,ridge([1.6,1.9,1.7,1.5,1.7,1.95,1.7],'#cf9f8c'),0,.04);
 [-2.0,2.0].forEach(x=>add(1.3,rect(.13,4.05,'#8a5736',.12),x,.08));add(1.32,rect(4.2,.09,'#a56f47',.08,.03),0,.1,o=>{o.position.y=3.85});
 const sway=t=>Math.sin(t*1.5)*.012;
 const rb=new T.Shape;rb.moveTo(-1.35,1.35);rb.lineTo(-1.0,2.75);rb.lineTo(-1.85,2.55);rb.lineTo(-1.85,3.35);rb.lineTo(-.45,3.9);rb.quadraticCurveTo(0,3.55,.45,3.9);rb.lineTo(1.85,3.35);rb.lineTo(1.85,2.55);rb.lineTo(1.0,2.75);rb.lineTo(1.35,1.35);
 const g=G(ext(rb,'#fbf0d9',.08));[-.75,-.3,.15,.6].forEach((x,i)=>g.add(at(ext(shp([[0,0],[.14,0],[.08,1.75-i%2*.3],[.03,1.75-i%2*.3]]),'#eddcbd',.012),x,1.5,.08,(x*-.1))));
 [-1.45,1.45].forEach(x=>g.add(at(rect(.1,.76,'#eddcbd',.02),x*1.21,2.58,.08)));
 g.add(at(rect(2.72,.09,'#d9a441',.03,.01),0,1.75,.09));
 const N=26,sg=[];for(let i=0;i<N;i++){const m=rect(.125,.24,'#2f62c4',.05,.01,glow('#2f6ad6'));const p=G(m);sg.push(p);g.add(at(p,-1.33+i*2.66/(N-1),1.42,.12))}
 [-1.28,1.28].forEach(x=>{const q=new T.Group;[-.09,-.03,.03,.09].forEach((d,i)=>q.add(at(rect(.045,.5,i==1?'#2f6ad6':'#e9d3a6',.03,.01),d,-.52,0,d*.8)));q.add(at(circ(.09,'#d9a441',.08),0,0));g.add(at(q,x,1.36,.16));g.userData['t'+(x>0)]=q});
 add(1.6,g,0,.14,(o,t)=>{o.rotation.z=sway(t);sg.forEach((p,i)=>{const k=back((t-b-i*.022)/.3);p.visible=k>.03;p.scale.setScalar(Math.max(k,.001));p.position.y=1.42+Math.sin(t*5-i*.45)*.045});g.userData.ttrue.rotation.z=Math.sin(t*2.4)*.14;g.userData.tfalse.rotation.z=Math.sin(t*2.4+1)*.14});
 add(2.5,ridge([.85,.8,.75,.75,.75,.8,.85],'#b98570'),0,.24);
 add(3.05,leafy(.6,'#8f9f74'),-2.05,.36);add(3.05,leafy(.6,'#8f9f74'),2.05,.38)})}
// S4 doorposts
{const w=cue(4,'write')-.35;spread('door',page((x,W,H)=>{bands('#26305e','#3b4478','#6b5c8c','#b9808c')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<34;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.4,2+h1(i+9)*3,0,7);x.fill()}},'#3b4478'),'#7d7488',add=>{
 add(.5,ridge([1.9,2.2,1.9,1.7,1.9,2.3,2.0],'#4b4678'),0,.04);
 add(.9,cypress(3.2,'#36506a'),-2.0,.08,o=>{o.position.y=.4});add(.9,cypress(2.8,'#36506a'),2.0,.1,o=>{o.position.y=.4});
 const hs=G(rect(3.5,2.95,'#c9b193',.3),at(rect(3.8,.22,'#a98c6c',.42),0,2.95,-.04));
 for(let r=0;r<6;r++)for(let i=0;i<7;i++){const x=-1.52+i*.5+(r%2)*.22;if(Math.abs(x)<1.0||x>1.6)continue;hs.add(at(rect(.42,.36,['#d8c3a5','#bfa584','#cdb696'][(r*3+i)%3],.03,.04),x,.1+r*.46,.3))}
 hs.add(at(rect(1.3,2.2,'#ffc868',.02,.01),0,0,.3));hs.children[hs.children.length-1].material=[glow('#ffcf7a'),glow('#ffcf7a')];
 hs.add(at(rect(.05,.5,'#6d432f',.02,.01),0,1.65,.33),at(ext(shp([[-.2,0],[-.13,.3],[.13,.3],[.2,0]]),'#c4513f',.03),0,1.4,.33));
 const ln=[];[-.86,.86].forEach(x=>{hs.add(at(rect(.42,2.35,'#f1dfbb',.14,.02),x,0,.3));for(let i=0;i<9;i++){const l=G(rect(.28-(i%3)*.05,.05,'#7a2f3c',.012,.01));ln.push(l);hs.add(at(l,x-(i%3)*.02,2.08-i*.15,.45))}});
 hs.add(at(rect(2.3,.3,'#e2cb9f',.18,.02),0,2.32,.3));
 const dr=G(at(rect(1.24,2.18,'#8a5736',.07,.02),.62,0),at(rect(1.0,.07,'#6d432f',.02,.01),.62,.5,.07),at(rect(1.0,.07,'#6d432f',.02,.01),.62,1.6,.07),at(circ(.06,'#d9a441',.05),1.08,1.05,.07));hs.add(at(dr,-.64,0,.46));dr.rotation.y=-1.3;
 add(1.4,hs,0,.12,(o,t)=>{o.position.y=.92;ln.forEach((l,i)=>{const k=io((t-w-(i%9)*.09)/.22);l.visible=k>.02;l.scale.x=Math.max(k,.001)})});
 const hl=halo(3.4,3.6,'#ff9a3e');add(2.0,hl,0,.1,(o,t)=>{o.position.y=1.95;hl.m.opacity=.42+.04*Math.sin(t*4)});
 add(2.5,ridge([.95,.95,.95,.95,.95,.95,.95],'#8f8296'),0,.24);
 add(2.7,G(at(ext(shp([[-.22,0],[-.3,.45],[.3,.45],[.22,0]]),'#a65a3c',.2),0,0),at(leafy(.65,'#7f9f74'),0,.42,.08)),1.85,.32,o=>{o.position.y=.8});add(3.05,leafy(.55,'#7f8a90'),-2.05,.36)})}
// S5 bread and cup
{const r=cue(5,'remembrance')-.35;spread('bread',page(bands('#8a5a4a','#a06a52','#b57c5c','#c9926a'),'#a06a52'),'#8f5f48',add=>{
 add(.35,G(rect(2.5,2.45,'#6d432f',.12,.04),at(rect(2.2,2.15,'#ffe2a0',.02,.02,glow('#ffe2a0')),0,.15,.12),at(rect(.1,2.15,'#6d432f',.05,.01),0,.15,.14),at(rect(2.2,.1,'#6d432f',.05,.01),0,1.2,.14)),0,.04,o=>{o.position.y=1.75});
 const hl=halo(4.6,4.0,'#ffb04a');add(.7,hl,0,0,(o,t)=>{o.position.y=2.9;hl.m.opacity=.5+.03*Math.sin(t*2)});
 add(1.3,G(at(rect(4.2,.26,'#a56f47',1.1),0,1.05,-.3),at(rect(4.0,1.05,'#7f4c30',.7),0,0,-.2),at(ext(shp([[-1.75,1.32],[1.75,1.32],[1.75,.92],[1.45,.8],[1.15,.92],[.85,.8],[.55,.92],[.25,.8],[-.05,.92],[-.35,.8],[-.65,.92],[-.95,.8],[-1.25,.92],[-1.5,.8],[-1.75,.92]]),'#fbf0dc',.03),0,0,.82)),0,.1);
 const half=(sd)=>{const s=new T.Shape;s.moveTo(0,0);s.lineTo(sd*.85,0);s.bezierCurveTo(sd*1.3,.05,sd*1.25,.85,sd*.6,.98);s.quadraticCurveTo(sd*.3,1.06,0,1.04);s.lineTo(sd*.07,.8);s.lineTo(-sd*.03,.55);s.lineTo(sd*.06,.28);s.lineTo(0,0);const cr=new T.Shape;cr.moveTo(0,.06);cr.lineTo(sd*.13,.08);cr.lineTo(sd*.17,.5);cr.lineTo(sd*.12,.97);cr.lineTo(0,.98);cr.lineTo(sd*.07,.8);cr.lineTo(-sd*.03,.55);cr.lineTo(sd*.06,.28);
  const g=G(ext(s,'#c98a4a',.4));const c=ext(cr,'#fbe9c4',.02);g.add(at(c,0,0,.41));g.c=c;[.42,.74].forEach(x=>g.add(at(rect(.07,.5,'#efc78c',.02,.03),sd*x,.32,.4,-.35)));return g};
 const A=half(-1),B=half(1);add(1.95,G(at(el(1.45,.14,'#d9c2a0',.3),0,0,-.02),A,B),-.42,.2,(o,t)=>{o.position.y=1.38;const k=io((t-r)/.6);A.position.set(-.26*k,.08,.05);B.position.set(.26*k,.08,.05);A.rotation.z=.12*k;B.rotation.z=-.12*k;A.c.visible=B.c.visible=k>.03});
 const cp=new T.Shape;cp.moveTo(-.4,1.25);cp.bezierCurveTo(-.42,.7,-.2,.55,-.07,.5);cp.lineTo(-.07,.2);cp.lineTo(-.3,.06);cp.lineTo(-.3,0);cp.lineTo(.3,0);cp.lineTo(.3,.06);cp.lineTo(.07,.2);cp.lineTo(.07,.5);cp.bezierCurveTo(.2,.55,.42,.7,.4,1.25);
 add(2.1,G(ext(cp,'#d9a441',.2),at(el(.38,.07,'#7a2747',.03),0,1.23,.1),at(rect(.06,.5,'#f6dc9a',.02,.03),-.2,.68,.2)),1.5,.26,o=>{o.position.y=1.36});
 for(let i=0;i<7;i++)add(2.3,circ(.035+h1(i)*.03,'#e2b478',.03),0,0,(o,t)=>{const q=cl((t-r-.1)/.5);o.visible=q>0;o.position.set(-.42+(i-3)*.11*q,1.95-.52*q*q+.25*Math.sin(q*Math.PI)*h1(i+5),0)})})}
