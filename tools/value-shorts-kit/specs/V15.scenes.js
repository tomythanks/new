// V15 God Gave Them One New Word. 6 scenes.
const tentF=(s,c,c2,gl)=>G(ext(shp([[-1.15*s,0],[-.75*s,.95*s],[0,1.25*s],[.75*s,.95*s],[1.15*s,0]]),c,.07),at(ext(shp([[-1.05*s,0],[-.72*s,.86*s],[-.45*s,.95*s],[-.55*s,0]]),c2,.03),0,0,.07),at(ext(shp([[1.05*s,0],[.72*s,.86*s],[.45*s,.95*s],[.55*s,0]]),c2,.03),0,0,.07),at(ext(shp([[-.3*s,0],[0,.82*s],[.3*s,0]]),gl,.02,glow(gl)),0,0,.08));
const mini=(c)=>G(ext(shp([[-.27,0],[0,.4],[.27,0]]),c,.04),at(ext(shp([[-.08,0],[0,.25],[.08,0]]),'#ffd98c',.02,glow('#ffd98c')),0,0,.045));
const burst=(a,b,r1,r2,n,W2=70)=>page((x,W,H)=>{grad(a,b)(x,W,H);x.translate(W/2,H*.55);for(let i=0;i<n;i++){x.rotate(2*Math.PI/n);x.fillStyle=i%2?r1:r2;x.beginPath();x.moveTo(0,0);x.lineTo(-W2,-1300);x.lineTo(W2,-1300);x.fill()}},b);
// S0 hook: four name tags on strings, flip to gold on "new"
{const nw=cue(0,'new');spread('hook',burst('#f6e2b8','#fbf3e2','rgba(201,152,60,.30)','rgba(255,255,255,.35)',24),'#e8c7b8',add=>{
 const tag=(s,c)=>{const cd=card(1.95,1.2,(x,a,b)=>{x.strokeStyle='rgba(255,240,205,.75)';x.lineWidth=5;x.strokeRect(14,14,a-28,b-28);x.fillStyle='#f7ecd2';x.beginPath();x.arc(a/2,44,15,0,7);x.fill();x.textAlign='center';x.textBaseline='middle';x.fillStyle=IVORY;fit(x,s,'Cor',b*.5,a*.84);x.fillText(s,a/2,b*.6)},{bg:c});
  const bk=card(1.95,1.2,(x,a,b)=>{const g=x.createLinearGradient(0,0,a,b);g.addColorStop(0,'#f0cd74');g.addColorStop(1,'#d9a441');x.fillStyle=g;x.fillRect(0,0,a,b);x.strokeStyle='#fff3cf';x.lineWidth=6;x.strokeRect(14,14,a-28,b-28);x.fillStyle='#8a6018';x.beginPath();x.arc(a/2,44,15,0,7);x.fill()},{bg:'#e2b04c'});bk.rotation.y=Math.PI;return G(cd,bk)};
 [['ABRAM','#37477f',-1.1,2.72,.7],['SARAI','#8f4a63',1.1,2.66,.75],['JACOB','#2f7a78',-1.1,1.0,1.5],['SIMON','#a4553d',1.1,.94,1.55]].forEach(([s,c,x,y,d],i)=>{
  const tg=tag(s,c),str=rect(.03,.55,'#8a6246',.02,.01);str.position.y=1.12;const sp=new T.Group;sp.add(tg);const hang=G(sp,str);
  add(d,G(at(hang,0,y)),x,i*.08,(o,t)=>{hang.rotation.z=Math.sin(t*2+i*1.5)*.03;sp.rotation.y=Math.PI*io((t-nw+.35-i*.09)/.55)})});
 add(.66,rect(4.3,.05,'#8a6246',.03,.02),0,0,o=>{o.position.y=4.32});add(1.46,rect(4.3,.05,'#8a6246',.03,.02),0,.1,o=>{o.position.y=2.6});
 add(3.6,leafy(.62,'#87a07a'),-2.05,.5);add(3.6,flower(.24,'#e08a82'),-1.6,.52,o=>o.position.y=.28);add(3.6,flower(.22,'#f0b8a0'),1.65,.56,o=>o.position.y=.26);add(3.6,leafy(.6,'#9bb08a'),2.0,.54)})}
