// V21 Pray This in Every Room. 6 scenes (recap and CTA come from the engine).
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const gtex=(()=>{const [c,x]=cv(256,256),g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const halo=(w,h,c)=>{const m=new T.MeshBasicMaterial({map:gtex,color:c,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.m=m;return o};
const pop=(o,k)=>{o.scale.setScalar(Math.max(k,.001));o.visible=k>.02};
const burst=(a,b,r1,r2,n=24,cy=.45)=>page((x,W,H)=>{grad(a,b)(x,W,H);x.translate(W/2,H*cy);for(let i=0;i<n;i++){x.rotate(2*Math.PI/n);x.fillStyle=i%2?r1:r2;x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1400);x.lineTo(90,-1400);x.fill()}},b);
const win=(w0,h,sky,fr='#fbf3e4')=>G(rect(w0,h,fr,.07,.02),at(rect(w0-.16,h-.16,sky,.02,.01,),0,.08,.07),at(rect(.06,h-.1,fr,.03,.005),0,.05,.085),at(rect(w0-.1,.06,fr,.03,.005),0,h*.5,.085));
const curt=(sd,h,c)=>{const s=new T.Shape;s.moveTo(0,h);s.lineTo(sd*.5,h);s.quadraticCurveTo(sd*.42,h*.4,sd*.5,0);s.lineTo(sd*.12,0);s.quadraticCurveTo(sd*.28,h*.5,0,h);return ext(s,c,.05)};
const wallp=(a,b,f)=>page((x,W,H)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;for(let i=0;i<9;i++)x.fillRect(i*W/9,0,W/18,H);f&&f(x,W,H)},a);
const floor=(add,c,c2,y=.98)=>{add(.35,rect(4.6,.16,c2,.06,.01),0,0,o=>{o.position.y=1.12});add(2.45,rect(4.6,y,c,.5,.02),0,.12);add(2.52,rect(4.62,.07,c2,.5,.01),0,.12,o=>{o.position.y=y-.06})};
const lampS=(c)=>ext(shp([[-.34,0],[-.2,.42],[.2,.42],[.34,0]]),c,.1);
const quilt=(w0,h,C)=>{const g=new T.Group,n=6,m=3;for(let i=0;i<n;i++)for(let j=0;j<m;j++)g.add(at(rect(w0/n-.02,h/m-.02,C[(i+j*2)%C.length],.03,.02),-w0/2+(i+.5)*w0/n,j*h/m,0));return g};
const plant=(c='#7f9f74')=>G(at(ext(shp([[-.22,0],[-.3,.42],[.3,.42],[.22,0]]),'#b4623f',.2)),at(leafy(.75,c),0,.4,.08),at(leafy(.6,c),-.1,.4,.05,.35),at(leafy(.6,c),.1,.4,.05,-.35));
// S0 hook: dollhouse, five rooms light up
spread('hook',page((x,W,H)=>{bands('#26305e','#3b4478','#6b5c8c','#c98a8c')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<40;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.5,2+h1(i+9)*3,0,7);x.fill()}},'#3b4478'),'#7d7488',add=>{
 add(.5,ridge([.9,1.2,1.0,1.1,1.0,1.25,.9],'#4b4678'),0,0);
 const H=new T.Group;H.add(rect(3.5,2.75,'#f1dfbb',.1,.02),at(ext(shp([[-2.05,0],[0,1.3],[2.05,0]]),'#b4513f',.32),0,2.75,-.02),at(circ(.22,'#ffe0a0',.03,glow('#ffdc8a')),0,3.2,.3),at(rect(.34,.75,'#a4513f',.2),1.15,3.05,-.1));
 const R=[[-1.13,1.45,1.05,1.15],[0,1.45,1.05,1.15],[1.13,1.45,1.05,1.15],[-.84,.12,1.62,1.18],[.84,.12,1.62,1.18]],C=['#f3b9a4','#ffd98a','#a9d3cf','#ffc77a','#d9b6dd'];
 const M=R.map(([x,y,w0,h],i)=>{const m=new T.MeshBasicMaterial({color:'#463f66',side:T.DoubleSide,fog:false});H.add(at(ext(shp([[-w0/2,0],[w0/2,0],[w0/2,h],[-w0/2,h]]),'#fff',.02,m),x,y,.1));return[m,C[i]]});
 const dk='#5a3b4c';
 H.add(at(G(rect(.62,.22,dk,.06,.03),at(rect(.08,.42,dk,.05),-.32,0),at(rect(.24,.12,'#fbf3e4',.05,.03),-.17,.22)),-1.13,1.45,.13),
  at(G(at(rect(.5,.26,dk,.06,.08),0,.08),at(rect(.1,.3,dk,.07,.04),-.3,.05),at(rect(.1,.3,dk,.07,.04),.3,.05),at(rect(.54,.2,dk,.04,.05),0,.28,-.0)),0,1.45,.13),
  at(G(rect(.55,.2,dk,.06,.03),at(star(.1,'#fff',glow('#fff3cf')),-.2,.8),at(star(.08,'#fff',glow('#fff3cf')),.15,.88)),1.13,1.45,.13),
  at(G(at(rect(.95,.07,dk,.08,.01),0,.44),at(rect(.07,.45,dk,.05),-.38,0),at(rect(.07,.45,dk,.05),.38,0),at(ext(shp([[-.2,0],[-.22,.12],[0,.2],[.22,.12],[.2,0]]),'#a8683c',.06),0,.51,.02)),-.84,.12,.13),
  at(G(rect(.5,.95,'#7a3f4c',.06,.02),at(circ(.04,'#f0cd74',.03),.16,.45,.06),at(circ(.12,'#5f8a50',.03),0,.68,.06),at(circ(.06,'#f1dfbb',.035),0,.68,.06)),.84,.12,.13));
 [[-1.7,0],[1.7,0]].forEach(([x])=>H.add(at(rect(.1,2.75,'#d8c094',.06),x,0,.1)));
 add(1.5,H,0,.02,(o,t)=>{o.position.y=.38;M.forEach(([m,c],i)=>m.color.set('#463f66').lerp(new T.Color(c),io((t-.05-[3,4,1,2,0].indexOf(i)*.38)/.3)))});
 add(1.9,olive(1.7,'#4f7a62','#6a9474'),-2.02,.1,(o,t)=>{o.rotation.z=Math.sin(t*1.4)*.015});add(1.9,olive(1.6,'#4f7a62','#6a9474'),2.05,.12);
 add(2.4,ridge([.5,.42,.4,.4,.4,.42,.5],'#6f8a72'),0,.12);add(3.3,leafy(.5,'#87a07a'),-1.6,.3);add(3.3,leafy(.5,'#87a07a'),1.6,.32)});
