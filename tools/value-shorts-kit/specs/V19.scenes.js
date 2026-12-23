// V19 The 6 Days of Creation Side by Side. 6 scenes.
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const gtex=(()=>{const [c,x]=cv(256,256),g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const halo=(w,h,c)=>{const m=new T.MeshBasicMaterial({map:gtex,color:c,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.m=m;return o};
const pop=(o,k)=>{o.scale.setScalar(Math.max(k,.001));o.visible=k>.02};
const badge=(n,c)=>card(.62,.62,(x,a,b)=>{x.strokeStyle='#f6e2b0';x.lineWidth=10;x.strokeRect(14,14,a-28,b-28);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fdf3dd';fit(x,String(n),'Cor',b*.8,a*.7);x.fillText(String(n),a/2,b*.54)},{bg:c});
const moonF=(r)=>{const s=new T.Shape;s.absarc(0,0,r,.6,Math.PI*2-.6,false);s.quadraticCurveTo(-r*.15,0,Math.cos(.6)*r,Math.sin(.6)*r);return ext(s,'#fbf0cf',.06,glow('#fdf0c4'))};
const sunF=(r)=>G(at(rays(18,r*1.12,r*1.8,'#fbd06a',glow('#f7c55a')),0,0,-.03),circ(r,'#ffe08a',.07,glow('#ffdc7e')));
const birdF=(c)=>{const wg=(sd)=>{const s=new T.Shape;s.moveTo(0,0);s.quadraticCurveTo(sd*.05,.5,sd*.5,.62);s.quadraticCurveTo(sd*.42,.2,sd*.2,-.02);return ext(s,c,.03)};const a=wg(-1),b=wg(1);const g=G(at(el(.3,.12,c,.07),0,0),at(circ(.1,c,.07),.3,.07),at(ext(shp([[0,-.04],[.14,0],[0,.05]]),'#e8a23a',.04),.38,.07,.01),at(ext(shp([[0,0],[-.3,.12],[-.3,-.1]]),c,.04),-.24,0),at(circ(.018,'#40302a',.01),.33,.1,.07),at(a,-.02,.02,-.02),at(b,.02,.02,.08));g.flap=t=>{const k=Math.sin(t*9);a.scale.y=.35+.65*k;b.scale.y=.35+.65*k};return g};
const fishF=(c,c2)=>G(el(.36,.2,c,.08),at(ext(shp([[0,0],[-.28,.2],[-.2,0],[-.28,-.2]]),c2,.05),-.28,0,.01),at(ext(shp([[-.1,0],[.05,.16],[.15,0]]),c2,.04),0,.14,.01),at(circ(.035,'#fff',.01),.2,.05,.08),at(circ(.018,'#40302a',.01),.205,.05,.092),at(rect(.03,.22,c2,.01,.01),.05,-.11,.08));
const legs=(xs,h,c,w0=.12)=>G(...xs.map((x,i)=>at(rect(w0,h,c,.08,.02),x,0,(i%2)*.08-.04)));
const sheepF=()=>G(legs([-.28,-.14,.18,.32],.34,'#5a4640',.08),at(G(...[[-.3,.42,.22],[0,.5,.27],[.3,.42,.22],[-.12,.34,.22],[.16,.34,.22],[-.34,.56,.14],[.28,.6,.15]].map(([x,y,r],i)=>at(circ(r,i%2?'#fffaf0':'#f3ebdb',.12),x,y,i*.004))),0,0),at(el(.13,.17,'#5a4640',.08),.52,.6,.08,.35),at(el(.1,.05,'#5a4640',.03),.42,.68,.06,.5),at(circ(.02,'#fff',.01),.55,.64,.165));
const lionF=()=>G(legs([-.42,-.26,.22,.38],.42,'#d99a45',.13),at(el(.55,.28,'#e8b05a',.14),0,.56),at(ext(shp([[0,0],[-.38,.3],[-.34,.36],[.02,.08]]),'#d99a45',.04),-.48,.6),at(circ(.1,'#9a5a2a',.06),-.86,.96),at(rays(14,.26,.44,'#a8622c'),.5,.86,.1),at(circ(.33,'#b8702f',.05),.5,.86,.1),at(circ(.22,'#f0bf6e',.06),.5,.86,.15),at(circ(.07,'#f0bf6e',.03),.35,1.04,.16),at(circ(.07,'#f0bf6e',.03),.65,1.04,.16),at(circ(.025,'#40302a',.01),.42,.91,.21),at(circ(.025,'#40302a',.01),.58,.91,.21),at(ext(shp([[-.05,.03],[.05,.03],[0,-.04]]),'#7a4a2e',.02),.5,.82,.21));
const elephF=()=>{const tr=new T.Shape;tr.moveTo(.0,.25);tr.bezierCurveTo(.35,.2,.3,-.3,.32,-.6);tr.bezierCurveTo(.34,-.76,.5,-.7,.52,-.58);tr.lineTo(.62,-.62);tr.bezierCurveTo(.55,-.95,.18,-.9,.15,-.55);tr.bezierCurveTo(.12,-.3,.1,-.15,-.05,-.1);
 return G(legs([-.55,-.32,.18,.4],.62,'#8a93a6',.22),at(el(.75,.5,'#9aa3b6',.2),-.05,.92),at(ext(tr,'#9aa3b6',.1),.82,1.12,.08),at(circ(.38,'#a5aec0',.14),.68,1.18,.06),at(el(.27,.36,'#8a93a6',.05),.46,1.18,.22,.15),at(el(.18,.26,'#c9a9ae',.02),.46,1.16,.27,.15),at(circ(.03,'#40302a',.01),.85,1.26,.21),at(ext(shp([[0,0],[.26,-.1],[.3,-.02],[.04,.08]]),'#fbf3e4',.04),.86,.98,.2),at(rect(.04,.4,'#8a93a6',.03,.01),-.8,.6,.05,-.2))};
const deerF=()=>{const an=(sd)=>G(at(rect(.04,.4,'#8a5736',.03,.01),0,0,0,-sd*.3),at(rect(.035,.2,'#8a5736',.03,.01),sd*.06,.16,0,-sd*1.0),at(rect(.035,.18,'#8a5736',.03,.01),sd*.09,.27,0,sd*.3));
 return G(legs([-.32,-.22,.2,.3],.6,'#a8683c',.07),at(el(.44,.22,'#c08048',.12),0,.7),at(ext(shp([[.2,.7],[.42,1.25],[.6,1.2],[.44,.6]]),'#c08048',.1),0,0,.02),at(el(.2,.12,'#c98d55',.09),.6,1.28,.05,-.2),at(el(.09,.045,'#a8683c',.03),.42,1.38,.06,.6),at(an(-1),.46,1.36,.06),at(an(1),.54,1.36,.08),at(circ(.022,'#40302a',.01),.62,1.32,.145),at(circ(.08,'#fbf3e4',.05),-.44,.78,.03),...[[-.15,.8],[.02,.76],[-.02,.86],[.15,.82]].map(([x,y])=>at(circ(.03,'#fbeed4',.01),x,y,.12)))};
// S0 hook: six numbered panels, gold thread joins 1-4 2-5 3-6
{const sd=cue(0,'side')-.3;spread('hook',page((x,W,H)=>{grad('#f6e2b8','#fbf3e2')(x,W,H);x.translate(W/2,H*.55);for(let i=0;i<24;i++){x.rotate(2*Math.PI/24);x.fillStyle=i%2?'rgba(201,152,60,.28)':'rgba(255,255,255,.35)';x.beginPath();x.moveTo(0,0);x.lineTo(-80,-1400);x.lineTo(80,-1400);x.fill()}},'#fbf3e2'),'#e8c7b8',add=>{
 const pn=(n,c)=>card(1.26,1.5,(x,a,b)=>{x.strokeStyle='#f0d595';x.lineWidth=7;x.strokeRect(14,14,a-28,b-28);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fdf3dd';x.globalAlpha=.85;fit(x,'DAY','Jo',b*.13,a*.6);x.fillText('DAY',a/2,b*.2);x.globalAlpha=1;fit(x,String(n),'Cor',b*.68,a*.7);x.fillText(String(n),a/2,b*.6)},{bg:c});
 const C=['#b07f24','#3f6f96','#647a58'],D=['#8f6416','#2f587c','#4e6444'];
 [0,1,2].forEach(i=>{const x=(i-1)*1.42;
  add(.6,G(at(rect(.07,2.4,'#9b7350',.03),0,0,-.04),at(pn(i+4,D[i]),0,2.66)),x,.05+i*.06,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.012});
  add(2.1,G(at(rect(.07,.6,'#9b7350',.03),0,0,-.04),at(pn(i+1,C[i]),0,.7)),x,.2+i*.06,(o,t)=>{o.rotation.z=Math.sin(t*2+i+1)*.012});
  const th=G(at(rect(.07,1,'#e0a62c',.05,.02,glow('#e8b034')),0,0)),wr=G(at(th,0,2.1,.8));th.rotation.x=-1.2;
  add(1.4,wr,x,0,(o,t)=>{const k=io((t-sd-i*.15)/.45);th.scale.y=Math.max(k*1.6,.001);th.visible=k>.02})});
 add(3.6,leafy(.5,'#87a07a'),-2.1,.5);add(3.6,leafy(.5,'#9bb08a'),2.1,.55)})}
const rod=(add)=>add(2.3,G(rect(.07,4.1,'#d9a441',.06,.02),at(circ(.12,'#f0cd74',.08),0,4.12)),0,.1);
// S1 light | lights
{const L=cue(1,'light')-.3,s=cue(1,'sun')-.3,m=cue(1,'moon')-.25,r=cue(1,'stars')-.25;spread('light',page((x,W,H)=>{const g=x.createRadialGradient(W*.25,H*.45,20,W*.25,H*.45,W*.62);g.addColorStop(0,'#fff3c6');g.addColorStop(.4,'#f7cf7c');g.addColorStop(1,'#d58a4e');x.fillStyle=g;x.fillRect(0,0,W/2,H);const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#131c48');q.addColorStop(1,'#3b4a86');x.fillStyle=q;x.fillRect(W/2,0,W/2,H)},'#2b3872'),'#6f6f98',add=>{
 const dk=new T.MeshBasicMaterial({color:'#17204c',transparent:true,opacity:1,side:T.DoubleSide,depthWrite:false});add(.12,ext(shp([[-2.26,0],[-.01,0],[-.01,4.4],[-2.26,4.4]]),'#17204c',.01,dk),0,0,(o,t)=>{dk.opacity=1-io((t-L)/.8);o.visible=dk.opacity>.01});
 const hl=halo(2.3,3.4,'#ffd27a');add(.6,hl,-1.13,0,(o,t)=>{o.position.y=2.45;hl.m.opacity=.8*io((t-L)/.8)});
 [1.05,.75,.45].forEach((R,i)=>add(.7+i*.12,circ(R,['#f7cf7c','#fbe09c','#fff3cf'][i],.03,glow(['#f8d488','#fce5ab','#fff6da'][i])),-1.13,0,(o,t)=>{o.position.y=2.5;pop(o,back((t-L-.1*(2-i))/.55)*(1+.02*Math.sin(t*3+i)))}));
 const drop=(d,ob,x,y,T0,th=1.4)=>add(d,G(at(rect(.02,th,'#e6d29a',.01,.005),0,.1,-.04),ob),x,0,(o,t)=>{const k=back((t-T0)/.45);o.visible=k>.02;o.position.y=y+.4*(1-k);o.scale.setScalar(Math.max(k,.001));o.rotation.z=Math.sin(t*1.8+x*3)*.03});
 drop(1.1,sunF(.34),.78,2.8,s,1.5);drop(1.3,moonF(.34),1.8,2.4,m,1.9);
 [[.45,2.0],[1.2,1.75],[1.95,3.3],[1.25,3.65],[.85,1.65],[1.9,1.6]].forEach(([x,y],i)=>drop(.9+i*.03,star(.15+h1(i)*.06,'#fff',glow('#ffeaa8')),x,y,r+i*.06,4.2-y));
 add(1.5,G(at(ext(shp([[-2.25,0],[-.02,0],[-.02,1.1],[-1.1,1.2],[-2.25,1.0]]),'#d79a56',.06)),at(ext(shp([[.02,0],[2.25,0],[2.25,1.0],[1.1,1.2],[.02,1.1]]),'#33407e',.06))),0,.14);
 rod(add);add(2.0,badge(1,'#a9741f'),-1.72,.2,o=>{o.position.y=3.72});add(2.0,badge(4,'#4a5b96'),.42,.2,o=>{o.position.y=3.72});
 add(3.05,leafy(.45,'#a89a7c'),-2.05,.36);add(3.05,leafy(.45,'#7c84ac'),2.05,.38)})}
// S2 sky and waters | birds and fish
{const b=cue(2,'birds')-.3,f=cue(2,'fish')-.35;spread('sea',page(bands('#8ccbe0','#aadbe6','#cbe9e6','#eef3d8'),'#aadbe6'),'#4f9cb8',add=>{
 [[-1.4,3.7,1.4],[.3,3.95,1.2],[1.6,3.55,1.3]].forEach(([x,y,q],i)=>add(.4,cloud(q,'#ffffff'),x,.03*i,(o,t)=>{o.position.y=y;o.position.x=x+Math.sin(t*.8+i)*.1}));
 [.8,1.15].forEach((d,i)=>add(d,waveS(1.95-i*.22,.1,3.4,i*1.2,['#2f7fa4','#4695b6'][i],2.25),0,.06+i*.04,(o,t)=>{o.position.x=Math.sin(t*1.5+i*1.7)*.1}));
 [[-1.45,3.0,'#fffaf0',1.15],[-.35,3.4,'#f4c25a',.95],[.6,2.85,'#fffaf0',1.05],[1.55,3.2,'#e88a6e',1.0]].forEach(([x,y,c,sc],i)=>{const bd=birdF(c);add(1.3+i*.05,G(bd),0,0,(o,t)=>{const k=io((t-b-i*.1)/.7);o.visible=k>.01;o.position.set(x-3.2*(1-k),y+.25*(1-k)+Math.sin(t*2.2+i)*.08,0);bd.scale.setScalar(sc);bd.flap(t+i*.3)})});
 [[-1.35,'#e2674c','#c4513f',0],[.1,'#f2b63c','#dd9426',.22],[1.4,'#e58fa8','#c96f8c',.4]].forEach(([x,c,c2,dl],i)=>{const fs=fishF(c,c2);add(1.6,G(fs),0,0,(o,t)=>{const q0=(t-f-dl);o.visible=q0>0;const q=(Math.max(q0,0)%1.7)/1.1,p=Math.min(q,1);o.position.set(x-.5+1.0*p,1.15+1.25*Math.sin(p*Math.PI),0);fs.rotation.z=1.0-2.0*p;fs.scale.setScalar(1.35)})});
 [1.85,2.2,2.55].forEach((d,i)=>add(d,waveS(1.55-i*.18,.11,3.0,i*1.4,['#5fabc4','#82c3d0','#a9d9dc'][i],2.25),0,.12+i*.05,(o,t)=>{o.position.x=Math.sin(t*1.7+i*1.9)*.12;o.position.y=Math.sin(t*2+i)*.03}));
 add(.5,badge(2,'#3f6f96'),-1.72,.2,o=>{o.position.y=3.72});add(.5,badge(5,'#c4613f'),1.72,.2,o=>{o.position.y=3.72})})}
// S3 land | animals, two sets of footprints
{const d=cue(3,'dry')-.35,a=cue(3,'animals')-.35,mw=cue(3,'man')-.1;spread('land',page(bands('#cfe6d4','#e3efd0','#f5ecc4','#fbdca4'),'#e3efd0'),'#8fb878',add=>{
 const sn=sunF(.4);add(.25,sn,0,0,(o,t)=>{o.position.y=3.6;sn.children[0].rotation.z=t*.12});
 add(.6,waveS(1.3,.08,3.6,0,'#7fbccb',2.25),0,.03);
 const up=(dp,o0,x,i,y=0)=>add(dp,o0,x,0,(o,t)=>{const k=back((t-d-i*.09)/.6);o.position.y=y-2.3*(1-k);o.visible=k>.02});
 up(.9,ridge([2.0,2.4,2.1,1.8,2.1,2.5,2.2],'#7fae74'),0,0);
 up(1.05,olive(1.7,'#4f8a5a','#72a868'),-2.0,3,1.6);up(1.05,olive(1.7,'#4f8a5a','#72a868'),2.0,3,1.6);up(1.0,cypress(1.5,'#4a7f5a'),-.55,4,1.8);up(1.0,cypress(1.3,'#4a7f5a'),.6,4,1.8);
 up(1.4,ridge([1.75,1.8,1.7,1.65,1.75,1.85,1.75],'#93c07e'),0,1);up(2.0,ridge([1.0,1.08,1.2,1.25,1.2,1.08,1.0],'#a9cd8c'),0,2);
 const an=(dp,f,x,y,sc,fl,i)=>{const g=f();const w0=G(g);add(dp,w0,x,0,(o,t)=>{const k=back((t-a-i*.13)/.35);o.visible=k>.02;o.position.y=y+.06*Math.abs(Math.sin(t*3+i))*(k>1?0:1);g.scale.set(fl*sc,sc*Math.max(k,.001),1);g.rotation.z=Math.sin(t*2+i)*.015})};
 up(1.95,ext(shp([[-.85,0],[-.62,1.2],[-.32,2.15],[.32,2.15],[.62,1.2],[.85,0]]),'#ecd3a0',.03),0,2);an(1.6,deerF,-.85,1.72,.95,-1,2);an(1.62,sheepF,.85,1.72,.9,1,3);an(2.2,elephF,-1.6,1.06,.88,1,0);an(2.25,lionF,1.5,1.06,.92,-1,1);
 [[-.24,1.75,'#6b4630'],[.24,1.4,'#a05a3c']].forEach(([x0,sc,c],p)=>{for(let i=0;i<3;i++){const s=i%2?1:-1,q=sc*(1-i*.1);add(2.3,G(at(el(.062*q,.1*q,c,.02),0,0),at(el(.045*q,.045*q,c,.02),0,-.13*q),...[-1,0,1].map(k=>at(circ(.02*q,c,.02),k*.045*q,.125*q))),x0*(1-i*.12)+s*.055*q,0,(o,t)=>{o.position.y=1.3+i*.3;pop(o,back((t-mw-i*.13-p*.07)/.25))})}});
 add(2.8,ridge([.9,.92,.95,.95,.95,.92,.9],'#bcd99c'),0,.24);
 add(.5,badge(3,'#647a58'),-1.72,.2,o=>{o.position.y=3.72});add(.5,badge(6,'#a8622c'),1.72,.2,o=>{o.position.y=3.72});
 add(3.05,flower(.2,'#e08a82'),-2.0,.36,o=>{o.position.y=.35});add(3.05,flower(.2,'#fbf3e4'),2.0,.38,o=>{o.position.y=.35})})}
// S4 dollhouse: three rooms, empty then filled
{const f=cue(4,'fills')-.3;spread('house',page(bands('#efd2c4','#f3dfcd','#f8ead8','#fbf3e2'),'#f3dfcd'),'#cfa392',add=>{
 const W2=1.75,g=G(rect(3.5,3.0,'#7a4a67',.05,.02));
 const rm=(y,h,fn)=>card(3.26,h,fn,{bg:'#fff'});
 const gr=(a,b,ex)=>(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.fillRect(0,0,w,h);ex&&ex(x,w,h)};
 g.add(at(rm(0,.9,gr('#26356e','#6f7fb8')),0,2.05,.07),at(rm(0,.9,gr('#8fd0de','#2f7fa4',(x,w,h)=>{x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;x.beginPath();for(let i=0;i<=w;i+=8)x.lineTo(i,h*.2+Math.sin(i/28)*7);x.stroke()})),0,1.05,.07),at(rm(0,.9,gr('#d9ecc9','#f5ecc4',(x,w,h)=>{x.fillStyle='#8fbf74';x.beginPath();x.moveTo(0,h);x.lineTo(0,h*.72);x.quadraticCurveTo(w*.3,h*.5,w*.55,h*.7);x.quadraticCurveTo(w*.8,h*.82,w,h*.62);x.lineTo(w,h);x.fill()})),0,.05,.07));
 [0,1,2,3].forEach(i=>g.add(at(rect(3.6,.1,'#a8708f',.5,.01),0,-.05+i*1.0,0)));[-1.75,1.75].forEach(x=>g.add(at(rect(.1,3.1,'#a8708f',.5,.01),x,-.05,0)));
 g.add(at(ext(shp([[-2.0,0],[0,.62],[2.0,0]]),'#c4513f',.5),0,3.05),at(circ(.14,'#f6dc9a',.05),0,3.28,.5));
 add(1.2,g,0,.1,o=>{o.position.y=1.0});
 const it=[];const put=(ob,x,y,sc)=>it.push([ob,x,y,sc]);
 put(sunF(.2),-1.1,3.47,1);put(moonF(.24),1.2,3.5,1);[-.55,-.1,.35,.75].forEach((x,i)=>put(star(.13,'#fff',glow('#ffeaa8')),x,3.36+(i%2)*.24,1));
 put(fishF('#e2674c','#c4513f'),-1.05,2.42,.72);put(fishF('#f2b63c','#dd9426'),.0,2.55,.72);put(fishF('#e58fa8','#c96f8c'),1.05,2.4,.72);
 put(elephF(),-1.05,1.13,.47);put(sheepF(),-.02,1.13,.66);put(lionF(),1.0,1.13,.55);
 it.forEach(([ob,x,y,sc],i)=>add(1.55,G(ob),x,0,(o,t)=>{const row=i<6?0:i<9?1:2,k=back((t-f-row*.22-(i%3)*.06)/.32);o.visible=k>.02;o.position.y=y+(row==1?Math.sin(t*2.4+i)*.04:0);if(row==1)o.position.x=x+Math.sin(t*1.3+i)*.08;ob.scale.setScalar(Math.max(k,.001)*sc)}));
 add(2.4,ridge([.9,.9,.92,.92,.92,.9,.9],'#d9b09c'),0,.24);
 add(2.9,leafy(.7,'#87a07a'),-2.05,.36);add(2.9,leafy(.7,'#87a07a'),2.05,.38)})}
// S5 day seven: the finished world at sunset, still
{const r=cue(5,'rested')-.5;spread('rest',page(bands('#4a3a70','#8a5584','#d57f7c','#f4b276','#fbd99a'),'#8a5584'),'#7f8a68',add=>{
 const ry=rays(26,1.0,1.95,'#fbd486'),hl=halo(5.4,4.6,'#ffb14e');add(.2,hl,0,0,(o,t)=>{o.position.y=2.4;hl.m.opacity=.45+.45*io((t-r)/1.0)});
 add(.35,G(at(ry,0,0,-.03),circ(.9,'#ffe9ae',.05)),0,0,(o,t)=>{o.position.y=2.55;ry.rotation.z=t*.06});
 [[-1.7,4.0],[-1.0,4.15],[1.2,4.1],[1.85,3.75]].forEach(([x,y],i)=>add(.3,star(.11,'#fff',glow('#ffeaa8')),x,.03*i,(o,t)=>{o.position.y=y;o.scale.setScalar(1+.12*Math.sin(t*2+i))}));
 add(.4,moonF(.24),1.65,.05,o=>{o.position.y=3.3});
 add(.75,ridge([1.9,2.2,1.9,1.55,1.8,2.2,2.0],'#7a5a80'),0,.05);
 [1.0,1.2].forEach((d,i)=>add(d,waveS(1.6-i*.15,.05,3.2,i*1.3,['#a9708c','#d99a8c'][i],2.25),0,.08+i*.03,(o,t)=>{o.position.x=Math.sin(t*.8+i)*.06}));
 add(1.55,G(ext(shp([[-2.26,0],[-2.26,1.75],[-1.6,1.8],[-.9,1.55],[-.35,1.1],[.35,1.1],[.9,1.5],[1.6,1.8],[2.26,1.7],[2.26,0]]),'#6f8a62',.08)),0,.12);
 add(1.75,olive(2.2,'#4f7a56','#6f9a66'),-1.75,.16,(o,t)=>{o.position.y=1.0;o.rotation.z=Math.sin(t)*.006});add(1.7,cypress(2.0,'#466f56'),1.95,.16,o=>{o.position.y=1.0});
 add(2.0,ridge([1.05,1.08,1.1,1.1,1.1,1.08,1.05],'#8aa570'),0,.18);
 const st=(d,f0,x,sc,fl,i)=>{const g=f0();g.scale.set(fl*sc,sc,1);add(d,G(g),x,.2+i*.03,(o,t)=>{o.position.y=1.06;g.scale.y=sc*(1+.008*Math.sin(t*1.6+i))})};
 st(2.15,elephF,-1.05,.82,1,0);st(2.2,lionF,1.35,.85,-1,1);st(2.3,sheepF,.15,.85,1,2);
 const b1=birdF('#fbf0dc');b1.scale.setScalar(.6);add(1.3,G(b1),-.75,.1,(o,t)=>{o.position.y=3.55+Math.sin(t)*.04;o.position.x=-.75+Math.sin(t*.5)*.15;b1.flap(t*.5)});
 add(2.8,ridge([.95,.95,.98,.98,.98,.95,.95],'#a3b87f'),0,.24);
 [[-2.0,'#e08a82'],[2.0,'#fbf3e4']].forEach(([x,c],i)=>add(3.05,flower(.2,c),x,.34,o=>{o.position.y=.35}))})}
