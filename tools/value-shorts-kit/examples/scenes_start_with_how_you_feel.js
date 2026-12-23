// Working example: the 7 scenes of video A. Copy these patterns.
// S0 hook
spread('hook',page((x,W,H)=>{grad('#f6e2b8','#fbf3e2')(x,W,H);x.translate(W/2,H*.98);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle=i%2?'rgba(201,152,60,.34)':'rgba(255,255,255,.35)';x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1300);x.lineTo(90,-1300);x.fill()}},'#fbf3e2'),'#e8c7b8',add=>{
 const stk=(s,c,x,y,d,dl,r)=>add(d,G(at(rect(.07,y,'#9b7350',.04),0,0,-.04),at(sign(s,1.86,.66,c),0,y-.1,0,r)),x,dl,(o,t,q)=>{o.rotation.z=Math.sin(t*2.1+x*3)*.025});
 stk('WORRIED','#7a4a67',-1.12,2.95,.55,.0,.04);stk('WORN OUT','#4f7ea3',1.1,3.05,.6,.08,-.03);
 stk('AFRAID','#2f7a78',-1.2,1.95,1.45,.16,-.03);stk('LONELY','#37477f',1.12,2.0,1.5,.24,.035);
 stk('HURT','#c4513f',-1.1,1.0,2.4,.32,.03);stk('GRIEVING','#75876a',1.15,1.02,2.45,.4,-.03);
 add(3.5,leafy(.75,'#87a07a'),-2,.4);add(3.6,flower(.27,'#e08a82'),-1.5,.45,o=>o.position.y=.3);add(3.6,flower(.24,'#f0b8a0'),1.85,.5,o=>o.position.y=.28);add(3.4,leafy(.6,'#9bb08a'),2.05,.5)});