// S1 front door
{const c=cue(1,'going')-.45;spread('door',page((x,W,H)=>{bands('#f7d9a8','#f1b98c','#cf8a80')(x,W,H)},'#f1b98c'),'#b98d7a',add=>{
 const hs=G(rect(4.5,4.0,'#e9d6b8',.1,.01));for(let i=0;i<13;i++)hs.add(at(rect(4.5,.03,'#d2bb98',.02,.005),0,.3+i*.29,.1));add(.5,hs,0,0);
 const m=glow('#ffd98a');add(1.0,G(at(rect(1.62,2.75,'#fbf3e4',.12,.02),0,0),at(ext(shp([[-.64,0],[.64,0],[.64,2.55],[-.64,2.55]]),'#fff',.01,m),0,0,.125),at(ext(shp([[-1.1,0],[0,.55],[1.1,0]]),'#b4513f',.3),0,2.75)),0,.06,o=>{o.position.y=.95});
 const hl=halo(2.8,3.6,'#ffc25e');add(1.9,hl,0,0,(o,t)=>{o.position.y=2.2;hl.m.opacity=.55*io((t-c)/.7)});
 const d=G(at(rect(1.28,2.55,'#7a3f4c',.08,.02),.64,0),at(rect(.42,.85,'#8f5260',.03,.02),.36,.25,.08),at(rect(.42,.85,'#8f5260',.03,.02),.92,.25,.08),at(rect(.42,.75,'#8f5260',.03,.02),.36,1.45,.08),at(rect(.42,.75,'#8f5260',.03,.02),.92,1.45,.08),at(circ(.07,'#f0cd74',.07),1.13,1.2,.08));
 const wr=new T.Group;for(let i=0;i<14;i++){const a=i*Math.PI/7;wr.add(at(circ(.115,['#5f8a50','#76a263'][i%2],.05),Math.cos(a)*.3,Math.sin(a)*.3,(i%2)*.02))}[[.2,-.24],[-.05,-.32],[.3,.05],[-.28,.12]].forEach(([x,y])=>wr.add(at(circ(.045,'#d9483b',.03),x,y,.075)));wr.add(at(ext(shp([[0,0],[-.2,.12],[-.2,-.12]]),'#d9a441',.03),0,-.3,.08),at(ext(shp([[0,0],[.2,.12],[.2,-.12]]),'#d9a441',.03),0,-.3,.08));d.add(at(wr,.64,1.75,.12));
 add(1.15,G(at(d,-.64,0)),0,.08,(o,t)=>{o.position.y=.95;d.rotation.y=-1.25*io((t-c)/.8)});
 [-1,1].forEach(s=>{add(1.7,G(rect(.24,3.0,'#fbf3e4',.2,.02),at(rect(.36,.16,'#e4d2b0',.28,.02),0,0,-.03),at(rect(.36,.16,'#e4d2b0',.28,.02),0,2.9,-.03)),s*1.85,.1,o=>{o.position.y=.95});
  add(1.35,G(at(rect(.26,.44,'#4a3a40',.12,.03)),at(rect(.17,.3,'#ffdf9a',.02,.02,),0,.07,.12),at(ext(shp([[-.2,0],[0,.18],[.2,0]]),'#4a3a40',.14),0,.44)),s*1.18,.14,o=>{o.position.y=2.55})});
 add(1.6,rect(4.4,.3,'#d2bb98',.3,.02),0,.1,o=>{o.position.y=3.9});
 add(2.2,rect(4.4,.98,'#c7ab8c',.4,.02),0,.12);add(2.3,G(rect(1.3,.1,'#8a5f4a',.35,.03)),0,.16,o=>{o.position.y=.98});
 add(2.35,plant(),-1.5,.2,o=>{o.position.y=.98});add(2.35,plant('#8fae74'),1.5,.24,o=>{o.position.y=.98})})}
