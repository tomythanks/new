// V07 5 Bible Numbers for 2 AM. 6 scenes.
const el=(rx,ry,c,t=.05,m)=>{const s=new T.Shape;s.absellipse(0,0,rx,ry,0,Math.PI*2);return ext(s,c,t,m)};
const gtex=(()=>{const [c,x]=cv(256,256),g=x.createRadialGradient(128,128,4,128,128,126);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const halo=(w,h,c)=>{const m=new T.MeshBasicMaterial({map:gtex,color:c,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.m=m;return o};
const starry=(...c)=>page((x,W,H)=>{bands(...c)(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<50;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.55,2+h1(i+9)*3,0,7);x.fill()}},c[1]);
// S0 hook: rotary phone, clock at 2:00, lamp
spread('hook',starry('#141c46','#1f2b62','#2d3a76','#41508c'),'#6a5f86',add=>{
 add(.3,G(circ(.5,'#fbe9b4',.05),at(circ(.09,'#ecd48e',.02),-.15,.12,.05),at(circ(.06,'#ecd48e',.02),.17,-.13,.05)),1.35,0,(o,t)=>{o.position.y=3.62});
 for(let i=0;i<8;i++)add(.25,star(.07+h1(i+4)*.07,'#fff',glow('#ffe9a8')),(h1(i+31)-.6)*3.6,.02*i,(o,t)=>{o.position.y=3.1+h1(i+55)*1.1;o.scale.setScalar(1+.16*Math.sin(t*4+i))});
 add(1.2,G(at(rect(4.1,.2,'#8a5736',.9),0,1.0,-.4),at(rect(3.8,1.0,'#a56f47',.6),0,0,-.2),at(rect(1.7,.6,'#b98058',.03),-.95,.2,.42),at(rect(1.7,.6,'#b98058',.03),.95,.2,.42),at(circ(.07,'#d9a441',.05),-.95,.5,.45),at(circ(.07,'#d9a441',.05),.95,.5,.45)),0,.06);
 // lamp
 const hl=halo(2.6,2.4,'#ffb04a');add(1.05,hl,-1.6,0,(o,t)=>{o.position.y=2.35;hl.m.opacity=.75+.04*Math.sin(t*3)});
 add(1.2,G(at(rect(.5,.09,'#b98330',.14),0,0),at(rect(.08,.75,'#b98330',.06),0,.05),at(ext(shp([[-.5,.72],[-.3,1.38],[.3,1.38],[.5,.72]]),'#ffdf9a',.12,glow('#ffdf9a')),0,0)),-1.62,.14,o=>{o.position.y=1.2});
 // clock at 2:00
 const ck=G(circ(.5,'#c4513f',.16),at(circ(.41,'#fdf6e6',.02),0,0,.16),at(circ(.05,'#5a3447',.03),0,0,.2),at(rect(.045,.32,'#5a3447',.02,.01),0,0,.185),at(rect(.06,.23,'#5a3447',.02,.01),0,0,.185,-Math.PI/3),at(circ(.13,'#c4513f',.1),-.34,.48,-.02),at(circ(.13,'#c4513f',.1),.34,.48,-.02),at(rect(.08,.2,'#8f3a2d',.08),-.28,-.62),at(rect(.08,.2,'#8f3a2d',.08),.28,-.62));for(let i=0;i<12;i++)ck.add(at(circ(.022,'#5a3447',.01),Math.sin(i*Math.PI/6)*.34,Math.cos(i*Math.PI/6)*.34,.18));
 add(1.2,G(ck),1.58,.16,(o,t)=>{o.position.y=1.82;ck.rotation.z=Math.sin(t*26)*.03*(Math.sin(t*2.2)>.2?1:0)});
 // phone
 const b=new T.Shape;b.moveTo(-1.0,0);b.bezierCurveTo(-1.0,.55,-.6,.75,-.5,1.15);b.lineTo(.5,1.15);b.bezierCurveTo(.6,.75,1.0,.55,1.0,0);
 const dl=G(circ(.42,'#f7ecd2',.05),at(circ(.15,'#d9a441',.04),0,0,.05));for(let i=0;i<9;i++)dl.add(at(circ(.062,'#7a2f3c',.02),Math.cos(i*.6+.5)*.3,Math.sin(i*.6+.5)*.3,.05));
 const hs=new T.Shape;hs.moveTo(-1.12,.0);hs.bezierCurveTo(-1.15,.6,-.5,.62,0,.62);hs.bezierCurveTo(.5,.62,1.15,.6,1.12,0);hs.lineTo(.55,0);hs.bezierCurveTo(.55,.28,.3,.32,0,.32);hs.bezierCurveTo(-.3,.32,-.55,.28,-.55,0);
 const h=ext(hs,'#a83e4e',.24),ring=G();[-1,1].forEach(sd=>[0,1].forEach(k=>{const a=new T.Shape,r=1.5+k*.22;a.absarc(0,0,r,sd>0?-.28:Math.PI-.28,sd>0?.28:Math.PI+.28,false);a.absarc(0,0,r-.07,sd>0?.28:Math.PI+.28,sd>0?-.28:Math.PI-.28,true);ring.add(at(ext(a,'#f6d47a',.03,glow('#f6d47a')),0,.2))}));
 add(1.75,G(ext(b,'#b8485a',.3),at(dl,0,.55,.3),at(rect(.12,.2,'#8f3546',.2),-.36,1.1,.02),at(rect(.12,.2,'#8f3546',.2),.36,1.1,.02),h,ring),0,.1,(o,t)=>{o.position.y=1.2;const r=Math.sin(t*2.6)>-.2?1:0;h.position.set(0,1.22+Math.abs(Math.sin(t*15))*.05*r,.05);h.rotation.z=Math.sin(t*30)*.045*r;ring.position.set(0,1.1,0);ring.visible=!!r;ring.scale.setScalar(1+.04*Math.sin(t*15))});
 add(3.4,leafy(.55,'#7c7fae'),-2.05,.5);add(3.4,leafy(.55,'#7c7fae'),2.05,.55)});
// S1 afraid: tent under wings of light, rain on threads
{const f=cue(1,'fear')-.4;spread('afraid',page(bands('#1f4f57','#2d6a70','#43868a','#78aaa6'),'#2d6a70'),'#4f8582',add=>{
 [[-1.2,3.75,1.7],[.3,3.95,1.9],[1.5,3.7,1.5]].forEach(([x,y,w0],i)=>add(.7,cloud(w0,['#3b5f6b','#4b727c','#355663'][i]),x,.03*i,(o,t)=>{o.position.y=y;o.position.x=x+Math.sin(t*.8+i)*.08}));
 for(let i=0;i<14;i++)add(.45+(i%3)*.12,G(rect(.014,1.1+h1(i)*.9,'#cfe4e6',.01,.005),at(ext(shp([[-.05,0],[0,-.16],[.05,0]]),'#bfe0e8',.02),0,0)),-2.05+i*.315,.02*i,(o,t)=>{o.position.y=2.0+h1(i+7)*.7+Math.sin(t*2+i)*.06});
 const hl=halo(4.4,3.6,'#ffc45e');add(.85,hl,0,0,(o,t)=>{o.position.y=2.1;hl.m.opacity=.8*io((t-f)/.7)});
 [-1,1].forEach(sd=>{const g=new T.Group;for(let i=0;i<6;i++){const a=.15+i*.24,L=2.1-i*.16,p=new T.Shape;p.moveTo(0,0);p.bezierCurveTo(L*.3,.3,L*.8,.28,L,0);p.bezierCurveTo(L*.8,-.12,L*.3,-.1,0,0);const m=ext(p,['#fff3cf','#fbe3ae','#f6d48a'][i%3],.03);g.add(at(m,0,0,.03*i,a))}g.scale.x=sd;
  add(1.15,G(g),sd*.12,0,(o,t)=>{const k=back((t-f)/.6);o.position.y=1.7;o.scale.setScalar(Math.max(k,.001));o.visible=k>.02;g.rotation.z=sd*(.12*(1-io((t-f)/.6))+Math.sin(t*1.8)*.03)})});
 add(1.5,ridge([.95,1.0,1.08,1.1,1.08,1.0,.95],'#3a706e'),0,.14);
 add(1.9,G(ext(shp([[-1.15,0],[-.75,.95],[0,1.25],[.75,.95],[1.15,0]]),'#e8c796',.07),at(ext(shp([[-1.05,0],[-.72,.86],[-.45,.95],[-.55,0]]),'#c49a68',.03),0,0,.07),at(ext(shp([[1.05,0],[.72,.86],[.45,.95],[.55,0]]),'#c49a68',.03),0,0,.07),at(ext(shp([[-.3,0],[0,.82],[.3,0]]),'#ffcf7a',.02,glow('#ffd488')),0,0,.08)),0,.2,o=>{o.position.y=1.06});
 add(2.5,ridge([1.0,1.02,1.05,1.05,1.05,1.0,.98],'#5a918a'),0,.26);add(3.05,leafy(.55,'#78aa9a'),-2.05,.36);add(3.05,leafy(.55,'#78aa9a'),2.05,.38)})}
// S2 overwhelmed: a rock rises out of the sea
{const r=cue(2,'rock')-.55;spread('rock',page(bands('#223a68','#3b5b8c','#6b8bb0','#c9b3a6'),'#3b5b8c'),'#3f7c9c',add=>{
 add(.4,cloud(1.7,'#90a4c0'),-1.2,.03,(o,t)=>{o.position.y=3.65;o.position.x=-1.2+Math.sin(t*.7)*.1});add(.45,cloud(1.4,'#a9b8cc'),1.4,.05,(o,t)=>{o.position.y=3.3;o.position.x=1.4-Math.sin(t*.7)*.1});
 const hl=halo(3.4,3.0,'#ffc05a');add(.8,hl,.1,0,(o,t)=>{o.position.y=3.3;hl.m.opacity=.95*io((t-r-.3)/.6)});
 [.95,1.2].forEach((d,i)=>add(d,waveS(1.75-i*.2,.2,2.6,i*1.1,['#2f6590','#3a7aa2'][i],2.25),0,.06+i*.04,(o,t)=>{o.position.x=Math.sin(t*1.6+i*1.7)*.12;o.position.y=Math.sin(t*2+i)*.05}));
 const R=G(ext(shp([[-1.2,0],[-1.02,.7],[-.75,1.0],[-.62,1.6],[-.25,2.05],[.35,2.1],[.6,1.7],[.82,1.1],[1.1,.65],[1.25,0]]),'#8c8794',.32),at(ext(shp([[-.98,.1],[-.6,.95],[-.45,1.55],[-.18,1.9],[-.05,1.2],[-.3,.1]]),'#aaa5b0',.02),0,0,.32),at(ext(shp([[.35,.1],[.25,.9],[.45,1.6],[.72,1.0],[.95,.1]]),'#777181',.02),0,0,.32),at(rect(.34,.1,'#6d4a34',.2),.05,2.08,.05),at(rect(.3,.36,'#ffe3a0',.16,.03),.05,2.18,.05),at(ext(shp([[-.24,0],[0,.24],[.24,0]]),'#6d4a34',.2),.05,2.54,.03));R.children[4].material=[glow('#ffe3a0'),glow('#ffe3a0')];
 add(1.55,R,0,0,(o,t)=>{const k=back((t-r)/.7);o.position.y=-2.2+3.1*k;o.visible=k>.04});
 [2.0,2.35,2.7].forEach((d,i)=>add(d,waveS(1.35-i*.13,.18,2.9,i*1.4,['#4a92b2','#69b0c4','#93cdd4'][i],2.25),0,.12+i*.05,(o,t)=>{o.position.x=Math.sin(t*1.7+i*1.9)*.13;o.position.y=Math.sin(t*2.1+i*1.3)*.05}))})}
// S3 tired: sack is set down under a tree
{const c=cue(3,'come')-.1;spread('tired',page(bands('#fbe6b8','#f7d49a','#eeb68a','#cf90a0'),'#f7d49a'),'#d2a878',add=>{
 add(.25,G(at(rays(18,.6,1.0,'#fbd98a'),0,0,-.03),circ(.52,'#fff0c0',.05)),-1.25,0,(o,t)=>{o.position.y=3.35;o.children[0].rotation.z=t*.12});
 add(.6,ridge([1.7,2.0,1.8,1.6,1.8,2.1,1.9],'#c58f98'),0,.04);add(1.0,ridge([1.35,1.3,1.4,1.5,1.45,1.5,1.6],'#a9a077'),0,.08);
 const rd=new T.Shape;rd.moveTo(-2.2,.0);rd.bezierCurveTo(-1.6,.8,-.2,.9,-.7,1.38);rd.lineTo(-.5,1.38);rd.bezierCurveTo(.4,.95,-.4,.7,-.6,0);add(1.35,ext(rd,'#f0d3a0',.03),0,.12);
 add(1.6,olive(3.3,'#5f8f5a','#82ae6c'),1.0,.14,(o,t)=>{o.position.y=.85;o.rotation.z=Math.sin(t*1.2)*.012});
 add(1.5,ridge([.9,.95,1.0,1.02,1.05,1.05,1.0],'#c39a63'),0,.14);
 add(2.05,G(at(rect(1.35,.12,'#8a5736',.3),0,.42),at(rect(.12,.45,'#6d432f',.24),-.5,0),at(rect(.12,.45,'#6d432f',.24),.5,0),at(rect(1.3,.1,'#a56f47',.08),0,.75,-.05),at(rect(.08,.4,'#6d432f',.06),-.5,.45,-.05),at(rect(.08,.4,'#6d432f',.06),.5,.45,-.05)),1.15,.22,o=>{o.position.y=1.0});
 const jr=new T.Shape;jr.moveTo(-.2,0);jr.bezierCurveTo(-.42,.3,-.3,.6,-.13,.68);jr.lineTo(-.18,.84);jr.lineTo(.18,.84);jr.lineTo(.13,.68);jr.bezierCurveTo(.3,.6,.42,.3,.2,0);add(2.2,G(ext(jr,'#4f8fae',.16),at(rect(.5,.05,'#d6ecf0',.02,.01),0,.36,.16)),.12,.26,o=>{o.position.y=1.0});
 const sk=new T.Shape;sk.moveTo(-.68,0);sk.bezierCurveTo(-.98,.5,-.7,1.05,-.22,1.18);sk.lineTo(-.34,1.48);sk.lineTo(.34,1.48);sk.lineTo(.22,1.18);sk.bezierCurveTo(.7,1.05,.98,.5,.68,0);
 add(2.35,G(ext(sk,'#b07a4a',.32),at(rect(.56,.12,'#7a4a2e',.36),0,1.12,-.02),at(rect(.42,.36,'#c9955f',.02,.03),-.12,.38,.32,.1),at(rect(.03,.5,'#8a5c38',.02,.01),.42,.3,.32,.2)),-1.12,0,(o,t)=>{const q=cl((t-c)/.42),f=q*q;o.position.y=1.0+1.75*(1-f)+Math.sin(cl((t-c-.42)/.25)*Math.PI)*.07;o.rotation.z=.16*(1-f);const s=1-.1*Math.sin(cl((t-c-.42)/.3)*Math.PI);o.scale.set(2-s,s,1)});
 for(let i=0;i<6;i++)add(2.65,circ(.1+h1(i)*.07,'#f3dcb4',.03),0,0,(o,t)=>{const q=cl((t-c-.42)/.6);o.visible=q>0&&q<1;o.position.set(-1.12+(i-2.5)*(.2+.28*q),1.05+.22*Math.sin(q*Math.PI),0);o.scale.setScalar(Math.max(1-q,.001)*1.3)});
 add(2.8,ridge([1.0,.98,1.0,1.0,1.0,.98,1.0],'#d9b27a'),0,.26);add(3.1,leafy(.5,'#9aa870'),-2.05,.36)})}
// S4 confused: signpost spins, stops on trust
{const s=cue(4,'trust');spread('confused',page(bands('#c9a8c4','#dcb8c0','#f0cfb4','#fbe6b8'),'#dcb8c0'),'#8fae7c',add=>{
 const sn=G(at(rays(20,.7,1.2,'#fbd98a'),0,0,-.03),circ(.62,'#fff0c0',.05));add(.25,sn,.95,0,(o,t)=>{o.position.y=2.5+.75*io((t-s)/.8);sn.children[0].rotation.z=t*.12});
 add(.6,ridge([2.0,2.3,1.9,1.7,1.9,2.4,2.1],'#a58bb0'),0,.04);add(.95,ridge([1.6,1.5,1.7,1.9,2.0,1.8,1.6],'#83a08c'),0,.08);
 const pa=(pts,c,m)=>{const g=new T.Shape;g.moveTo(...pts[0]);g.bezierCurveTo(...pts[1]);g.lineTo(...pts[2]);g.bezierCurveTo(...pts[3]);return ext(g,c,.03,m)};
 const pm=new T.MeshBasicMaterial({color:'#b9a98c',side:T.DoubleSide});
 add(1.25,ridge([1.6,1.65,1.75,1.85,1.9,1.85,1.7],'#93b27e'),0,.12);
 add(1.32,pa([[-.35,0],[-.1,1.0,1.7,1.1,1.0,1.86],[1.14,1.88],[2.2,1.1,.8,.8,.35,0]],'#fff',pm),0,.14,(o,t)=>{pm.color.set('#b3a284').lerp(new T.Color('#ffe39a'),io((t-s)/.6))});
 add(1.31,pa([[-.35,0],[-.3,.9,-1.4,1.0,-1.75,1.55],[-1.6,1.58],[-1.1,1.1,.2,.9,.35,0]],'#b3a284'),0,.14);
 const hl=halo(2.6,2.6,'#ffc45e');add(1.4,hl,1.2,0,(o,t)=>{o.position.y=2.0;hl.m.opacity=.6*io((t-s)/.6)});
 const arm=(c,w0)=>G(ext(shp([[-w0,-.19],[w0,-.19],[w0+.26,0],[w0,.19],[-w0,.19]]),c,.1),at(ext(shp([[-w0+.09,-.11],[w0-.03,-.11],[w0+.12,0],[w0-.03,.11],[-w0+.09,.11]]),'#fbf0dc',.01),0,0,.1));
 const A=[arm('#c4513f',.82),arm('#4f7ea3',.78),arm('#d9a441',.82)],R=[0,Math.PI,0];
 add(1.95,G(at(rect(.18,2.95,'#7a4f34',.16),0,0),at(circ(.15,'#d9a441',.14),0,3.0),...A),-.45,.2,(o,t)=>{o.position.y=.95;A.forEach((a,i)=>{a.position.set(0,2.62-i*.52,.12);const k=io((t-s+.5)/.6),fr=(i%2?-1:1)*(t-s)*5.2;a.rotation.y=(1-k)*fr+R[i]*k;a.rotation.z=.04*(1-k)*Math.sin(t*9+i)+(i==2?.16*k:0)})});
 add(2.5,ridge([1.05,1.0,1.0,1.0,1.0,1.02,1.05],'#a9c48c'),0,.24);
 [[-1.7,'#e08a82'],[1.2,'#fbf3e4'],[1.75,'#c97fa8']].forEach(([x,c],i)=>add(2.7,G(at(rect(.03,.36,'#5f8a50',.03,.01)),at(flower(.19,c),0,.42,.02)),x,.34+i*.04,(o,t)=>{o.position.y=.85;o.rotation.z=Math.sin(t*2+i)*.06}))})}
// S5 hopeless: sunrise, flowers open on fill
{const f=cue(5,'fill')-.35;spread('hope',page((x,W,H)=>{grad('#3a2f63','#8a4f7c','#e58f74','#fbd190')(x,W,H)},'#8a4f7c'),'#6f7f5a',add=>{
 const sr=rays(26,1.05,1.95,'#fbd486'),hl=halo(5.2,4.4,'#ffb14e');add(.2,hl,0,0,(o,t)=>{o.position.y=2.3;hl.m.opacity=.9*io((t-f+.3)/1.0)});
 add(.35,G(at(sr,0,0,-.03),circ(.95,'#ffe9ae',.05)),0,0,(o,t)=>{const k=io((t-f+.45)/1.0);o.position.y=1.15+1.55*k;sr.rotation.z=t*.1;sr.scale.setScalar(.5+.5*k)});
 add(.8,ridge([1.6,1.85,1.6,1.4,1.6,1.9,1.7],'#6b4a74'),0,.05);add(1.2,ridge([1.3,1.2,1.3,1.35,1.3,1.2,1.35],'#5f6b58'),0,.1);
 add(1.6,ridge([1.05,1.0,1.1,1.1,1.1,1.0,1.05],'#758a5c'),0,.14);add(2.3,ridge([.95,1.0,.98,1.0,.98,1.0,.95],'#8ba568'),0,.2);
 const C=['#e2574c','#f4c25a','#fbf3e4','#d779a4','#f08a5a','#fbf3e4','#c4513f','#f4c25a','#d779a4'];
 [[1.85,-1.75,.85,.34],[1.85,-.95,1.05,.38],[1.85,0,1.2,.44],[1.85,.95,1.0,.38],[1.85,1.75,.85,.34],[2.45,-1.4,.45,.32],[2.45,-.5,.55,.34],[2.45,.5,.5,.34],[2.45,1.4,.45,.32]].forEach(([d,x,h,r],i)=>{const fl=flower(r,C[i]),bd=el(.09,.15,'#6f9a52',.05);const L=[at(leafy(h*.7,'#6f9a52'),.02,0,-.03)];
  add(d,G(rect(.05,h,'#5f8a50',.04,.01),...L,bd,fl),x,.24+i*.02,(o,t)=>{o.position.y=.92;const k=back((t-f-i*.09)/.4);bd.position.set(0,h+.03,.02);bd.visible=k<.5;fl.position.set(0,h+.05,.05);fl.scale.setScalar(Math.max(k,.001));fl.visible=k>.02;fl.rotation.z=(1-k)*1.2;o.rotation.z=Math.sin(t*1.8+i)*.03})});
 add(3.05,leafy(.55,'#9ab274'),-2.05,.36);add(3.05,leafy(.55,'#9ab274'),2.05,.38)})}