// S1 worried: cell, window, chain
spread('Worried?',page(bands('#f9cf7c','#f7bd62','#f3a552','#ec8d4b'),'#f7bd62'),'#8f6a7d',add=>{
 const s=new T.Shape;s.moveTo(-2.27,0);s.lineTo(-2.27,4.15);s.lineTo(2.27,4.15);s.lineTo(2.27,0);const ho=new T.Path;ho.moveTo(-.82,1.45);ho.lineTo(-.82,2.75);ho.absarc(0,2.75,.82,Math.PI,0,true);ho.lineTo(.82,1.45);s.holes.push(ho);
 const wall=G(ext(s,'#5b3a55',.09));for(let r=0;r<10;r++)for(let c=0;c<6;c++){const x=-2+c*.8+(r%2)*.4,y=.12+r*.41;if(x>2.0||(Math.abs(x)<1.24&&y>1.0&&y<3.75))continue;if(h1(r*7+c)<.35)continue;wall.add(at(rect(.68,.3,h1(r+c*3)>.5?'#6d4866':'#4f314a',.03),x,y,.085))}
 const fr=new T.Shape;fr.moveTo(-1.0,1.3);fr.lineTo(-1.0,2.75);fr.absarc(0,2.75,1.0,Math.PI,0,true);fr.lineTo(1.0,1.3);const h2=new T.Path;h2.moveTo(-.82,1.45);h2.lineTo(-.82,2.75);h2.absarc(0,2.75,.82,Math.PI,0,true);h2.lineTo(.82,1.45);fr.holes.push(h2);wall.add(at(ext(fr,'#a77f92',.06),0,0,.09));
 [-.41,0,.41].forEach(x=>wall.add(at(rect(.07,2.1,'#2f1c2c',.05,.01),x,1.45,.02)));
 add(.18,G(at(circ(.62,'#fff1c4',.02,glow('#fff3cf')),0,2.6,-.02)),0,0);
 add(.55,wall,0,.0);
 // beam
 const bm=shp([[-.8,1.5],[.8,1.5],[1.55,0],[-1.25,0]]);add(1.35,ext(bm,'#fff',.004,glow('#ffe2a0',.2)),.1,.35,(o,t)=>o.children?.length);
 // chains
 const link=(v)=>{const s=new T.Shape,a=v?.085:.05,b=.14;s.absellipse(0,0,a+.05,b+.04,0,Math.PI*2);const h=new T.Path;h.absellipse(0,0,a-.015,b-.03,0,Math.PI*2);s.holes.push(h);return ext(s,v?'#c9bfd0':'#a99db3',.045)};
 [-1,1].forEach(sd=>{const g=new T.Group;g.add(at(circ(.16,'#a99db3',.06),0,2.75,.02));const L=[];for(let i=0;i<8;i++){const l=at(link(i%2==0),0,2.55-i*.215,.05+(i%2)*.04);g.add(l);L.push([l,l.position.y,i])}
  const br=w(1,9)+.55;add(.95,g,sd*1.62,.18,(o,t)=>{L.forEach(([l,y,i])=>{l.position.x=Math.sin(t*1.7+sd)*.02*i;l.rotation.z=0;l.position.y=y;if(i>2&&t>br){const q=t-br;l.position.y=Math.max(.12+(i%3)*.05,y-6*q*q);l.position.x+=sd*-.12*(i-2)*Math.min(q*2.2,1);l.rotation.z=Math.min(q*4,1)*(i*1.3)}})})});
 // letter + quill
 const sc=card(1.75,1.15,(x,a,b)=>{x.strokeStyle='#8a6a55';x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();let y=60+i*48;x.moveTo(50,y);for(let q=50;q<a-(i==4?200:50);q+=9)x.lineTo(q,y+Math.sin(q*.35+i)*7*(h1(q+i)*.7+.4));x.stroke()}},{bg:'#fbeecf'});
 const q=new T.Shape;q.moveTo(0,0);q.lineTo(.04,.32);q.bezierCurveTo(-.22,.7,-.05,1.25,.42,1.5);q.bezierCurveTo(.4,1.0,.3,.6,.08,.32);
 add(2.35,G(sc,at(rect(1.95,.13,'#d9b98a',.1,.06),0,1.1,-.02),at(rect(1.95,.13,'#d9b98a',.1,.06),0,-.02,-.02)),-.35,.28);
 add(2.7,G(at(rect(.42,.3,'#3c2436',.12,.08),0,0,0),at(ext(q,'#f3ede2',.03),.0,.22,-.02,-.12)),1.25,.38,(o,t)=>{o.children[1].rotation.z=-.12+Math.sin(t*5)*.05})});