// S1 Abraham: terebinth, tent, small tents fill the hills on "many"
{const mn=cue(1,'many')-.35;spread('abraham',page((x,W,H)=>{bands('#141c46','#1f2b62','#33407e','#5a5b93')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<60;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.55,2+h1(i+9)*4,0,7);x.fill()}},'#1f2b62'),'#6f6a86',add=>{
 for(let i=0;i<9;i++)add(.2,star(.07+h1(i+4)*.08,'#fff',glow('#ffe9a8')),(h1(i+31)-.5)*4,.02*i,(o,t)=>{o.position.y=3.0+h1(i+55)*1.2;o.scale.setScalar(1+.14*Math.sin(t*4+i))});
 add(.6,ridge([2.0,2.25,2.05,2.3,2.1,2.2,2.0],'#3a4584'),0,.04);add(1.1,ridge([1.5,1.65,1.5,1.45,1.6,1.7,1.55],'#4c5290'),0,.08);
 [[.7,-1.75,2.02],[.7,-1.05,2.04],[.7,-.3,2.05],[.7,.45,2.12],[.7,1.15,2.0],[.7,1.85,1.98],[1.2,-1.9,1.4],[1.2,-1.25,1.45],[1.2,-.5,1.35],[1.2,.15,1.3],[1.2,.85,1.42],[1.2,1.6,1.5]].forEach(([d,x,y],i)=>add(d,mini(['#efd9ac','#e2bf8b','#f5e6c6'][i%3]),x,0,(o,t)=>{const k=back((t-mn-i*.07)/.3);o.position.y=y;o.scale.setScalar(Math.max(k,.001));o.visible=k>.02}));
 add(1.7,ridge([.95,1.0,1.05,1.0,.95,1.0,.9],'#6a648f'),0,.12);
 add(2.0,tree(2.5),1.25,.2,(o,t)=>{o.position.y=.55;o.rotation.z=Math.sin(t*1.2)*.012});
 add(2.35,tentF(1.12,'#e0bf8c','#b98f60','#ffcf7a'),-.7,.26,o=>{o.position.y=.98});
 add(2.3,ridge([.95,1.0,1.02,1.0,.95,.8,.7],'#7d728f'),0,.24);
 add(3.05,leafy(.5,'#8a86a4'),-2.05,.36);add(3.05,leafy(.5,'#8a86a4'),2.05,.38)})
