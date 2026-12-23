// V04 The Bible Calls Itself These 6 Things. 7 scenes.
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const lampF=(s=1)=>{const b=new T.Shape;b.moveTo(-.95,.3);b.bezierCurveTo(-.85,-.12,.35,-.12,.6,.12);b.quadraticCurveTo(.85,.28,1.12,.42);b.lineTo(1.02,.58);b.quadraticCurveTo(.6,.52,.4,.6);b.bezierCurveTo(-.1,.78,-.7,.72,-.95,.3);
 const h=new T.Shape;h.absarc(-.98,.36,.3,0,Math.PI*2);const o=new T.Path;o.absarc(-.98,.36,.17,0,Math.PI*2,true);h.holes.push(o);
 return at(G(at(ext(h,'#a65a3c',.12),0,0,-.02),ext(b,'#c4764f',.2),at(el(.3,.07,'#7a3f2a',.02),-.18,.64,.12),at(ext(shp([[-.6,.3],[.35,.3],[.35,.35],[-.6,.35]]),'#eab68c',.02),0,0,.2),at(rect(.7,.12,'#a65a3c',.18),-.12,-.12)),0,0,0,0,s)};
const flameS=(h,c,o=1)=>{const s=new T.Shape;s.moveTo(0,0);s.bezierCurveTo(-h*.42,h*.2,-h*.18,h*.6,0,h);s.bezierCurveTo(h*.2,h*.6,h*.42,h*.2,0,0);return ext(s,c,.02,glow(c,o))};
const hammerF=()=>G(at(rect(.2,2.3,'#a56f47',.14),0,0),at(rect(1.15,.52,'#8a5736',.34,.06),0,1.95,-.1),at(rect(.12,.56,'#d9a441',.36,.02),-.44,1.93,-.1),at(rect(.12,.56,'#d9a441',.36,.02),.44,1.93,-.1));
const swordF=()=>{const b=shp([[-.15,.95],[-.15,2.75],[0,3.1],[.15,2.75],[.15,.95]]);return G(ext(b,'#dfe5ea',.08),at(ext(shp([[-.02,.95],[-.02,2.8],[.15,2.75],[.15,.95]]),'#b4c0ca',.01),0,0,.08),at(rect(1.05,.16,'#d9a441',.16,.05),0,.82,-.03),at(rect(.17,.55,'#7a3f4e',.12),0,.28),at(circ(.15,'#d9a441',.14),0,.2))};
const potF=()=>{const s=new T.Shape;s.moveTo(-.6,0);s.bezierCurveTo(-.95,.35,-.9,1.0,-.52,1.2);s.lineTo(-.55,1.36);s.lineTo(.55,1.36);s.lineTo(.52,1.2);s.bezierCurveTo(.9,1.0,.95,.35,.6,0);return G(ext(s,'#d98a2e',.3),at(el(.5,.32,'#f3bd57',.02),-.08,.62,.3),at(rect(1.22,.17,'#fbf0dc',.34),0,1.24,-.02))};
const hx=(r,c,t=.06)=>{const p=[];for(let i=0;i<6;i++)p.push([Math.cos(Math.PI/6+i*Math.PI/3)*r,Math.sin(Math.PI/6+i*Math.PI/3)*r]);return ext(shp(p),c,t)};
const bee=()=>{const w1=at(el(.1,.17,'#f4fbff',.015),-.05,.17,-.02,.4),w2=at(el(.1,.17,'#ffffff',.015),.08,.17,.05,-.3);return G(w1,w2,el(.2,.13,'#f2b632',.06),at(rect(.05,.23,'#5a3a28',.02,.01),-.03,-.115,.06),at(rect(.05,.2,'#5a3a28',.02,.01),.08,-.1,.06),at(circ(.09,'#5a3a28',.05),-.2,.02,.01))};
const sunray=(a,b,r1,r2,n=26)=>page((x,W,H)=>{grad(a,b)(x,W,H);x.translate(W/2,H*.55);for(let i=0;i<n;i++){x.rotate(2*Math.PI/n);x.fillStyle=i%2?r1:r2;x.beginPath();x.moveTo(0,0);x.lineTo(-70,-1300);x.lineTo(70,-1300);x.fill()}},b);
// S0 hook: six cards on sticks
spread('hook',sunray('#f6e2b8','#fbf3e2','rgba(201,152,60,.30)','rgba(255,255,255,.35)'),'#e8c7b8',add=>{
 const ic=[()=>G(at(lampF(),-.03,.12,0,0,.36),at(flameS(.3,'#ffd36b'),.36,.32,.03)),()=>G(at(hammerF(),-.2,-.04,0,-.5,.34)),()=>G(at(el(.27,.35,'#d9a441',.05),0,.36),at(el(.2,.28,'#d9edf2',.02),0,.36,.05),at(rect(.09,.24,'#d9a441',.05),0,-.12)),()=>G(at(el(.11,.17,'#8a5736',.05),0,.02,0,.3),at(leafy(.62,'#6f9a62'),0,.12)),()=>G(at(swordF(),0,-.1,0,0,.27)),()=>G(at(potF(),0,.0,0,0,.48))];
 const nm=['LAMP','HAMMER','MIRROR','SEED','SWORD','HONEY'],col=['#33457a','#e9c9a8','#6b3b52','#e6efd9','#7a4a67','#fbeecb'],X=[-1.4,0,1.4,-1.4,0,1.4],Y=[2.62,2.82,2.62,.98,1.16,.98];
 ic.forEach((f,i)=>{const c=card(1.22,1.38,(q,a,b)=>{const lt=[0,2,4].includes(i);q.strokeStyle='#c9983c';q.lineWidth=6;q.strokeRect(11,11,a-22,b-22);q.fillStyle=lt?'#f6e2b0':'#6b3b52';q.textAlign='center';q.textBaseline='alphabetic';fit(q,nm[i],'Jo',b*.17,a*.78);q.fillText(nm[i],a/2,b*.91)},{bg:col[i]});
  add(i<3?.7+i*.03:2.1+i*.03,G(at(rect(.07,Y[i]+.1,'#9b7350',.03),0,0,-.04),at(G(c,at(f(),0,.52,.08)),0,Y[i]-.1)),X[i],i*.08,(o,t)=>{o.rotation.z=Math.sin(t*2+i*1.4)*.02})});
 add(3.6,leafy(.6,'#87a07a'),-2.05,.55);add(3.6,flower(.22,'#e08a82'),-1.7,.58,o=>o.position.y=.26);add(3.6,leafy(.58,'#9bb08a'),2.05,.6)});