// S2 kitchen
{const b=cue(2,'bread')-.6;spread('kitchen',wallp('#cfe3d6','#c3dacb'),'#a9764e',add=>{
 floor(add,'#b98055','#94603c');
 add(.5,G(win(1.5,1.55,'#a9dcea'),at(curt(1,1.75,'#e9a69a'),-.88,-.08,.1),at(curt(-1,1.75,'#e9a69a'),.88,-.08,.1),at(rect(2.0,.08,'#8a5736',.12,.03),0,1.64,.08)),-.75,.04,o=>{o.position.y=2.3});
 const sh=G(rect(1.35,.09,'#8a5736',.3,.01));[-.42,0,.42].forEach((x,i)=>sh.add(at(circ(.2,'#fbf3e4',.03),x,.29,.1),at(circ(.12,['#4f7ea3','#c4513f','#d9a441'][i],.01),x,.29,.135)));sh.add(at(rect(1.35,.09,'#8a5736',.3,.01),0,.75));['#c4513f','#d9a441','#5f8a50'].forEach((q,i)=>sh.add(at(rect(.24,.32,q,.16,.05),-.4+i*.4,.84,.06),at(rect(.18,.07,'#8a6246',.12,.02),-.4+i*.4,1.16,.08)));add(.5,sh,1.4,.08,o=>{o.position.y=2.35});
 add(1.6,G(at(rect(3.7,.17,'#c98f5c',.9,.02),0,.42),at(rect(.17,.45,'#a56f47',.15),-1.55,0,.6),at(rect(.17,.45,'#a56f47',.15),1.55,0,.6),at(ext(shp([[-1.05,.6],[1.05,.6],[1.05,.36],[.7,.24],[.35,.36],[0,.24],[-.35,.36],[-.7,.24],[-1.05,.36]]),'#fbf3e4',.02),0,0,.91)),0,.14,o=>{o.position.y=1.0});
 const lf=new T.Shape;lf.moveTo(-.85,0);lf.bezierCurveTo(-1.05,.5,-.6,.72,0,.72);lf.bezierCurveTo(.6,.72,1.05,.5,.85,0);
 const hl=halo(3.2,2.4,'#ffdc8a');add(1.5,hl,0,0,(o,t)=>{o.position.y=2.1;hl.m.opacity=.7*io((t-b)/.5)});
 add(2.05,G(at(el(1.05,.1,'#8a5736',.2),0,0),ext(lf,'#c98a4a',.32),...[-.45,-.12,.21,.5].map(x=>at(rect(.09,.34,'#f0cd94',.02,.04),x,.3,.32,-.35))),0,.2,(o,t)=>{o.position.y=1.72;o.scale.setScalar(1+.1*Math.sin(Math.PI*cl((t-b)/.6)))});
 [-.4,0,.4].forEach((x,i)=>{const s=new T.Shape;s.moveTo(-.04,0);s.bezierCurveTo(.16,.25,-.2,.45,.04,.8);s.bezierCurveTo(-.08,.45,.26,.25,.04,0);const m=new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});add(2.0,ext(s,'#fff',.01,m),x,0,(o,t)=>{const u=((t*.55+i*.33)%1);o.position.y=2.4+u*.55;m.opacity=.75*Math.sin(Math.PI*u)*io((t-b)/.4)})});
 const jg=new T.Shape;jg.moveTo(-.22,0);jg.bezierCurveTo(-.36,.3,-.2,.5,-.2,.75);jg.lineTo(.26,.8);jg.bezierCurveTo(.2,.5,.36,.3,.22,0);add(2.0,G(ext(jg,'#4f7ea3',.18),at(rect(.4,.05,'#cfe0ea',.02,.01),0,.4,.18)),-1.4,.24,o=>{o.position.y=1.6});
 [1.25,1.62].forEach((x,i)=>add(2.05,G(rect(.26,.3,'#e08a72',.15,.05),at(rect(.26,.05,'#fbe4d4',.02,.01),0,.2,.15)),x,.26+i*.03,o=>{o.position.y=1.6}))})}