function tree(h){return olive(h,'#4f7d6c','#6a9880')}}
// S2 Sarah: striped tent door, bread on a low table, cradle rocks on "mother"
{const mo=cue(2,'mother')-.3;spread('sarah',page(bands('#f8dcae','#f5c795','#eeab84','#e0917c'),'#f5c795'),'#cf9c78',add=>{
 add(.25,G(at(rays(18,.6,1.0,'#fff',glow('#fbdc98')),0,0,-.03),circ(.5,'#fff',.05,glow('#fff0c4'))),.25,0,(o,t)=>{o.position.y=2.45;o.children[0].rotation.z=t*.1});
 add(.6,ridge([1.7,1.95,1.75,1.65,1.8,2.0,1.7],'#c97f6c'),0,.05);
 // canopy and curtains
 const cn=G(ext(shp([[-2.3,2.95],[0,4.15],[2.3,2.95],[2.3,3.25],[0,4.45],[-2.3,3.25]]),'#8f4a63',.1));for(let i=0;i<10;i++){const s=new T.Shape,x=-2.3+i*.46;s.moveTo(x,3.3);s.lineTo(x+.46,3.3);s.lineTo(x+.46,3.02);s.quadraticCurveTo(x+.23,2.78,x,3.02);cn.add(at(ext(s,i%2?'#fbf0dc':'#b8586a',.05),0,0,.1))}
 add(1.0,cn,0,.08);
 [-1,1].forEach(sd=>{const g=new T.Group;for(let i=0;i<5;i++){const a=sd*(2.25-i*.24),b=sd*(2.25-(i+1)*.24),s=new T.Shape,k=.14*i;s.moveTo(a,0);s.lineTo(a,3.2);s.lineTo(b,3.2);s.quadraticCurveTo(b+sd*k*.6,1.9,b+sd*(k*1.2),1.35);s.quadraticCurveTo(b+sd*k*.9,.6,b+sd*k*.4,0);g.add(at(ext(s,i%2?'#fbf0dc':'#b8586a',.05),0,0,-.012*i))}g.add(at(rect(.95,.13,'#d9a441',.05),sd*1.83,1.3,.09));add(1.25,g,0,.14,(o,t)=>{o.rotation.z=sd*Math.sin(t*1.5)*.008})});
 // cradle on a block
 add(1.95,ridge([.9,.95,.98,1.0,.98,.95,.9],'#b9805f'),0,.2);
 const cr=G(at(ext(shp([[-.92,1.0],[-.72,.25],[.72,.25],[.92,1.0]]),'#a56f47',.3),0,0),at(ext(shp([[-.83,.92],[-.66,.34],[.66,.34],[.83,.92]]),'#c08a5c',.03),0,0,.3));[-.42,-.14,.14,.42].forEach(x=>cr.add(at(rect(.05,.56,'#8a5736',.03,.01),x,.35,.33)));
 const hood=new T.Shape;hood.moveTo(-.98,.95);hood.quadraticCurveTo(-1.0,1.75,-.3,1.72);hood.quadraticCurveTo(-.5,1.35,-.42,.95);cr.add(at(ext(hood,'#8a5736',.3),0,0));
 const bl=new T.Shape;bl.moveTo(-.45,.98);bl.quadraticCurveTo(.2,1.32,.88,1.0);bl.lineTo(.74,.52);bl.quadraticCurveTo(.3,.75,-.1,.62);cr.add(at(ext(bl,'#fbf0dc',.05),0,0,.34));
 const rk=new T.Shape;rk.absarc(0,1.75,1.72,Math.PI*1.5-.52,Math.PI*1.5+.52,false);rk.absarc(0,1.75,1.86,Math.PI*1.5+.52,Math.PI*1.5-.52,true);cr.add(at(ext(rk,'#7a4a2e',.36),0,.08));
 add(2.1,G(cr),-.42,.24,(o,t)=>{o.position.y=.98;const q=Math.max(0,t-mo);cr.rotation.z=Math.sin(q*4.2)*.13*io(q/.4)});
 // table and bread
 const lf=(c)=>{const s=new T.Shape;s.absellipse(0,0,.27,.16,0,Math.PI*2);const g=G(ext(s,c,.1));[-.1,0,.1].forEach(x=>g.add(at(rect(.03,.15,'#f0cf98',.02,.01),x,-.06,.1,-.3)));return g};
 add(2.5,G(at(rect(1.05,.12,'#8a5736',.3),0,.42),at(rect(.1,.45,'#6d432f',.2),-.4,0),at(rect(.1,.45,'#6d432f',.2),.4,0),at(lf('#c98a4a'),-.2,.68,.1),at(lf('#d99a55'),.24,.67,.14)),1.35,.32,o=>{o.position.y=.85});
 add(2.48,ridge([.5,.6,.7,.8,.92,.98,.95],'#a8704f'),0,.3);
 add(3.05,flower(.2,'#fbf0dc'),-2.0,.4,o=>{o.position.y=.3})})}
// S3 Israel: river ford, staff, dawn grows on "prince"
{const pr=cue(3,'prince')-.45;spread('israel',page(bands('#2a3365','#4f4b86','#8d6598','#d08a94','#f3b58c'),'#4f4b86'),'#7f7f8c',add=>{
 add(.25,G(at(rays(24,.95,1.75,'#fbd486'),0,0,-.03),circ(.86,'#ffe9ae',.05)),.35,0,(o,t)=>{const k=io((t-pr)/1.3);o.position.y=1.3+k*1.65;o.children[0].rotation.z=t*.1;o.children[0].scale.setScalar(.55+.45*k)});
 add(.65,ridge([1.9,2.3,1.95,1.6,1.7,2.1,2.4],'#5b4a80'),0,.04);add(1.05,ridge([1.5,1.7,1.3,1.1,1.25,1.6,1.8],'#6f5a8c'),0,.08);
 [1.4,1.75,2.1].forEach((d,i)=>add(d,waveS(1.2-i*.1,.09,4.2,i*1.1,['#4d78a6','#6596b8','#8fbcca'][i],2.25),0,.12+i*.05,(o,t)=>{o.position.x=Math.sin(t*1.5+i*1.7)*.09}));
 // bank with the staff planted in it
 const bk=new T.Shape;bk.moveTo(-2.27,0);bk.lineTo(-2.27,1.5);bk.bezierCurveTo(-1.6,1.62,-.7,1.5,-.1,1.05);bk.bezierCurveTo(.3,.7,.6,.4,1.0,0);add(2.4,ext(bk,'#8d6f5e',.08),0,.24);
 const cane=new T.Shape;cane.moveTo(-.07,0);cane.lineTo(-.07,2.35);cane.bezierCurveTo(-.07,2.95,.72,2.95,.7,2.4);cane.lineTo(.55,2.38);cane.bezierCurveTo(.55,2.72,.1,2.72,.09,2.35);cane.lineTo(.08,0);
 add(2.3,G(ext(cane,'#c08a52',.1),at(rect(.24,.09,'#8f4a63',.13,.02),.0,1.62,-.01),at(rect(.24,.09,'#d9a441',.13,.02),0,1.76,-.01)),-.85,.3,(o,t)=>{o.position.y=1.15;o.rotation.z=-.07+Math.sin(t*1.4)*.008});
 [[1.15,.95,.3],[1.75,1.02,.36],[.6,.9,.22]].forEach(([x,y,r],i)=>{const s=new T.Shape;s.absellipse(0,0,r,r*.6,0,Math.PI*2);add(2.25,ext(s,i%2?'#8b8798':'#a19cab',.1),x,.32+i*.03,o=>{o.position.y=y+.12})});
 add(2.75,leafy(1.5,'#6f8a70'),-2.0,.36,(o,t)=>{o.rotation.z=Math.sin(t*1.8)*.03;o.position.y=.4});add(2.8,leafy(1.1,'#829c7c'),-1.72,.38,(o,t)=>{o.rotation.z=Math.sin(t*1.8+1)*.03;o.position.y=.4});add(3.05,ridge([.34,.24,.2,.22,.3],'#8a7684'),0,.3)})}