// S1 lamp: night path, only the first stones light up
{const f=cue(1,'lamp',2)-.4;spread('lamp',page((x,W,H)=>{bands('#10183c','#18234f','#243264','#3a4579')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<46;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.5,2+h1(i+9)*3,0,7);x.fill()}},'#18234f'),'#3c4470',add=>{
 add(.4,ridge([2.3,2.65,2.2,1.9,2.1,2.6,2.4],'#222f5e'),0,.03);
 const ph=new T.Shape;ph.moveTo(-1.5,0);ph.bezierCurveTo(-.6,1.0,.9,1.2,.35,1.9);ph.bezierCurveTo(.15,2.15,.35,2.3,.42,2.4);ph.lineTo(.56,2.4);ph.bezierCurveTo(.5,2.2,.5,2.1,.75,1.9);ph.bezierCurveTo(1.7,1.1,1.0,.7,1.5,0);
 add(.8,ridge([1.9,2.05,2.2,2.35,2.25,2.05,1.95],'#2b3a6c'),0,.06);add(.95,ext(ph,'#6a6f9c',.03),0,.1);
 [[-1.85,2.7,'#1d2c55'],[-1.35,2.2,'#253865'],[1.9,2.6,'#1d2c55']].forEach(([x,h,c],i)=>add(1.2,cypress(h,c),x,.12+i*.04,o=>{o.position.y=.6}));
 const [gcv,gx]=cv(256,256);const gg=gx.createRadialGradient(128,128,4,128,128,126);gg.addColorStop(0,'rgba(255,214,130,1)');gg.addColorStop(.35,'rgba(255,190,95,.5)');gg.addColorStop(1,'rgba(255,170,80,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
 const lg=new T.MeshBasicMaterial({map:new T.CanvasTexture(gcv),color:'#ff9a2e',transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});
 add(1.36,new T.Mesh(new T.PlaneGeometry(4.2,3.6),lg),.35,.1,(o,t)=>{o.position.y=2.15;lg.opacity=.95*io((t-f)/.6)*(1+.06*Math.sin(t*9))});
 [[.45,1.72,.2,1],[.75,1.5,.25,1],[.55,1.98,.14,0],[.46,2.2,.09,0]].forEach(([x,y,r,on],i)=>{const m=new T.MeshBasicMaterial({color:'#6f739c',side:T.DoubleSide});add(1.3,el(r*1.35,r*.55,'#fff',.05,m),x,.2,(o,t)=>{o.position.y=y;m.color.set('#6f739c').lerp(new T.Color('#ffdf98'),on?io((t-f)/.6):.0)})});
 add(1.9,ridge([1.0,1.05,1.1,1.1,1.05,1.0,.9],'#343f70'),0,.2);
 const fl=G(flameS(.95,'#ff9d3c'),at(flameS(.62,'#ffe08a'),0,.05,.03));const l=G(lampF(1.12),at(fl,1.2,.6,.1));
 add(2.2,l,-.35,.24,(o,t)=>{o.position.y=1.22;const k=back((t-f+.1)/.35);fl.scale.set(Math.max(k,.001)*(1+.07*Math.sin(t*13)),Math.max(k,.001)*(1+.1*Math.sin(t*9+1)),1);fl.visible=k>.02;fl.rotation.z=Math.sin(t*6)*.06});
 add(3.05,leafy(.55,'#46558a'),-2.05,.36);add(3.05,leafy(.55,'#46558a'),2.05,.38)})}
