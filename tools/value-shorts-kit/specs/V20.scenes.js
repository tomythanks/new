// V20 The Bible Starts and Ends With the Same Tree. 7 scenes.
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const gtex=(()=>{const [c,x]=cv(256,256),g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const halo=(w,h,c)=>{const m=new T.MeshBasicMaterial({map:gtex,color:c,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.m=m;return o};
const pop=(o,k)=>{o.scale.setScalar(Math.max(k,.001));o.visible=k>.02};
const burst=(a,b,r1,r2,n=24,cy=.45)=>page((x,W,H)=>{grad(a,b)(x,W,H);x.translate(W/2,H*cy);for(let i=0;i<n;i++){x.rotate(2*Math.PI/n);x.fillStyle=i%2?r1:r2;x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1400);x.lineTo(90,-1400);x.fill()}},b);
const leafS=(r,c,m)=>{const s=new T.Shape;s.moveTo(0,-r);s.quadraticCurveTo(r*.75,0,0,r);s.quadraticCurveTo(-r*.75,0,0,-r);return ext(s,c,.025,m)};
// the tree of life: round crown, wide trunk, gold fruit
const life=(h,C=['#4f8a52','#66a05c','#86b970'],fr='#f0b93a')=>{const g=new T.Group,s=new T.Shape;s.moveTo(-.2*h,0);s.bezierCurveTo(-.07*h,.1*h,-.08*h,.28*h,-.25*h,.5*h);s.lineTo(-.12*h,.52*h);s.lineTo(0,.4*h);s.lineTo(.12*h,.52*h);s.lineTo(.25*h,.5*h);s.bezierCurveTo(.08*h,.28*h,.07*h,.1*h,.2*h,0);g.add(ext(s,'#8a6040',.09));
 [[0,.66,.27,0],[-.29,.6,.19,1],[.29,.6,.19,1],[-.2,.79,.19,2],[.2,.79,.19,1],[0,.86,.18,2],[-.08,.63,.17,1],[.12,.68,.15,2]].forEach(([x,y,r,c],i)=>g.add(at(circ(r*h,C[c],.05),x*h,y*h,.03+i*.03)));
 g.fr=[];[[-.33,.6],[-.2,.8],[0,.9],[.2,.78],[.33,.6],[-.1,.68],[.1,.64],[-.02,.76],[.22,.63],[-.22,.62]].forEach(([x,y])=>{const f=G(circ(.036*h,fr,.04),at(circ(.012*h,'#fff3cf',.01),-.01*h,.012*h,.042));f.position.set(x*h,y*h,.31);g.fr.push(f);g.add(f)});return g};
const fall=(add,n,cs,T0,o0={})=>{for(let i=0;i<n;i++){const a=(h1(i+3)-.5)*(o0.w??3.6),v=.55+h1(i+7)*.35,ph=h1(i+17)*3.2,y0=o0.y??3.6,o=leafS(.085+h1(i)*.05,cs[i%cs.length]);add((o0.d??2.4)+h1(i+5)*.9,G(o),0,0,(q,t)=>{const u=t-T0-ph*.5;q.visible=u>0;const m=(u*v)%(y0-.2);q.position.set(a+Math.sin(u*1.7+i)*.28,y0-m,0);o.rotation.z=u*1.6+i;o.rotation.y=u*2+i})}};
// S0 hook
spread('hook',burst('#f6e2b8','#fbf3e2','rgba(201,152,60,.28)','rgba(255,255,255,.35)'),'#e8c7b8',add=>{
 add(.8,ridge([.5,.75,.95,1.0,.95,.75,.5],'#a9c08a'),0,0);
 const tr=life(3.7);add(1.4,tr,0,.04,(o,t)=>{o.position.y=.35;o.rotation.z=Math.sin(t*1.3)*.012});
 add(1.9,ridge([.35,.45,.5,.5,.5,.45,.35],'#8fae74'),0,.08);
 const L=(s,c)=>card(.68,.92,(x,a,b)=>{x.strokeStyle='#f0d595';x.lineWidth=6;x.strokeRect(11,11,a-22,b-22);x.fillStyle='#fdf3dd';x.textAlign='center';x.textBaseline='middle';fit(x,s,'Cor',b*.82,a*.72);x.fillText(s,a/2,b*.55)},{bg:c});
 [['B','#7a4a67',-1.72],['I','#37477f',-.98],['B','#b4513f',.62],['L','#a87a28',1.32],['E','#5c7a58',2.0]].forEach(([s,c,x],i)=>add(2.3,G(at(L(s,c),0,.62),at(rect(.05,.7,'#9b7350',.03),0,0,-.04)),x*.95,.1+i*.05,(o,t)=>{o.rotation.z=Math.sin(t*2+i*1.3)*.025}));
 fall(add,9,['#66a05c','#86b970','#f0b93a'],-1.5,{d:2.5});
 add(3.6,leafy(.5,'#87a07a'),-2.1,.4);add(3.6,leafy(.5,'#9bb08a'),2.1,.45)});
// S1 garden
{const c=cue(1,'tree')-.35;spread('garden',page(bands('#9fd3d6','#bfe3d0','#e2efc4','#f9e7b4'),'#bfe3d0'),'#86b276',add=>{
 add(.3,cloud(1.3,'#ffffff'),-1.45,0,(o,t)=>{o.position.y=3.6;o.position.x=-1.45+Math.sin(t*.8)*.08});
 add(.55,ridge([1.9,2.3,2.0,1.8,2.0,2.4,2.1],'#9fcaa2'),0,.03);
 [[-2.0,2.4,'#4b8a63'],[-1.55,2.0,'#5b9a70'],[1.6,2.0,'#5b9a70'],[2.0,2.5,'#4b8a63']].forEach(([x,h,q],i)=>add(.9,cypress(h,q),x,.05+i*.02,o=>{o.position.y=.4}));
 const hl=halo(4.6,4.2,'#ffd46a');add(1.1,hl,0,0,(o,t)=>{o.position.y=2.75;hl.m.opacity=.75*io((t-c)/.7)*(1+.05*Math.sin(t*3))});
 add(1.45,ridge([.9,1.05,1.15,1.2,1.15,1.05,.9],'#7fb473'),0,.1);
 const tr=life(2.75);add(1.7,tr,0,.12,(o,t)=>{o.position.y=1.0;o.rotation.z=Math.sin(t*1.2)*.012;tr.fr.forEach((f,i)=>pop(f,back((t-c-i*.07)/.3)))});
 const rv=new T.Shape;rv.moveTo(-2.3,.95);rv.bezierCurveTo(-1.2,1.02,-.9,.72,0,.78);rv.bezierCurveTo(1,.84,1.4,1.0,2.3,.9);rv.lineTo(2.3,0);rv.lineTo(-2.3,0);add(2.2,ext(rv,'#62b1c4',.05),0,.18);
 [0,1].forEach(i=>add(2.3+i*.1,waveS(.66-i*.16,.06,5,i,['#8accd6','#b9e4e4'][i],2.25),0,.2,(o,t)=>{o.position.x=Math.sin(t*1.7+i*2)*.09}));
 [[-2.0,'#e08a82'],[-1.55,'#f4c25a'],[1.55,'#fbf3e4'],[2.0,'#c97fa8']].forEach(([x,q],i)=>add(2.95,G(at(rect(.03,.75,'#5f8a50',.03,.01)),at(flower(.23,q),0,.82,.02)),x,.28+i*.04,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.05}))})}
// S2 juniper in the desert
{const e=cue(2,'eat')-.45;spread('juniper',page(bands('#f8d9a0','#f3b987','#dd8b70','#a8646c'),'#f3b987'),'#d6a874',add=>{
 add(.25,G(at(rays(18,.62,1.05,'#fbe0a0'),0,0,-.03),circ(.54,'#fff3cf',.05)),1.35,0,(o,t)=>{o.position.y=3.45;o.children[0].rotation.z=t*.1});
 add(.55,ridge([1.9,2.3,1.9,1.6,1.9,2.2,1.8],'#c67d6c'),0,.03);add(.95,ridge([1.5,1.3,1.5,1.7,1.5,1.3,1.6],'#dda071'),0,.06);
 add(1.4,ridge([1.0,1.05,1.1,1.1,1.1,1.05,1.0],'#e8bd85'),0,.1);
 const J=new T.Group,st=(x0,x1,h)=>{const s=new T.Shape;s.moveTo(x0-.06,0);s.quadraticCurveTo(x0,h*.5,x1-.03,h);s.lineTo(x1+.03,h);s.quadraticCurveTo(x0+.1,h*.5,x0+.07,0);return ext(s,'#7c5a42',.06)};
 J.add(st(-.12,-1.0,1.15),st(0,-.3,1.4),st(.08,.45,1.4),st(.16,1.05,1.1));
 [[-1.05,1.2,.42],[-.45,1.5,.5],[.35,1.55,.5],[1.05,1.2,.42],[-.75,1.55,.36],[0,1.75,.42],[.75,1.55,.36]].forEach(([x,y,r],i)=>{J.add(at(el(r*1.18,r*.78,['#5f7f5c','#76956a','#8ba878'][i%3],.06),x,y,.05+i*.03));for(let k=0;k<5;k++){const a=.5+k*.53;J.add(at(ext(shp([[-.05,0],[0,.3],[.05,0]]),['#76956a','#8ba878','#9db888'][i%3],.02),x+Math.cos(a)*r*1.0,y+Math.sin(a)*r*.62,.07+i*.03,a-Math.PI/2))}});
 add(1.75,J,-.1,.14,(o,t)=>{o.position.y=1.02;o.rotation.z=Math.sin(t*1.4)*.012});
 const hl=halo(2.6,1.7,'#ffdf8a');add(2.0,hl,.1,0,(o,t)=>{o.position.y=1.45;hl.m.opacity=.75*io((t-e)/.5)});
 const br=G(el(.42,.2,'#c98a4a',.18),at(el(.34,.13,'#e0a862',.03),0,.03,.18),...[-.16,0,.16].map(x=>at(rect(.04,.18,'#a86b32',.015,.01),x,-.03,.215,-.3)));
 add(2.2,G(br),-.42,0,(o,t)=>{const k=back((t-e)/.4);o.position.y=1.4;pop(o,k*1.15)});
 const js=new T.Shape;js.moveTo(-.17,0);js.bezierCurveTo(-.42,.2,-.36,.6,-.14,.7);js.lineTo(-.18,.86);js.lineTo(.18,.86);js.lineTo(.14,.7);js.bezierCurveTo(.36,.6,.42,.2,.17,0);
 add(2.2,G(ext(js,'#b5623f',.16),at(rect(.52,.05,'#e8b27a',.02,.01),0,.42,.16),at(el(.15,.04,'#6cb8c4',.02),0,.86,.1)),.5,0,(o,t)=>{const k=back((t-e-.22)/.4);o.position.y=1.2;pop(o,k*1.05)});
 add(2.6,ridge([1.0,1.0,1.05,1.08,1.05,1.0,1.0],'#edc994'),0,.2);
 add(3.05,leafy(.6,'#a39a62'),-2.05,.34);add(3.05,leafy(.5,'#a39a62'),2.05,.36)})}
// S3 sycomore in the town
{const c=cue(3,'climbs')-.2;spread('sycomore',page(bands('#8fc7de','#b3dbe3','#d8ecdf','#f6ead0'),'#b3dbe3'),'#d9c09a',add=>{
 add(.3,cloud(1.2,'#ffffff'),1.5,0,(o,t)=>{o.position.y=3.8+Math.sin(t)*.03});
 const hs=(w0,h,q,r)=>{const g=G(rect(w0,h,q,.18,.02),at(rect(w0+.14,.13,r,.26,.02),0,h,-.02),at(rect(.3,.55,'#7a4a34',.03,.04),0,0,.18));[-.3,.3].forEach(x=>g.add(at(rect(.18,.26,'#5a6f86',.02,.06),x*w0*.95,h*.62,.18)));return g};
 add(.6,hs(1.25,2.5,'#e6c79a','#b5774e'),-1.65,.03,o=>{o.position.y=.6});add(.6,hs(1.25,2.7,'#edd5ad','#b5774e'),1.65,.05,o=>{o.position.y=.6});add(.5,hs(1.3,2.1,'#dcb788','#a5683f'),0,.02,o=>{o.position.y=.6});
 add(1.2,ridge([.95,1.0,1.02,1.05,1.02,1.0,.95],'#cfae80'),0,.08);
 const g=new T.Group,s=new T.Shape;s.moveTo(-.42,0);s.bezierCurveTo(-.2,.3,-.24,.9,-.75,1.45);s.lineTo(-.5,1.5);s.lineTo(-.05,1.1);s.lineTo(.5,1.6);s.lineTo(.75,1.45);s.bezierCurveTo(.26,.9,.24,.3,.45,0);g.add(ext(s,'#8d6a4c',.1));
 [[-.95,1.65,.48,0],[.95,1.65,.48,1],[-.55,2.15,.5,2],[.55,2.15,.5,0],[0,2.45,.5,1],[-1.35,1.9,.33,1],[1.35,1.9,.33,2]].forEach(([x,y,r,q],i)=>g.add(at(circ(r,['#5c8f55','#74a663','#8fbb74'][q],.05),x,y,-.12+i*.03)));
 g.add(at(circ(.62,'#4d7f48',.05),0,1.78,-.16));
 const rg=[];for(let i=0;i<8;i++){const m=glow(i%2?'#ffe08a':'#ffd05e');const r=ext(shp([[-.34,-.035],[.34,.03],[.34,.1],[-.34,.045]]),'#ffd05e',.05,m);const q=G(r);q.position.set((i%2?.07:-.07),.16+i*.3,.2);rg.push(q);g.add(q)}
 add(1.8,g,0,.12,(o,t)=>{o.position.y=.98;rg.forEach((q,i)=>pop(q,back((t-c-i*.13)/.25)))});
 const hl=halo(2.2,1.6,'#ffe08a');add(2.05,hl,0,0,(o,t)=>{o.position.y=3.5;hl.m.opacity=.7*io((t-c-1.0)/.5)});
 add(2.5,ridge([.95,.98,1.0,1.0,1.0,.98,.95],'#e0c496'),0,.2);
 add(3.05,leafy(.6,'#7fa070'),-2.05,.34);add(3.05,leafy(.6,'#7fa070'),2.05,.36)})}
// S4 fig tree, bench and scroll
{const c=cue(4,'saw')-.35;spread('fig',page(bands('#f4e3a8','#d9dc9a','#b3c988','#8fb27c'),'#d9dc9a'),'#9fb673',add=>{
 add(.5,ridge([2.0,2.4,2.1,1.9,2.2,2.5,2.1],'#a4bf84'),0,.03);
 add(1.0,ridge([1.0,1.1,1.1,1.1,1.1,1.1,1.0],'#88aa6a'),0,.06);
 const fl=(r,q)=>{const s=new T.Shape;s.moveTo(0,-r*.9);s.bezierCurveTo(-r*.7,-r*.9,-r*1.1,-r*.3,-r*.8,r*.1);s.quadraticCurveTo(-r*.5,-r*.05,-r*.42,.0);s.bezierCurveTo(-r*.5,r*.9,-r*.1,r,0,r);s.bezierCurveTo(r*.1,r,r*.5,r*.9,r*.42,0);s.quadraticCurveTo(r*.5,-r*.05,r*.8,r*.1);s.bezierCurveTo(r*1.1,-r*.3,r*.7,-r*.9,0,-r*.9);return G(ext(s,q,.03),at(rect(.018,r*1.5,'#d4e0a4',.01,.005),0,-r*.8,.03))};
 const g=new T.Group,s=new T.Shape;s.moveTo(-1.15,0);s.bezierCurveTo(-.95,.6,-1.1,1.2,-.6,1.9);s.lineTo(-.35,1.8);s.bezierCurveTo(-.75,1.2,-.6,.6,-.65,0);g.add(ext(s,'#8a7258',.1));
 [[-1.2,2.2,.55],[-.5,2.6,.62],[.35,2.65,.6],[1.15,2.4,.5],[-.1,2.15,.45],[.75,2.1,.42]].forEach(([x,y,r],i)=>g.add(at(circ(r,['#4f7d4a','#5f8f55'][i%2],.05),x,y,.02+i*.02)));
 for(let i=0;i<26;i++){const x=-1.6+h1(i+2)*3.1,y=1.95+h1(i+31)*1.1;g.add(at(fl(.2+h1(i)*.07,['#6f9f5c','#86b26a','#5b8c50'][i%3]),x,y,.17+(i%5)*.02,(h1(i+13)-.5)*1.6))}
 [[-1.0,1.8],[.1,1.8],[.8,1.85],[1.3,2.05]].forEach(([x,y])=>g.add(at(circ(.1,'#7a4a72',.06),x,y,.28)));
 add(1.6,g,0,.1,(o,t)=>{o.position.y=.9;o.rotation.z=Math.sin(t*1.3)*.01});
 const bm=[];[-.35,.15,.65].forEach((x,i)=>{const m=glow('#fff0a8',.0);m.transparent=true;m.depthWrite=false;m.opacity=0;m.blending=T.AdditiveBlending;bm.push(m);add(2.05+i*.03,ext(shp([[x-.12,3.0],[x+.12,3.0],[x+.75,1.0],[x+.25,1.0]]),'#fff',.004,m),0,0,(o,t)=>{m.opacity=.4*io((t-c-i*.12)/.5)*(1+.1*Math.sin(t*2+i))})});
 const hl=halo(2.2,1.5,'#ffe89a');add(2.15,hl,.65,0,(o,t)=>{o.position.y=1.75;hl.m.opacity=.65*io((t-c)/.6)});
 add(2.0,G(at(rect(1.7,.13,'#a56f47',.4,.03),0,.42),at(rect(.14,.45,'#7f4c30',.3,.02),-.62,0),at(rect(.14,.45,'#7f4c30',.3,.02),.62,0)),.65,.18,o=>{o.position.y=1.0});
 add(2.3,G(at(rect(.72,.5,'#fbf0d2',.04,.02)),at(rect(.1,.66,'#b98a33',.09,.04),-.4,-.08),at(rect(.1,.66,'#b98a33',.09,.04),.4,-.08),...[0,1,2,3].map(i=>at(rect(.5-(i%2)*.1,.03,'#9a8566',.01,.005),-(i%2)*.05,.38-i*.09,.045))),.65,.24,(o,t)=>{o.position.y=1.6;o.scale.setScalar(1.05+.05*io((t-c)/.5))});
 add(2.6,ridge([1.0,1.0,1.0,1.0,1.0,1.0,1.0],'#a9c482'),0,.24);
 add(3.05,G(at(rect(.03,.7,'#5f8a50',.03,.01)),at(flower(.2,'#fbf3e4'),0,.78,.02)),-2.05,.34);add(3.05,G(at(rect(.03,.7,'#5f8a50',.03,.01)),at(flower(.2,'#e8a08a'),0,.78,.02)),2.05,.36)})}
// S5 three empty crosses at dusk
{const c=cue(5,'sins')-.3;spread('cross',page(bands('#2c2a5a','#5b3f74','#a8597a','#ee9d74'),'#5b3f74'),'#5b4668',add=>{
 const hl=halo(4.6,4.4,'#ffb25e');add(.35,hl,0,0,(o,t)=>{o.position.y=2.7;hl.m.opacity=.45+.4*io((t-c)/.9)});
 const ry=rays(20,.5,1.5,'#ffd58a',glow('#ffcf80',.22));add(.45,G(ry),0,0,(o,t)=>{o.position.y=2.95;ry.rotation.z=t*.05;o.scale.setScalar(.6+.4*io((t-c+.2)/1.0))});
 add(.9,ridge([1.0,1.3,1.6,1.8,1.6,1.3,1.0],'#6b4470'),0,.03);
 const X=(h,q,m)=>{const f=(w,l)=>{const s=shp([[-w/2,0],[w/2,0],[w/2,l],[-w/2,l]]);return ext(s,q,.1,m)};return G(f(.17*h/2,h),at(f(1.1*h/2,.17*h/2),0,h*.66,0))};
 add(1.25,X(1.45,'#4a3052'),-1.35,.08,o=>{o.position.y=1.25});add(1.25,X(1.45,'#4a3052'),1.35,.1,o=>{o.position.y=1.25});
 const m=new T.MeshBasicMaterial({color:'#6a4358',side:T.DoubleSide,fog:false});add(1.3,X(2.25,'#fff',m),0,.05,(o,t)=>{o.position.y=1.5;m.color.set('#7a4c5a').lerp(new T.Color('#ffe7b0'),io((t-c)/.9))});
 add(1.7,ridge([.9,1.1,1.35,1.55,1.35,1.1,.9],'#523a62'),0,.12);add(2.3,ridge([1.0,.95,1.0,1.05,1.0,.95,1.0],'#443257'),0,.18);
 for(let i=0;i<9;i++)add(2.7,G(at(ext(shp([[-.02,0],[0,.35+h1(i)*.25],[.02,0]]),'#6f5478',.02))),-2.1+i*.525,.24,(o,t)=>{o.position.y=.75;o.rotation.z=Math.sin(t*1.8+i)*.08})})}
// S6 the same tree in the golden city
{const c=cue(6,'leaves')-.3;spread('city',page((x,W,H)=>{grad('#f3b98a','#f9d9a0','#fff2d0')(x,W,H);x.translate(W/2,H*.5);for(let i=0;i<28;i++){x.rotate(Math.PI/14);x.fillStyle='rgba(255,247,214,.5)';x.beginPath();x.moveTo(0,0);x.lineTo(-60,-1300);x.lineTo(60,-1300);x.fill()}},'#f9d9a0'),'#e9c98c',add=>{
 const tw=(h,w0,q,d)=>{const g=G(rect(w0,h,q,.1,.02));if(d){const s=new T.Shape;s.absarc(0,0,w0*.56,0,Math.PI);g.add(at(ext(s,'#d9a441',.1),0,h))}else g.add(at(ext(shp([[-w0*.6,0],[0,w0*1.1],[w0*.6,0]]),'#d9a441',.1),0,h));for(let k=0;k<3;k++)g.add(at(rect(w0*.26,.26,'#fff6d8',.02,.05),0,h*.4+k*.42,.1));return g};
 [[-1.95,2.9,.55,1],[-1.35,3.3,.5,0],[1.35,3.3,.5,0],[1.95,2.9,.55,1]].forEach(([x,h,w0,d],i)=>add(.45+(i%2)*.1,tw(h,w0,i%3?'#f3d488':'#eac373',d),x,.02+i*.02));
 const hl=halo(4.8,4.4,'#fff0b0');add(.95,hl,0,0,(o,t)=>{o.position.y=2.8;hl.m.opacity=.6+.2*io((t-c)/.6)});
 add(1.2,ridge([.95,1.05,1.1,1.15,1.1,1.05,.95],'#dcb35a'),0,.06);
 const tr=life(3.15,['#4f8f55','#69a860','#8cc077'],'#f5c23e');add(1.55,tr,0,.08,(o,t)=>{o.position.y=.95;o.rotation.z=Math.sin(t*1.2)*.012;tr.scale.setScalar(1+.04*io((t-c)/.5))});
 const rv=new T.Shape;rv.moveTo(-2.3,.9);rv.bezierCurveTo(-1.2,.98,-.9,.74,0,.78);rv.bezierCurveTo(1,.82,1.4,.98,2.3,.9);rv.lineTo(2.3,0);rv.lineTo(-2.3,0);add(2.15,ext(rv,'#6cc0cf',.05),0,.16);
 [0,1].forEach(i=>add(2.25+i*.1,waveS(.64-i*.16,.06,5,i,['#9bdbe0','#d3f2ee'][i],2.25),0,.18,(o,t)=>{o.position.x=Math.sin(t*1.7+i*2)*.09}));
 for(let i=0;i<22;i++){const lf=leafS(.12+h1(i)*.07,['#69a860','#8cc077','#4f8f55','#f5c23e'][i%4]),a=(h1(i+3)-.5)*1.8,b0=2.4+h1(i+9)*1.3,dx=(h1(i+21)-.5)*4.2;add(2.5+(i%5)*.25,G(lf),0,0,(o,t)=>{const u=t-c-h1(i+40)*1.6;o.visible=u>0;const k=Math.min(u/2.6,1);o.position.set(a+dx*k+Math.sin(u*2+i)*.12,b0-k*k*(b0-.9)-.0,0);lf.rotation.z=u*1.5+i;lf.rotation.y=Math.sin(u*2+i)*.8;lf.scale.setScalar(Math.min(1,u*4+.01))})}
 add(3.05,leafy(.6,'#87a86a'),-2.05,.34);add(3.05,leafy(.6,'#87a86a'),2.05,.36)})}