// S4 Cephas: boat, nets, a great stone rises on "stone"
{const st=cue(4,'stone')-.5;spread('cephas',page(bands('#a9dbe0','#c5e6de','#e8eed0','#f9e2b0'),'#c5e6de'),'#e2c592',add=>{
 add(.25,G(at(rays(18,.55,.92,'#fbd98a'),0,0,-.03),circ(.46,'#fff0c0',.05)),1.4,0,(o,t)=>{o.position.y=3.6;o.children[0].rotation.z=t*.12});
 add(.3,cloud(1.2,'#fffaf0'),-1.3,.05,(o,t)=>{o.position.y=3.55;o.position.x=-1.3+Math.sin(t*.7)*.1});
 add(.55,ridge([1.9,2.15,2.0,1.8,1.95,2.2,2.0],'#8fb8a6'),0,.03);
 [.9,1.2].forEach((d,i)=>add(d,waveS(1.6-i*.2,.1,3.6,i*1.2,['#3f8aa6','#63aebd'][i],2.25),0,.08+i*.04,(o,t)=>{o.position.x=Math.sin(t*1.5+i*1.7)*.09}));
 const hu=new T.Shape;hu.moveTo(-1.25,.72);hu.quadraticCurveTo(0,.42,1.25,.78);hu.quadraticCurveTo(1.0,0,.55,-.05);hu.lineTo(-.6,-.05);hu.quadraticCurveTo(-1.05,.02,-1.25,.72);const sl=new T.Shape;sl.moveTo(.06,.75);sl.lineTo(.06,2.4);sl.quadraticCurveTo(1.0,1.6,.95,.82);
 add(1.55,G(ext(hu,'#a65a3c',.12),at(rect(2.0,.07,'#d98d5c',.03,.02),0,.28,.12),at(rect(.07,2.25,'#6d432f',.06),0,.4,-.05),at(ext(sl,'#fdf6e6',.04),0,0,-.02)),-.95,.16,(o,t)=>{o.position.y=1.32+Math.sin(t*1.9)*.04;o.rotation.z=Math.sin(t*1.5)*.03});
 add(1.95,ridge([.95,.9,.95,1.0,1.02,1.05,1.0],'#efd6a3'),0,.2);
 // net drying on two poles
 const nt=new T.Group;nt.add(at(rect(.07,1.35,'#8a6246',.05),-.6,0),at(rect(.07,1.35,'#8a6246',.05),.6,0));for(let i=0;i<7;i++){nt.add(at(rect(.022,1.45,'#6f7f8a',.015,.005),-.52+i*.17,.2,.03,-.5+.0*i));nt.add(at(rect(.022,1.45,'#6f7f8a',.015,.005),.52-i*.17,.2,.04,.5))}
 nt.children.slice(2).forEach(m=>{m.scale.y=.62});
 add(1.75,nt,1.5,.24,o=>{o.position.y=1.0});
 const s=new T.Shape;s.moveTo(-1.3,0);s.bezierCurveTo(-1.5,.75,-1.0,1.5,-.15,1.62);s.bezierCurveTo(.75,1.75,1.45,1.15,1.35,0);const hi=new T.Shape;hi.moveTo(-.95,.75);hi.bezierCurveTo(-.8,1.2,-.4,1.42,.1,1.44);hi.bezierCurveTo(-.25,1.25,-.6,1.05,-.95,.75);
 add(2.4,G(ext(s,'#b9b1a4',.3),at(ext(hi,'#dcd6ca',.03),0,0,.3),at(rect(.5,.04,'#958c7e',.02,.02),.45,.85,.3,-.2),at(rect(.34,.04,'#958c7e',.02,.02),.72,1.05,.3,.35)),.35,0,(o,t)=>{const k=back((t-st)/.55);o.position.y=-1.8+2.75*k;o.visible=k>.05});
 add(2.75,ridge([1.0,.98,1.0,1.02,1.0,.98,1.0],'#e2c088'),0,.26);
 add(3.05,leafy(.55,'#9aa870'),-2.05,.36)})}