// S2 hammer: rock splits in three
{const b=cue(2,'breaketh');spread('hammer',page(bands('#f0c08a','#df8f5f','#c4643f','#93402f'),'#df8f5f'),'#a8654a',add=>{
 add(.25,G(at(rays(22,.9,1.6,'#f8d592'),0,0,-.03),circ(.8,'#fbe3ae',.05)),.1,0,(o,t)=>{o.position.y=2.7;o.children[0].rotation.z=t*.1});
 add(.6,ridge([1.5,2.0,1.6,1.3,1.6,2.1,1.7],'#a34a35'),0,.05);add(1.1,ridge([1.3,1.1,1.0,1.0,1.05,1.2,1.4],'#8b4032'),0,.1);
 const hit=t=>io((t-b)/.28);
 const P=[[[-1.35,0],[-1.45,.75],[-.95,1.35],[-.35,1.5],[-.2,1.0],[-.42,.6],[-.25,0]],[[-.25,0],[-.42,.6],[-.2,1.0],[-.35,1.5],[.3,1.55],[.25,1.05],[.5,.65],[.35,0]],[[.35,0],[.5,.65],[.25,1.05],[.3,1.55],[1.0,1.3],[1.4,.7],[1.35,0]]];
 const dx=[-.48,0,.48],rz=[.2,0,-.2],dy=[0,-.22,0],cs=['#8d8c93','#a09fa6','#84838b'];
 P.forEach((p,i)=>add(1.9,G(ext(shp(p),cs[i],.34),at(ext(shp(p.map(([x,y])=>[x*.55+[-.42,.02,.4][i],y*.5+.5])),'#b9b8bf',.02),0,0,.34)),0,.16,(o,t)=>{const k=hit(t);o.position.set(-.25+dx[i]*k,1.05+dy[i]*k,0);o.rotation.z=rz[i]*k}));
 add(1.75,ridge([.95,1.05,1.1,1.1,1.1,1.05,.95],'#7a392c'),0,.14);
 for(let i=0;i<9;i++)add(2.35,ext(shp([[-.07,0],[0,.13],[.08,.03]]),'#c5c4ca',.05),0,0,(o,t)=>{const q=t-b,a=Math.PI*(.12+.76*h1(i+2)),v=2.3+h1(i+8)*1.4;o.visible=q>0&&q<1.1;const u=Math.max(q,0);o.position.set(-.25+Math.cos(a)*v*u,2.5+Math.sin(a)*v*u-2.6*u*u,0);o.rotation.z=u*8*(i%2?1:-1)});
 const hm=hammerF();hm.position.set(0,0,0);const pv=G(hm);
 add(2.15,pv,1.75,.24,(o,t)=>{o.position.y=1.65;const up=io((t-b+.75)/.4),dn=Math.pow(cl((t-b+.18)/.18),2),rb=Math.sin(cl((t-b)/.5)*Math.PI)*.12;o.rotation.z=.25-.55*up+(1.55)*dn-rb});
 add(2.75,ridge([1.0,.95,.95,.9,.95,1.0,1.0],'#935040'),0,.28);add(3.05,leafy(.45,'#b98a5c'),-2.05,.36)})}