// S2 worn out: eagle
spread('Worn out?',page(bands('#8ec3d8','#a9d2da','#cfe0d2','#f6dfb4','#f7c78f'),'#cfe0d2'),'#a9c3a0',add=>{
 add(.2,G(at(rays(18,.75,1.15,'#fbd98a'),0,0,-.03),circ(.66,'#fff0c0',.05)),1.05,.0,(o,t)=>{o.position.y=2.55;o.children[0].rotation.z=t*.12});
 add(.55,ridge([1.5,2.3,1.75,2.9,2.0,1.6,2.2,1.5],'#7f9fc0',{sharp:1}),0,.05);
 add(1.0,G(ridge([1.0,1.5,2.0,1.35,1.1,1.75,2.25,1.4],'#5d82a8',{sharp:1}),at(ext(shp([[-.32,-.36],[0,0],[.26,-.3],[.12,-.22],[0,-.34],[-.12,-.2]]),'#eef4f6',.03),-.98,2.0,.045),at(ext(shp([[-.3,-.36],[0,0],[.3,-.38],[.12,-.24],[0,-.36],[-.14,-.22]]),'#eef4f6',.03),1.62,2.25,.045)),0,.12);
 add(1.75,ridge([.7,1.15,1.0,.65,.85,1.2,.9,.7],'#4d8178'),0,.2);
 add(1.9,G(cypress(1.05,'#2f5e58')),-1.75,.28);add(2.1,cypress(.85,'#3a6d62'),-1.35,.3);add(2.0,cypress(.95,'#2f5e58'),1.8,.32);
 add(2.6,ridge([.45,.6,.35,.3,.4,.62,.5],'#76a884'),0,.26);
 // eagle
 const wing=()=>{const s=new T.Shape;s.moveTo(0,-.2);s.lineTo(0,.2);s.bezierCurveTo(.4,.52,.95,.56,1.55,.38);const t=[[1.38,.24],[1.42,.12],[1.2,.08],[1.18,-.05],[.96,-.04],[.9,-.17],[.68,-.12],[.58,-.24],[.36,-.16]];t.forEach(p=>s.lineTo(...p));const s2=new T.Shape;s2.moveTo(0,0);s2.lineTo(0,.19);s2.bezierCurveTo(.38,.46,.8,.48,1.2,.36);s2.bezierCurveTo(.8,.3,.4,.18,0,0);return G(ext(s,'#6b4630',.04),at(ext(s2,'#96684a',.03),0,0,.04))};
 const e=new T.Group;const bd=new T.Shape;bd.moveTo(0,.42);bd.bezierCurveTo(.2,.3,.2,-.25,.07,-.45);bd.lineTo(.26,-.85);bd.lineTo(.09,-.78);bd.lineTo(0,-.88);bd.lineTo(-.09,-.78);bd.lineTo(-.26,-.85);bd.lineTo(-.07,-.45);bd.bezierCurveTo(-.2,-.25,-.2,.3,0,.42);
 const hd=G(at(circ(.18,'#fbf5e8',.06),0,.42,.06),at(ext(shp([[-.06,0],[.06,0],[.02,-.2],[-.01,-.2]]),'#eab043',.05),.0,.4,.12),at(circ(.024,'#2b1a14',.03),-.075,.46,.11),at(circ(.024,'#2b1a14',.03),.075,.46,.11));
 const wr=new T.Group,wl=new T.Group;wr.add(wing());const L=wing();L.scale.x=-1;wl.add(L);wr.position.x=.08;wl.position.x=-.08;e.add(wr,wl,at(ext(bd,'#7d5439',.06),0,0,.02),at(ext(shp([[.24,-.84],[.09,-.78],[0,-.88],[-.09,-.78],[-.24,-.84],[-.08,-.5],[.08,-.5]]),'#fbf5e8',.03),0,0,.08),hd);
 const up=w(2,4);add(2.0,e,0,.35,(o,t)=>{const k=io((t-up+.1)/1.5);o.position.set(-.25+Math.sin(t*.9)*.12,1.55+k*1.55+Math.sin(t*3)*.05,.5);o.scale.setScalar(.95+k*.28);const f=Math.sin(t*(k>0&&k<1?9:5.2))*.42+.08;wr.rotation.set(0,-f*.9,f*.55);wl.rotation.set(0,f*.9,-f*.55);o.rotation.z=Math.sin(t*1.3)*.05});
 add(1.45,cloud(1.5,'#fbf7ee'),-1.35,.3,(o,t)=>{o.position.y=1.15;o.position.x=-1.35+Math.sin(t*.8)*.12});add(2.3,cloud(1.15,'#fffaf0'),1.35,.36,(o,t)=>{o.position.y=.95;o.position.x=1.3-Math.sin(t*.8)*.12})});