// S3 living room
{const c=cue(3,'house')-.3;spread('living',wallp('#6f8f94','#67878c'),'#7a5442',add=>{
 floor(add,'#8f6248','#6f4733');
 [[-1.55,3.05,.7,.85,'#d9a441','#efe3cc'],[-.72,3.2,.62,.62,'#8a5736','#f6ead2'],[.1,3.0,.75,.95,'#d9a441','#e6dcc6']].forEach(([x,y,w0,h,q,p],i)=>add(.45,G(rect(w0,h,q,.06,.02),at(rect(w0-.16,h-.16,p,.02,.01),0,.08,.06)),x,.04+i*.03,o=>{o.position.y=y}));
 const bs=G(rect(1.15,2.6,'#7f4c30',.25,.02));[.1,.92,1.74].forEach((y,j)=>{bs.add(at(rect(1.0,.72,'#5a3524',.02,.01),0,y,.25));let x=-.44;for(let i=0;i<7;i++){const w0=.09+h1(i+j*9)*.05,h=.42+h1(i+j*5+2)*.2;bs.add(at(rect(w0,h,['#c4513f','#d9a441','#4f7ea3','#5f8a50','#e6c79a','#7a4a67'][(i+j*2)%6],.1,.01),x+w0/2,y,.27));x+=w0+.02}});add(.9,bs,1.55,.08,o=>{o.position.y=1.0});
 const hl=halo(3.6,3.6,'#ffcf73');add(1.35,hl,-1.5,0,(o,t)=>{o.position.y=2.75;hl.m.opacity=.95*io((t-c)/.35)});
 const m=new T.MeshBasicMaterial({color:'#a08e78',side:T.DoubleSide,fog:false});add(1.45,G(at(rect(.07,1.65,'#d9a441',.06,.01)),at(el(.28,.07,'#b98a33',.1),0,.05),at(ext(shp([[-.45,0],[-.25,.55],[.25,.55],[.45,0]]),'#fff',.1,m),0,1.55)),-1.78,.1,(o,t)=>{o.position.y=1.0;m.color.set('#a08e78').lerp(new T.Color('#ffe7a8'),io((t-c)/.3))});
 const sf='#c4674f',s2='#d67c62';add(1.75,G(at(rect(2.5,1.05,sf,.25,.18),0,.25),at(rect(1.12,.38,s2,.6,.08),-.58,.32,.15),at(rect(1.12,.38,s2,.6,.08),.58,.32,.15),at(rect(.36,.85,sf,.75,.14),-1.32,.12),at(rect(.36,.85,sf,.75,.14),1.32,.12),at(rect(.1,.14,'#5a3524',.1),-1.2,0,.5),at(rect(.1,.14,'#5a3524',.1),1.2,0,.5),at(rect(.5,.48,'#f0cd74',.14,.08),-.75,.66,.3,.18),at(rect(.5,.48,'#75a09a',.14,.08),.78,.66,.3,-.15)),0,.16,o=>{o.position.y=1.0;o.scale.setScalar(1.05)});
 add(2.9,plant(),2.0,.28)})}