// S3 mirror
{const g=cue(3,'glass')-.4;spread('mirror',page((x,W,H)=>{grad('#cfe1e6','#e6eef0')(x,W,H);x.fillStyle='rgba(120,160,175,.20)';for(let i=0;i<12;i++)x.fillRect(i*W/12,0,W/24,H)},'#dce9ec'),'#c7a4a0',add=>{
 [-1,1].forEach(sd=>{const s=new T.Shape;s.moveTo(sd*2.27,0);s.lineTo(sd*2.27,4.3);s.lineTo(sd*1.45,4.3);s.bezierCurveTo(sd*1.5,3.0,sd*2.05,2.4,sd*2.0,1.9);s.lineTo(sd*1.8,0);add(.5,G(ext(s,'#c98a92',.06),at(rect(.42,.1,'#d9a441',.05),sd*2.08,1.95,.06)),0,.05)});
 add(1.5,G(at(rect(3.7,.2,'#8a5736',.7),0,1.1,-.3),at(rect(3.5,1.1,'#a56f47',.5),0,0,-.2),at(rect(1.5,.42,'#b98058',.03),-.85,.55,.32),at(rect(1.5,.42,'#b98058',.03),.85,.55,.32)),0,.12);
 const sw=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});const band=ext(shp([[-.16,-1.0],[.12,-1.0],[.34,1.0],[.06,1.0]]),'#fff',.004,sw);
 const fr=G(at(el(1.18,1.42,'#d9a441',.14),0,0),at(el(1.04,1.28,'#b98330',.02),0,0,.14),at(el(.96,1.2,'#b9d8e2',.02),0,0,.16),at(ext(shp([[-.75,-.35],[-.55,-.35],[.35,.85],[.1,.95]]),'#d7eaf0',.004),0,0,.185),at(band,0,0,.2));for(let i=0;i<14;i++)fr.add(at(circ(.09,'#f0cd74',.05),Math.cos(i*Math.PI/7)*1.1,Math.sin(i*Math.PI/7)*1.34,.14));
 add(1.6,G(at(fr,0,1.62),at(rect(.3,.4,'#b98330',.12),0,0),at(rect(1.1,.13,'#d9a441',.2),0,-.02)),0,.2,(o,t)=>{o.position.y=1.32;const k=cl((t-g)/1.1);band.position.x=-.62+1.05*k;sw.opacity=.75*Math.sin(k*Math.PI)});
 add(2.1,G(at(rect(.85,.16,'#fbf0dc',.3),0,0),at(rect(.82,.15,'#e9b7b0',.3),0,.16),at(rect(.78,.14,'#fbf0dc',.3),0,.31)),-1.55,.3,o=>{o.position.y=1.3});
 add(2.1,G(at(ext(shp([[-.2,0],[-.28,.42],[-.16,.5],[.16,.5],[.28,.42],[.2,0]]),'#4f7ea3',.16),0,0),at(leafy(.6,'#7f9f74'),-.05,.45,.02),at(flower(.22,'#e08a82'),-.2,.95,.08),at(flower(.2,'#fbf3e4'),.18,.9,.1),at(flower(.2,'#f4c25a'),0,.7,.13)),1.5,.32,(o,t)=>{o.position.y=1.3;o.rotation.z=Math.sin(t*1.5)*.01});
 add(3.05,leafy(.5,'#9bb08a'),-2.05,.38);add(3.05,leafy(.5,'#9bb08a'),2.05,.4)})}