// S3 afraid: Joshua camp & river, 3 banners
spread('Afraid?',page((x,W,H)=>{bands('#173a52','#1d4a60','#276070','#3b7b7f')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<46;i++){const a=h1(i)*W,b=h1(i+90)*H*.62,r=2+h1(i+9)*4;x.beginPath();x.arc(a,b,r,0,7);x.fill()}},'#1d4a60'),'#5b9089',add=>{
 const mo=new T.Shape;mo.absarc(0,0,.5,.9,5.4);mo.absarc(.24,.02,.42,5.1,1.2,true);add(.2,ext(mo,'#fbeec0',.05),-1.4,.0,(o,t)=>{o.position.y=3.45;o.rotation.z=-.3+Math.sin(t)*.04});
 add(.55,ridge([1.3,1.7,1.45,2.05,1.7,1.35,1.9,1.5],'#2b5f73'),0,.05);add(1.0,ridge([.9,1.05,1.5,1.2,.95,1.35,1.5,1.0],'#3a7580'),0,.1);
 const fl=[['v. 6','#d98a3d',-1.42,2.0,3],['v. 7','#c55a45',0,2.45,4],['v. 9','#d98a3d',1.42,2.0,5]];const t3=w(3,4)+.35;
 fl.forEach(([s,c,x,h],i)=>add(1.6,(()=>{const cl2=new T.Shape;cl2.moveTo(-.5,0);cl2.lineTo(-.5,-1.05);cl2.lineTo(0,-.8);cl2.lineTo(.5,-1.05);cl2.lineTo(.5,0);const lab=card(.8,.42,(q,a,b)=>{q.clearRect(0,0,a,b);q.fillStyle=IVORY;q.textAlign='center';q.textBaseline='middle';q.font=`${b*.92}px Cor`;q.fillText(s,a/2,b*.5)},{bg:c,px:300,clear:1});lab.children[0].visible=false;return G(at(rect(.075,h+.2,'#caa66f',.05),0,0,-.05),at(rect(1.14,.075,'#caa66f',.05),0,h,-.01),at(ext(cl2,c),0,h+.02,.03),at(lab,0,h-.62,.035))})(),x,.2,(o,t)=>{const k=back((t-t3-i*.42)/.4);o.position.y=(k-1)*(h+.4);o.rotation.z=Math.sin(t*2.2+i)*.02}));
 const tentS=(x,d,c,dl,s=1)=>add(d,G(at(ext(shp([[-.62,0],[0,.82],[.62,0]]),c),0,0,0),at(ext(shp([[-.17,0],[0,.55],[.17,0]]),'#f7cf79',.03,glow('#ffd98c')),0,0,.045),at(ext(shp([[-.05,.75],[0,.98],[.05,.75]]),'#7a5636',.03),0,0,0)),x,dl);
 tentS(-1.55,2.35,'#efe0c4',.26);tentS(1.5,2.3,'#e6d2b0',.3);tentS(.25,2.15,'#f5ead3',.34);
 [0,1].forEach(i=>add(2.75+i*.25,waveS(.2+(1-i)*.08,.09,4,i*1.2,i?'#8fd0cf':'#62b3b8',2.25),0,.32+i*.05,(o,t)=>{o.position.x=Math.sin(t*1.8+i*2)*.05}));
 add(3.2,leafy(.6,'#2f6e63'),-2.0,.4);add(3.2,leafy(.7,'#2f6e63'),1.95,.42)});
// S4 lonely: sea, sunrise, boat
spread('Lonely?',page(bands('#2b3568','#4a4a86','#8a639a','#d98399','#f6ad86','#fbd08a'),'#8a639a'),'#3f6ea6',add=>{
 const by=w(4,5)+.2,hd=w(4,11);
 add(.25,G(at(rays(22,1.12,2.05,'#fbd486'),0,0,-.03),circ(1.02,'#ffe9ae',.05)),0,.0,(o,t)=>{const k=io((t-hd+.5)/1.2);o.position.y=1.35+io((t-by)/3.2)*.75;o.children[0].rotation.z=t*.1;o.children[0].scale.setScalar(.55+.45*k)});
 const c=['#35538f','#3d68a3','#4a86b8','#66a8c8','#93cad6'];
 [.75,1.2,1.7,2.3,2.8].forEach((d,i)=>add(d,waveS(1.25-i*.22,.17,2.1+i*.12,i*.9,c[i],2.25),0,.06*i,(o,t)=>{o.position.x=Math.sin(t*1.25+i*1.5)*.12;o.position.y=Math.sin(t*1.9+i*1.1)*.035}));
 const hu=new T.Shape;hu.moveTo(-.62,.18);hu.lineTo(.62,.18);hu.quadraticCurveTo(.46,-.2,.2,-.22);hu.lineTo(-.25,-.22);hu.quadraticCurveTo(-.5,-.18,-.62,.18);const sl=new T.Shape;sl.moveTo(.04,.28);sl.lineTo(.04,1.45);sl.quadraticCurveTo(.68,.85,.6,.32);const s2=new T.Shape;s2.moveTo(-.05,.3);s2.lineTo(-.05,1.25);s2.quadraticCurveTo(-.42,.7,-.45,.32);
 add(1.95,G(ext(hu,'#a65a3c',.1),at(rect(.05,1.45,'#6d432f',.05),0,.1,.03),at(ext(sl,'#fdf6e6'),0,0,.05),at(ext(s2,'#f3d9b4'),0,0,.05)),0,.3,(o,t)=>{o.position.set(-.75+io((t-by)/4.5)*.95,1.05+Math.sin(t*1.9+2)*.06,0);o.rotation.z=Math.sin(t*1.6)*.075});
 add(1.0,cloud(1.2,'#f9c9b4'),-1.5,.2,(o,t)=>{o.position.y=2.95;o.position.x=-1.45+t*.02%1});add(.9,cloud(.9,'#f3b0ae'),1.55,.25,(o,t)=>{o.position.y=3.35})});