// S5 the white stone
{const nw=cue(5,'new')-.4;spread('newname',burst('#5b2f55','#8a4a67','rgba(246,210,130,.34)','rgba(255,255,255,.05)',28,60),'#a56a78',add=>{
 const gm=glow('#ffe9b0',.0);gm.transparent=true;gm.depthWrite=false;gm.blending=T.AdditiveBlending;
 add(.3,G(at(rays(24,1.25,2.05,'#f3cf7a'),0,0,-.03),circ(1.15,'#f6dc9a',.05)),0,0,(o,t)=>{o.position.y=2.55;const k=io((t-nw)/.7);o.children[0].rotation.z=t*.14;o.scale.setScalar(.62+.38*k)});
 const cu=new T.Shape;cu.moveTo(-1.65,.12);cu.quadraticCurveTo(-1.95,.95,-1.45,.88);cu.quadraticCurveTo(0,.55,1.45,.88);cu.quadraticCurveTo(1.95,.95,1.65,.12);cu.quadraticCurveTo(0,-.12,-1.65,.12);
 add(1.6,G(ext(cu,'#7d2747',.3),at(ext(shp([[-1.5,.2],[1.5,.2],[1.5,.27],[-1.5,.27]]),'#d9a441',.03),0,0,.3),at(circ(.13,'#d9a441',.1),-1.7,.85,.15),at(circ(.13,'#d9a441',.1),1.7,.85,.15)),0,.1,o=>{o.position.y=1.0});
 add(1.5,rect(2.5,1.1,'#c49355',.35,.03),0,.06);
 const s=new T.Shape;s.moveTo(-.95,.55);s.bezierCurveTo(-1.0,-.05,.95,-.1,1.0,.5);s.bezierCurveTo(1.05,1.25,.5,1.6,0,1.58);s.bezierCurveTo(-.6,1.56,-.9,1.2,-.95,.55);const hi=new T.Shape;hi.moveTo(-.72,.8);hi.bezierCurveTo(-.65,1.2,-.35,1.4,.05,1.42);hi.bezierCurveTo(-.25,1.25,-.5,1.08,-.72,.8);
 add(1.75,G(ext(s,'#fffdf6',.3),at(ext(hi,'#ffffff',.02,glow('#ffffff')),0,0,.3),at(ext(s,'#fff',.004,gm),0,0,.32)),0,.18,(o,t)=>{const k=io((t-nw)/.7);o.position.y=1.62+.18*k+Math.sin(t*1.8)*.02;gm.opacity=k*(.2+.08*Math.sin(t*3))});
 for(let i=0;i<10;i++)add(1.2+(i%3)*.5,star(.07+h1(i)*.07,'#fff',glow('#ffe9a8')),(i%2?1:-1)*(1.2+h1(i+7)*.9),0,(o,t)=>{const k=back((t-nw-.2-i*.07)/.3);o.position.y=1.7+h1(i+20)*2.2;o.scale.setScalar(Math.max(k,.001)*(1+.2*Math.sin(t*4+i)));o.visible=k>.02});
 add(2.95,leafy(.7,'#c08a92'),-2.0,.36);add(2.95,leafy(.7,'#c08a92'),2.0,.4)})}