// S4 seed: grows on "grows"
{const gr=cue(4,'grows')-.45;spread('seed',page(bands('#bfe3e6','#d6ecd9','#f1efc4','#fbe0a4'),'#d6ecd9'),'#6b4630',add=>{
 const s0=G(at(rays(20,.62,1.1,'#fbd98a'),0,0,-.03),circ(.55,'#fff0c0',.05));add(.25,s0,.95,0,(o,t)=>{o.position.y=3.45;s0.children[0].rotation.z=t*.12});
 add(.3,cloud(1.1,'#ffffff'),-1.35,.05,(o,t)=>{o.position.y=3.7;o.position.x=-1.35+Math.sin(t*.7)*.08});
 add(.55,ridge([2.7,2.9,2.75,2.65,2.8,2.95,2.8],'#9cc79a'),0,.05);
 add(1.2,ridge([2.4,2.44,2.4,2.42,2.4,2.44,2.4],'#6fa365'),0,.1);add(1.4,ridge([2.25,2.22,2.27,2.24,2.28,2.23,2.25],'#a87548'),0,.13);add(1.6,ridge([1.85,1.92,1.82,1.9,1.84,1.9,1.86],'#8d5d39'),0,.16);add(1.8,ridge([1.15,1.1,1.18,1.12,1.16,1.1,1.15],'#6f452c'),0,.19);
 [[-1.6,1.5,.14],[1.5,1.55,.17],[-1.05,2.0,.09],[1.0,2.02,.1],[1.85,1.95,.09],[-1.9,1.98,.1]].forEach(([x,y,r],i)=>add(1.72,el(r,r*.65,i%2?'#c9b39a':'#b59c83',.05),x,.22,o=>{o.position.y=y}));
 const stm=new T.Shape;stm.moveTo(-.05,0);stm.bezierCurveTo(-.12,.7,.1,1.2,-.01,2.0);stm.lineTo(.05,2.0);stm.bezierCurveTo(.17,1.2,-.02,.7,.05,0);
 const lf=(w0,c)=>{const l=new T.Shape;l.moveTo(0,0);l.quadraticCurveTo(w0*.45,w0*.45,w0,0);l.quadraticCurveTo(w0*.45,-w0*.35,0,0);return ext(l,c,.03)};
 const st=ext(stm,'#6fa552',.05),L1=lf(.85,'#7fb85e'),L2=lf(.85,'#93c76f'),L3=lf(.6,'#a7d583');
 add(2.0,G(st,at(L1,.02,1.55,.04,.45),at(L2,0,1.5,.04,Math.PI-.45),at(L3,.02,1.98,.05,1.3)),0,0,(o,t)=>{o.position.y=1.55;const k=io((t-gr)/1.1);st.scale.set(1,Math.max(k,.001),1);st.visible=k>.02;[[L1,1.5],[L2,1.45],[L3,1.95]].forEach(([l,y],i)=>{const q=back((t-gr-.55-i*.14)/.35);l.position.y=y*k;l.scale.setScalar(Math.max(q,.001));l.visible=q>.02});o.rotation.z=Math.sin(t*1.6)*.015*k});
 const rt=new T.Group;[[-.35,-.5],[0,-.6],[.32,-.48]].forEach(([x,y])=>rt.add(ext(shp([[-.03,0],[x-.01,y],[x+.01,y],[.03,0]]),'#e8d3b0',.03)));
 add(2.0,rt,0,0,(o,t)=>{o.position.y=1.5;const k=io((t-gr+.3)/.6);o.scale.setScalar(Math.max(k,.001));o.visible=k>.02});
 add(2.05,G(el(.3,.2,'#c98a4a',.12),at(el(.16,.08,'#e2ae72',.02),-.06,.05,.12)),0,.2,(o,t)=>{o.position.y=1.55;o.rotation.z=.25;o.scale.setScalar(1+.05*Math.sin(t*4))});
 add(3.05,leafy(.4,'#7f9f74'),-2.05,.36)})}