// S5 hurt: sunset + torn heart
spread('Hurt, or angry?',page(bands('#5d2747','#8d3350','#c04b4b','#e5723f','#f49b45','#f9c25f'),'#c04b4b'),'#8a4a55',add=>{
 const sd=w(5,5);
 add(.22,G(at(rays(26,1.45,1.95,'#f9c65c'),0,0,-.03),circ(1.36,'#ffd873',.05)),0,0,(o,t)=>{o.position.y=2.75-io((t-sd+1.6)/3.2)*1.0;o.children[0].rotation.z=t*.08});
 add(.7,ridge([1.0,1.25,.95,1.2,1.5,1.1,1.35,1.0],'#7b2f4c'),0,.06);add(1.2,ridge([.8,.6,.85,1.0,.7,.9,1.15,.9],'#5e2542'),0,.12);
 add(1.45,cypress(1.5,'#3f1a33'),-1.8,.2);add(1.5,cypress(1.2,'#4b1f3a'),1.85,.24);
 const half=(sg)=>{const s=new T.Shape;s.moveTo(0,.72);s.bezierCurveTo(sg*.1,1.12,sg*.98,1.2,sg*.98,.52);s.bezierCurveTo(sg*.98,0,sg*.4,-.35,0,-.8);[[.12,-.5],[-.1,-.22],[.13,.08],[-.09,.38],[0,.72]].forEach(p=>s.lineTo(...p));return ext(s,'#e4574e',.07)};
 const a=G(half(-1)),b=G(half(1));const st=new T.Group;[-.36,-.07,.23,.52].forEach((y,i)=>st.add(at(rect(.44,.07,'#ffdf8c',.03,.03),0,y-.03,.075,(i%2?1:-1)*.28)));
 const hh=G(a,b,st);add(2.0,hh,0,.3,(o,t)=>{const k=io((t-sd-.1)/1.1);o.position.y=1.5+Math.sin(t*2)*.03;const q=1-k;a.position.x=-.3*q;b.position.x=.3*q;a.rotation.z=.2*q;b.rotation.z=-.2*q;st.children.forEach((c,i)=>{const z=back((t-sd-.9-i*.16)/.25);c.scale.set(Math.max(z,.001),1,1);c.visible=z>.01});const p=1+.05*Math.max(0,Math.sin((t-sd-1.6)*5))*(t>sd+1.6?1:0);o.scale.setScalar(p)});
 add(2.75,ridge([.4,.5,.32,.28,.33,.5,.42],'#a35a5a'),0,.3);add(3.05,leafy(.62,'#6f3147'),-1.95,.36);add(3.05,leafy(.55,'#6f3147'),1.95,.4)});