// S4 their room
{const c=cue(4,'peace')-.35;spread('kids',wallp('#f3d9b8','#efd0ab'),'#b98a68',add=>{
 floor(add,'#c79a72','#a5774f');
 const hl=halo(4.4,2.8,'#fff0b0');add(.7,hl,0,0,(o,t)=>{o.position.y=3.4;hl.m.opacity=.7*io((t-c)/.6)});
 [[-1.85,3.3,.2],[-1.25,2.75,.24],[-.6,3.45,.28],[.1,2.95,.24],[.75,3.4,.28],[1.35,2.85,.22],[1.9,3.35,.2]].forEach(([x,y,r],i)=>{const m=new T.MeshBasicMaterial({color:'#e6b85a',side:T.DoubleSide,fog:false});const s=star(r,'#fff',m);add(.8+i%3*.12,G(at(rect(.018,4.6-y,'#a5774f',.01,.004),0,0,-.02),s),x,.02+i*.03,(o,t)=>{o.position.y=y;const k=io((t-c-i*.07)/.3);m.color.set('#d29b52').lerp(new T.Color('#fff2b4'),k);s.scale.setScalar(1+.2*k+.05*Math.sin(t*4+i)*k);s.rotation.z=Math.sin(t*2+i)*.15})});
 const Q=['#7fa8a0','#f0cd74','#e08a72','#fbf3e4'];
 add(1.7,G(at(rect(.16,1.45,'#fbf3e4',.12,.05),-1.35,0),at(rect(.16,.95,'#fbf3e4',.12,.05),1.35,0),at(rect(2.6,.7,'#fbf3e4',.7,.03),0,.1,.05),at(rect(2.6,.35,'#e8dcc4',.6,.1),0,.72,.05),at(quilt(1.8,.78,Q),.4,.2,.78),at(rect(.68,.36,'#ffffff',.3,.12),-.9,.98,.2),at(rect(.12,1.05,'#fbf3e4',.7,.03),-1.35,.25)),-.25,.12,o=>{o.position.y=1.0});
 const lm=G(...[[-.24,.3,.17],[0,.36,.21],[.22,.3,.18],[-.08,.2,.17],[.12,.2,.17]].map(([x,y,r],i)=>at(circ(r,i%2?'#fffaf0':'#f3ebdb',.1),x,y,i*.005)),at(rect(.07,.16,'#5a4640',.07),-.15,-.08),at(rect(.07,.16,'#5a4640',.07),.13,-.08),at(el(.11,.14,'#5a4640',.07),.4,.42,.07,.3),at(el(.09,.045,'#5a4640',.03),.3,.5,.06,.5),at(circ(.018,'#fff',.01),.43,.46,.145));
 add(2.2,lm,.1,.2,(o,t)=>{o.position.y=2.18;o.rotation.z=.04*Math.sin(t*2);o.scale.setScalar(1.15)});
 add(1.2,G(rect(1.0,2.35,'#a5673f',.1,.02),at(rect(.68,.85,'#b97a4e',.03,.02),0,.2,.1),at(rect(.68,.85,'#b97a4e',.03,.02),0,1.25,.1),at(circ(.06,'#f0cd74',.06),-.36,1.1,.1)),1.8,.08,o=>{o.position.y=.98});
 add(2.35,G(rect(.72,.62,'#7a4a67',.25,.06),at(rect(.28,.07,'#5a3449',.08,.02),0,.7,.08),at(rect(.06,.12,'#5a3449',.08,.01),-.11,.6,.08),at(rect(.06,.12,'#5a3449',.08,.01),.11,.6,.08),at(rect(.07,.62,'#d9a441',.02,.01),-.2,0,.25),at(rect(.07,.62,'#d9a441',.02,.01),.2,0,.25)),1.72,.26,o=>{o.position.y=1.0})})}