// S5 sword before a shield
{const gl=cue(5,'sword',2)-.1;spread('sword',sunray('#4b2850','#7d4467','rgba(246,210,130,.26)','rgba(255,255,255,.05)',28),'#8a5a72',add=>{
 add(.3,G(rays(26,1.55,2.25,'#e9b84a')),0,0,(o,t)=>{o.position.y=2.55;o.rotation.z=t*.08});
 const sh=G(circ(1.5,'#d9a441',.1),at(circ(1.32,'#37477f',.04),0,0,.1),at(circ(.92,'#d9a441',.02),0,0,.14),at(circ(.84,'#4a5b96',.02),0,0,.16),at(circ(.3,'#e9b84a',.08),0,0,.18));for(let i=0;i<12;i++)sh.add(at(circ(.07,'#f6dc9a',.04),Math.cos(i*Math.PI/6)*1.12,Math.sin(i*Math.PI/6)*1.12,.14));
 add(1.1,sh,0,.1,o=>{o.position.y=2.5});
 add(1.7,ridge([.95,1.0,1.08,1.12,1.08,1.0,.95],'#6d3f5c'),0,.16);
 const gm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});const gt=ext(shp([[-.14,-.18],[.14,-.02],[.14,.2],[-.14,.04]]),'#fff',.004,gm),tw=star(.34,'#fff',glow('#fff6d8'));
 add(1.95,G(swordF(),at(gt,0,1.0,.1),at(tw,0,3.05,.12)),0,.22,(o,t)=>{o.position.y=.98;const k=cl((t-gl)/.6);gt.position.y=1.1+1.6*k;gm.opacity=k>0&&k<1?.95:0;const q=cl((t-gl-.5)/.7);tw.scale.setScalar(Math.max(Math.sin(q*Math.PI),.001)*1.2);tw.visible=q>0&&q<1;tw.rotation.z=q*1.2});
 add(2.95,leafy(.6,'#b98a9a'),-2.0,.36);add(2.95,leafy(.6,'#b98a9a'),2.0,.38)})}
// S6 honey
{const h=cue(6,'sweeter')-.2;spread('honey',page(bands('#fdf0c8','#fbe3a0','#f6cf74','#eeb95a'),'#fbe3a0'),'#dca24a',add=>{
 const cols=['#f2b63c','#e8a22e','#f7c75c','#dd9426'];let n=0;for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=-1.95+c*.78+(r%2)*.39,y=2.0+r*.68;if(x>2.1||h1(r*7+c+3)<.16)continue;const i=n++;add(.5,G(hx(.43,'#c9801f'),at(hx(.35,cols[(r+c*3)%4],.02),0,0,.06)),x,0,(o,t)=>{o.position.y=y})}
 add(1.3,ridge([1.0,1.08,1.12,1.12,1.1,1.05,1.0],'#c98a3a'),0,.12);
 const wd=G(at(rect(.12,1.7,'#a56f47',.1),0,.45),el(.3,.5,'#c08a5c',.16));for(let i=0;i<4;i++)wd.add(at(rect(.54-.12*Math.abs(i-1.5),.05,'#8a5736',.02,.01),0,-.3+i*.18,.16));
 const st=ext(shp([[-.045,0],[.045,0],[.02,-1],[-.02,-1]]),'#f2b632',.05),dr=el(.1,.14,'#f7c75c',.06);
 add(2.15,potF(),-.55,.2,(o,t)=>{o.position.y=1.1;o.scale.setScalar(1.12)});
 add(2.3,G(at(wd,0,0,0,-.35),at(st,-.1,-.45,.1),at(dr,-.1,-.5,.13)),.0,.3,(o,t)=>{o.position.set(-.25,3.35+Math.sin(t*1.5)*.03,0);const k=io((t-h)/1.1);st.scale.y=Math.max(k*.62,.001);st.visible=k>.02;dr.position.y=-.47-.62*k});
 add(2.1,G(flower(.36,'#fbf3e4'),at(leafy(.7,'#7f9f74'),-.05,-.95,-.05)),1.45,.3,(o,t)=>{o.position.y=2.0;o.rotation.z=Math.sin(t*1.6)*.04});
 add(2.05,G(flower(.28,'#e08a82'),at(leafy(.5,'#8fae80'),0,-.7,-.05)),.95,.33,(o,t)=>{o.position.y=1.65;o.rotation.z=Math.sin(t*1.6+1)*.04});
 [0,1].forEach(i=>{const be=bee();add(2.6,be,0,.3,(o,t)=>{const a=t*(i?-1.5:1.8)+i*2;o.position.set((i?1.2:-1.45)+Math.cos(a)*.42,3.05+i*.25+Math.sin(a*1.3)*.28,0);o.scale.setScalar(1.15);be.rotation.y=(Math.sin(a)*(i?-1:1))>0?0:Math.PI;be.children[0].rotation.z=.4+Math.sin(t*38)*.3;be.children[1].rotation.z=-.3-Math.sin(t*38)*.3})});
 add(2.8,ridge([.98,.95,.95,.92,.95,.95,.98],'#d99a44'),0,.28)})}