// S6 grieving: cave, stone, rain
spread('Grieving?',page(bands('#8fa0b8','#a5b0c0','#bfc3c6','#d8d3c5','#ece0c4'),'#bfc3c6'),'#a3b08c',add=>{
 const wp=w(6,12);
 add(.45,ridge([1.6,2.1,1.8,2.3,2.0,1.7],'#9aa7a6'),0,0);
 const c=new T.Shape;c.moveTo(-2.25,0);c.lineTo(-2.25,1.3);c.bezierCurveTo(-1.7,2.6,-.9,2.95,0,2.95);c.bezierCurveTo(1.1,2.95,1.9,2.3,2.25,1.1);c.lineTo(2.25,0);const o1=new T.Path;o1.moveTo(-.78,.02);o1.lineTo(-.78,1.05);o1.absarc(0,1.05,.78,Math.PI,0,true);o1.lineTo(.78,.02);c.holes.push(o1);
 const fr=new T.Shape;fr.moveTo(-.98,0);fr.lineTo(-.98,1.05);fr.absarc(0,1.05,.98,Math.PI,0,true);fr.lineTo(.98,0);fr.lineTo(.78,0);fr.lineTo(.78,1.05);fr.absarc(0,1.05,.78,0,Math.PI);fr.lineTo(-.78,0);
 const lg=glow('#ffd98a');add(.95,ext(shp([[-.9,0],[.9,0],[.9,1.95],[-.9,1.95]]),'#fff',.01,lg),0,.05,(o,t)=>{const k=io((t-wp+.9)/1.1);lg.color.set('#4a4550').lerp(new T.Color('#ffe2a0'),k)});
 const cave=G(ext(c,'#8b8478',.1),at(ext(fr,'#b3aa99',.06),0,0,.1));[[-1.6,.7,.4],[1.5,.9,.36],[-1.3,1.7,.34],[1.15,1.9,.4],[0,2.4,.42]].forEach(([x,y,r],i)=>{const s=new T.Shape;s.absellipse(0,0,r,r*.55,0,Math.PI*2);cave.add(at(ext(s,i%2?'#7c756a':'#99917f',.03),x,y,.1,.2*i))});add(1.05,cave,0,.06);
 const bmM=glow('#ffe2a0',.0);bmM.transparent=true;bmM.depthWrite=false;add(1.5,ext(shp([[-.7,1.5],[.7,1.5],[1.5,-.0],[-1.5,0]]),'#fff',.004,bmM),0,.1,(o,t)=>{bmM.opacity=.13*io((t-wp+.3)/1.2)});
 const st=G(circ(.92,'#c9c0ad',.13),at(circ(.6,'#bab09c',.03),0,0,.13),at(circ(.2,'#a99f8c',.03),.2,.1,.16));add(1.4,st,0,.16,(o,t)=>{const k=io((t-wp+.9)/1.3);o.position.set(k*1.52,.93,0);o.rotation.z=-k*1.7});
 add(1.8,olive(1.5,'#7d946f','#92a67f'),-1.75,.24);add(2.2,cypress(1.25,'#566f58'),1.95,.26);
 [[-1.35,2.9,.9],[-.55,3.35,1.1],[.35,3.05,.8],[1.05,3.45,1.2],[1.7,2.85,.9]].forEach(([x,y,s],i)=>{const d=new T.Shape;d.moveTo(0,.34);d.bezierCurveTo(.06,.16,.18,.06,.18,-.06);d.absarc(0,-.06,.18,0,-Math.PI,true);d.bezierCurveTo(-.18,.06,-.06,.16,0,.34);add(1.7,G(at(ext(d,'#5f86b0',.05),0,0,0,0,s),at(rect(.012,1.6,'#f5efe2',.01,.001),0,.33*s,.02)),x,.3+i*.06,(o,t)=>{o.position.y=y+Math.sin(t*1.6+i*1.7)*.09;o.rotation.z=Math.sin(t*1.2+i)*.05})});
 add(2.8,ridge([.42,.3,.34,.28,.36,.45],'#8aa078'),0,.28);[-1.6,-1.15,1.4].forEach((x,i)=>add(3.05,G(at(rect(.035,.35,'#6f8a60',.03,.01),0,0,0),at(flower(.16,'#fdf6ea'),0,.4,.02)),x,.36+i*.04))});