// S5 bedroom at night
{const c=cue(5,'sleep')-.6;spread('bed',wallp('#3a4576','#354070'),'#4d4468',add=>{
 floor(add,'#5d4a66','#453750');
 const moon=(()=>{const s=new T.Shape;s.absarc(0,0,.34,.6,Math.PI*2-.6,false);s.quadraticCurveTo(-.05,0,Math.cos(.6)*.34,Math.sin(.6)*.34);return ext(s,'#fbf0cf',.03,glow('#fdf0c4'))})();
 const mh=halo(2.6,2.6,'#cfd8ff');add(.65,mh,-.95,0,(o,t)=>{o.position.y=3.35;mh.m.opacity=.35+.4*io((t-c)/.8)});
 add(.5,G(win(1.55,1.65,'#1b2450','#d8d3e6'),at(moon,.34,1.15,.1,.3),...[[-.45,1.25],[-.3,.6],[.3,.4],[-.55,.35],[.55,.65]].map(([x,y])=>at(star(.06,'#fff',glow('#ffe9a8')),x,y,.1)),at(curt(1,1.85,'#8a7ab0'),-.95,-.1,.12),at(curt(-1,1.85,'#8a7ab0'),.95,-.1,.12),at(rect(2.15,.08,'#c9a45a',.14,.03),0,1.74,.08)),-.95,.03,o=>{o.position.y=2.35});
 const hs=new T.Shape;hs.moveTo(-1.35,0);hs.lineTo(-1.35,1.35);hs.quadraticCurveTo(0,2.0,1.35,1.35);hs.lineTo(1.35,0);
 add(1.5,G(ext(hs,'#8a5a48',.12),at(rect(2.55,.62,'#efe6f2',.8,.05),0,.2,.12),at(rect(.95,.42,'#ffffff',.25,.14),-.6,.75,.2),at(rect(.95,.42,'#ffffff',.25,.14),.6,.75,.2),at(quilt(2.55,.72,['#7f8fc4','#a99ad0','#d8cdea','#6a78b0']),0,.12,.94)),-.4,.1,o=>{o.position.y=.98;o.scale.setScalar(1.04)});
 const lh=halo(3.0,3.0,'#ffc05e');add(2.0,lh,1.62,0,(o,t)=>{o.position.y=2.55;lh.m.opacity=.95-.8*io((t-c)/1.0)});
 const m=new T.MeshBasicMaterial({color:'#ffe7a8',side:T.DoubleSide,fog:false});add(1.8,G(rect(.8,.72,'#7a4f40',.4,.03),at(rect(.6,.24,'#8f6250',.03,.02),0,.36,.4),at(circ(.04,'#f0cd74',.03),0,.48,.43),at(rect(.09,.45,'#d9a441',.08,.01),0,.72,.15),at(el(.2,.05,'#b98a33',.1),0,.76,.15),at(ext(shp([[-.38,0],[-.22,.48],[.22,.48],[.38,0]]),'#fff',.1,m),0,1.12,.12)),1.62,.14,(o,t)=>{o.position.y=.98;m.color.set('#ffe7a8').lerp(new T.Color('#7a6a78'),io((t-c)/1.0))})})}
