// V12 The Whole Bible in 7 Pictures. Second full example.
const tree=(h,c1,c2,fr)=>{const o=olive(h,c1,c2);if(fr)[[-.27,.7],[.05,.62],[.27,.7],[-.05,.9],[.16,.88],[-.12,.76]].forEach(([x,y])=>o.add(at(circ(.05*h,fr,.03),x*h,y*h,.2)));return o};
const wall=(pts,c,t=.07)=>ext(shp(pts),c,t);
const night=(...c)=>page((x,W,H)=>{bands(...c)(x,W,H)},c[1]);
const hill=(h,c)=>ridge([h*.55,h*.8,h,h*.95,h*.7,h*.6],c);
// S0 hook: 7 little icon cards on sticks, one thread
spread('hook',page((x,W,H)=>{grad('#f6e2b8','#fbf3e2')(x,W,H);x.translate(W/2,H*.98);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle=i%2?'rgba(201,152,60,.34)':'rgba(255,255,255,.35)';x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1300);x.lineTo(90,-1300);x.fill()}},'#fbf3e2'),'#e8c7b8',add=>{
 const ic=[()=>tree(.72,'#6f9a62','#8db27a','#d9553f'),()=>at(star(.29,'#f6d47a'),0,.44),()=>G(waveS(.34,.12,9,0,'#4f8fae',.4),at(waveS(.18,.1,9,1,'#8fd0cf',.4),0,0,.05)),()=>at(wall([[-.34,0],[-.4,.5],[-.18,.28],[0,.58],[.18,.28],[.4,.5],[.34,0]],'#d9a441'),0,.08),()=>G(at(rect(.72,.26,'#8a6246',.06),0,.22),at(rect(.07,.24,'#6d4a34',.05),-.24,0),at(rect(.07,.24,'#6d4a34',.05),.24,0),at(ext(shp([[-.32,.46],[-.2,.62],[0,.56],[.2,.64],[.32,.46]]),'#f3cf7a',.05),0,0,.03)),()=>{const s=new T.Shape;s.absarc(0,.02,.38,0,Math.PI);s.lineTo(.38,.02);const d=new T.Shape;d.absarc(0,.02,.2,0,Math.PI);return G(ext(s,'#9a9181',.05),at(ext(d,'#ffe7a8',.02,glow('#ffe7a8')),0,0,.06))},()=>G(at(rect(.78,.4,'#e0b45c',.05),0,0),at(rect(.2,.66,'#eac373',.05),-.3,0,.02),at(rect(.2,.66,'#eac373',.05),.3,0,.02),at(rect(.18,.28,'#fff3cf',.02),0,0,.07))];
 const col=['#e6efd9','#33457a','#dcebee','#6b3b52','#f3e2c4','#dfe4e6','#f7ead0'],X=[-1.62,-.54,.54,1.62,-1.12,0,1.12],Y=[2.5,2.72,2.72,2.5,1.02,1.18,1.02];
 ic.forEach((f,i)=>{const c=card(.96,1.12,(q,a,b)=>{q.strokeStyle='#b98a33';q.lineWidth=5;q.strokeRect(10,10,a-20,b-20);q.fillStyle=i==1||i==3?'#f6e2b0':'#7a4a57';q.textAlign='center';q.font=`${b*.2}px Cor`;q.fillText(String(i+1),a/2,b*.95)},{bg:col[i]});
  add(i<4?.7+i*.03:2.1+i*.03,G(at(rect(.06,Y[i]+.1,'#9b7350',.03),0,0,-.04),at(G(c,at(f(),0,.3,.07)),0,Y[i]-.1)),X[i],i*.09,(o,t)=>{o.rotation.z=Math.sin(t*2+i*1.4)*.02})});
 add(3.6,leafy(.62,'#87a07a'),-2.05,.6);add(3.6,flower(.24,'#e08a82'),-1.65,.62,o=>o.position.y=.28);add(3.6,flower(.22,'#f0b8a0'),1.7,.66,o=>o.position.y=.26);add(3.6,leafy(.6,'#9bb08a'),2.05,.64)});
// S1 garden
{const lv=cue(1,'leave')-.5;spread('garden',page(bands('#a8d8d2','#c4e4cf','#e6efc2','#f8e6ae'),'#c4e4cf'),'#8fb978',add=>{
 add(.3,G(at(rays(18,.6,1.0,'#fbd98a'),0,0,-.03),circ(.52,'#fff0c0',.05)),1.35,0,(o,t)=>{o.position.y=3.35;o.children[0].rotation.z=t*.12});
 add(.55,ridge([1.7,2.1,1.8,2.3,1.9,2.2,1.7],'#93c39a'),0,.05);add(1.0,G(cypress(2.1,'#4b8a63')),-1.9,.1);add(1.0,cypress(1.8,'#5b9a70'),1.95,.12);
 add(1.25,ridge([1.0,.8,.6,.55,.7,.95,1.1],'#6fae7c'),0,.12);
 add(1.7,tree(2.75,'#5f9a5a','#82b56c','#d9483b'),0,.2,(o,t)=>{o.rotation.z=Math.sin(t*1.2)*.012});
 // river
 const r=new T.Shape;r.moveTo(-.9,0);r.bezierCurveTo(-.6,.25,.6,.3,1.0,.5);r.lineTo(2.2,.5);r.lineTo(2.2,0);add(2.4,ext(r,'#6cb8c4'),0,.28,(o,t)=>{o.position.x=Math.sin(t*1.6)*.05});
 [[-1.55,'#e08a82'],[-1.05,'#f4c25a'],[.9,'#c97fa8'],[1.5,'#fbf3e4']].forEach(([x,c],i)=>add(2.85,G(at(rect(.03,.36,'#5f8a50',.03,.01)),at(flower(.19,c),0,.42,.02)),x,.34+i*.04,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.06}));
 // gate leaves slide shut
 [-1,1].forEach(sd=>{const g=new T.Group;for(let i=0;i<5;i++){const h=1.75-.12*Math.abs(i-(sd<0?4:0));g.add(at(rect(.09,h,'#c99a3c',.05),sd*(.16+i*.24),0))}g.add(at(rect(1.12,.09,'#b98a33',.06),sd*.62,.35,.02),at(rect(1.12,.09,'#b98a33',.06),sd*.62,1.25,.02));add(3.05,g,0,.3,(o,t)=>{o.position.x=sd*(1-io((t-lv+.35)/.7))*1.5})})})}
// S2 promise: stars
{const s0=cue(2,'looks');spread('promise',night('#141c46','#1c2759','#2a3a72','#4a5490'),'#6d6a86',add=>{
 for(let i=0;i<34;i++){const x=(h1(i+3)-.5)*4.2,y=1.55+h1(i+71)*2.6,r=.05+h1(i+9)*.09;add(.25+h1(i)*.7,G(star(r,'#fff',glow('#ffe9a8'))),x,0,(o,t)=>{const k=back((t-s0-i*.055)/.25);o.position.y=y;o.scale.setScalar(Math.max(k,.001)*(1+.12*Math.sin(t*4+i)));o.visible=k>.02;o.rotation.z=.2*i})}
 add(1.0,ridge([.9,1.15,.95,1.3,1.0,1.2,.9],'#2f3f78'),0,.06);add(1.5,ridge([.7,.55,.75,.6,.8,.65],'#4b4f82'),0,.12);
 add(2.2,G(ext(shp([[-1.15,0],[-.75,.95],[0,1.25],[.75,.95],[1.15,0]]),'#d9b98a',.07),at(ext(shp([[-1.05,.0],[-.72,.86],[-.45,.95],[-.55,0]]),'#b98f60',.03),0,0,.07),at(ext(shp([[1.05,.0],[.72,.86],[.45,.95],[.55,0]]),'#b98f60',.03),0,0,.07),at(ext(shp([[-.3,0],[0,.82],[.3,0]]),'#ffcf7a',.02,glow('#ffd488')),0,0,.08),at(rect(.05,1.4,'#7a5636',.04),0,0,-.05),at(ext(shp([[-1.9,-.8],[-1.4,.03],[1.4,.03],[1.9,-.8]]),'#6d6a86',.05),0,0,-.02)),-.45,.2,o=>{o.position.y=.78});
 add(2.0,tree(2.15,'#4c6f68','#5f8478'),1.55,.26);add(3.0,leafy(.5,'#55707a'),-2.0,.36);add(3.0,ridge([.3,.22,.28,.2,.3],'#8a7f92'),0,.3)})}
// S3 sea
{const op=cue(3,'opens');spread('sea',page(bands('#f7d9a0','#f4c18c','#e9a07c','#cf7f7c'),'#f4c18c'),'#d8b98a',add=>{
 add(.25,G(at(rays(20,.75,1.35,'#fbe0a0'),0,0,-.03),circ(.68,'#fff3cf',.05)),0,0,(o,t)=>{o.position.y=2.2;o.children[0].rotation.z=t*.1});
 add(.6,ridge([.8,.95,.7,.6,.75,1.0,.85],'#b7797a'),0,.05);
 [-1,1].forEach(sd=>[0,1,2].forEach(i=>{const h=3.3-i*.55,c=['#2f6f94','#3f8fae','#74bcc8'][i],s=new T.Shape;s.moveTo(sd*2.4,0);s.lineTo(sd*2.4,h);s.bezierCurveTo(sd*1.4,h+.25,sd*.4,h+.1,sd*-.05,h-.5);s.bezierCurveTo(sd*-.2,h-.95,sd*.25,h-1.0,sd*.22,h-.7);s.bezierCurveTo(sd*.45,h-1.3,sd*.1,h*.4,sd*.02,0);
  const g=G(ext(s,c,.07));for(let k=0;k<3;k++){const f=new T.Shape,y=h-.75-k*.62;f.moveTo(sd*2.3,y);f.quadraticCurveTo(sd*1.4,y+.22,sd*.7,y-.05);f.quadraticCurveTo(sd*1.4,y+.12,sd*2.3,y-.08);g.add(at(ext(f,'#e4f4f2',.02),0,0,.075))}
  add(1.0+i*.55,g,0,.08+i*.06,(o,t)=>{const k=io((t-op+.25)/1.0);o.position.x=sd*(k*(.62+i*.16));o.position.y=Math.sin(t*1.8+i*1.3)*.035;o.rotation.z=sd*Math.sin(t*1.5+i)*.012})}));
 // dry path stones
 [[-.32,2.75,.17],[.28,2.85,.2],[0,2.6,.13],[-.55,3.0,.14],[.62,2.95,.12]].forEach(([x,d,r],i)=>{const s=new T.Shape;s.absellipse(0,0,r,r*.6,0,Math.PI);add(d,ext(s,i%2?'#a98a66':'#bd9c74',.08),x,.36+i*.03)})})}
// S4 throne
{const lo=cue(4,'turn');spread('throne',page(bands('#f7c98f','#ee9f74','#c96a6c','#7d4467'),'#ee9f74'),'#b98667',add=>{
 add(.5,ridge([1.2,1.7,1.4,1.9,1.5,1.3],'#a85a68'),0,.03);
 add(.9,hill(1.35,'#c08a63'),0,.08);
 const tw=(x,h,c)=>{const g=G(at(rect(.62,h,c,.09,.01),x,0));for(let i=0;i<3;i++)g.add(at(rect(.14,.16,c,.09,.01),x-.22+i*.22,h-.01));g.add(at(rect(.13,.28,'#5a3447',.02,.06),x,h*.62,.095));return g};
 const ct=G(tw(-1.55,2.0,'#e2c08c'),tw(1.55,2.0,'#e2c08c'),tw(-.62,2.45,'#efd3a0'),tw(.62,2.45,'#efd3a0'),at(rect(3.4,1.3,'#d6ae78',.06,.01),0,0,-.03));for(let r=0;r<4;r++)for(let c=0;c<8;c++)if(h1(r*9+c)>.35)ct.add(at(rect(.32,.17,h1(r+c*5)>.5?'#caa06a':'#e0bb86',.02),-1.4+c*.4+(r%2)*.2,.12+r*.29,.035));
 const d=new T.Shape;d.moveTo(-.3,0);d.lineTo(-.3,.55);d.absarc(0,.55,.3,Math.PI,0,true);d.lineTo(.3,0);ct.add(at(ext(d,'#5a3447',.03),0,0,.06));add(1.6,ct,0,.14);
 const cr=G(wall([[-.62,0],[-.74,.8],[-.36,.42],[0,1.0],[.36,.42],[.74,.8],[.62,0]],'#e9b84a',.09),at(rect(1.26,.2,'#c9922f',.1),0,-.02,.03),at(circ(.075,'#c4513f',.04),-.36,.09,.14),at(circ(.075,'#4f7ea3',.04),0,.09,.14),at(circ(.075,'#c4513f',.04),.36,.09,.14),at(circ(.08,'#fff0c0',.05),-.74,.82,.03),at(circ(.09,'#fff0c0',.05),0,1.04,.03),at(circ(.08,'#fff0c0',.05),.74,.82,.03));
 add(2.15,cr,0,.3,(o,t)=>{const q=Math.max(0,t-lo+.15);const f=Math.min(1,q*q*2.4);o.position.y=2.95-2.6*f+Math.sin(t*2)*.03*(1-f);o.position.x=f*1.15;o.rotation.z=-.0-Math.min(q*2.2,1)*.62});
 add(2.9,ridge([.35,.28,.3,.24,.3,.36],'#8a5562'),0,.3);add(3.0,cypress(1.0,'#5b3a55'),-2.0,.34)})}
// S5 manger
spread('manger',page((x,W,H)=>{bands('#1b2450','#26346a','#3a4a80','#6b6a94')(x,W,H);x.fillStyle='#f6e3a6';for(let i=0;i<40;i++){x.beginPath();x.arc(h1(i)*W,h1(i+90)*H*.7,2+h1(i+9)*3,0,7);x.fill()}},'#26346a'),'#a98a68',add=>{
 const sg=glow('#fff0b8');add(.3,G(star(.42,'#fff',sg),at(ext(shp([[-.06,0],[.06,0],[0,-1.9]]),'#fff',.01,glow('#ffe9a8',.45)))),0,.0,(o,t)=>{o.position.y=3.95;o.scale.setScalar(1+.07*Math.sin(t*4))});
 add(.8,ridge([1.0,1.3,1.1,1.0,1.25,1.0],'#33427a'),0,.05);
 const w1='#8a6246',w2='#6d4a34';add(1.4,G(at(rect(.16,2.1,w1,.1),-1.6,0),at(rect(.16,2.1,w1,.1),1.6,0),at(rect(3.05,1.75,'#54394a',.03),0,.15,-.08),ext(shp([[-2.1,1.95],[0,3.0],[2.1,1.95],[2.1,2.2],[0,3.28],[-2.1,2.2]]),w2,.12),at(ext(shp([[-1.55,2.05],[0,2.82],[1.55,2.05]]),'#7a543c',.03),0,0,-.05)),0,.1);
 add(1.75,G(at(rect(.035,.5,'#4a3040',.02),0,0),at(circ(.17,'#fff',.03,glow('#ffd98a')),0,-.08)),-1.05,.3,(o,t)=>{o.position.y=1.65;o.rotation.z=Math.sin(t*1.8)*.08});
 const st=new T.Group;for(let i=0;i<16;i++)st.add(at(ext(shp([[-.03,0],[0,.36+h1(i)*.2],[.03,0]]),i%2?'#f3cf7a':'#e2b654',.02),-.72+i*.096,.55,.03*(i%3),(h1(i+4)-.5)*1.1));
 add(2.3,G(at(ext(shp([[-1.0,.72],[-.72,.12],[.72,.12],[1.0,.72]]),'#b7a894',.16),0,0),at(ext(shp([[-.92,.62],[-.68,.2],[.68,.2],[.92,.62]]),'#a39480',.03),0,0,.16),st,at(ext((()=>{const s=new T.Shape;s.moveTo(-.55,.62);s.quadraticCurveTo(0,1.12,.55,.62);s.lineTo(.42,.36);s.quadraticCurveTo(0,.62,-.42,.36);return s})(),'#fbf3e4',.05),0,0,.17),at(rect(.18,.16,'#8f806d',.14),-.6,0),at(rect(.18,.16,'#8f806d',.14),.6,0),at(ext(shp([[-1.35,-.95],[-1.1,-.02],[1.1,-.02],[1.35,-.95]]),'#c9a064',.2),0,0,-.05)),0,.22,o=>{o.position.y=.92});
 add(2.75,G(rect(.5,.32,'#e2b654',.2,.06),at(rect(.5,.04,'#b98a33',.02,.01),0,.14,.2)),-1.75,.34);add(3.05,ridge([.24,.16,.2,.15,.22],'#8a6f58'),0,.3)});
// S6 empty tomb
{const wp=cue(6,'rolled')+.4;spread('tomb',page(bands('#9fc4d8','#c3d8d4','#f0dfc0','#f8cf9a'),'#c3d8d4'),'#a3b98c',add=>{
 add(.25,G(at(rays(20,.7,1.2,'#fbe0a0'),0,0,-.03),circ(.62,'#fff3cf',.05)),1.45,0,(o,t)=>{o.position.y=1.9+io(t-wp+.8)*1.35;o.children[0].rotation.z=t*.1});
 add(.45,ridge([1.6,2.0,1.8,2.2,1.9,1.6],'#a9bfa8'),0,0);
 const c=new T.Shape;c.moveTo(-2.25,0);c.lineTo(-2.25,1.3);c.bezierCurveTo(-1.7,2.6,-.9,2.95,0,2.95);c.bezierCurveTo(1.1,2.95,1.9,2.3,2.25,1.1);c.lineTo(2.25,0);const o1=new T.Path;o1.moveTo(-.78,.02);o1.lineTo(-.78,1.05);o1.absarc(0,1.05,.78,Math.PI,0,true);o1.lineTo(.78,.02);c.holes.push(o1);
 const fr=new T.Shape;fr.moveTo(-.98,0);fr.lineTo(-.98,1.05);fr.absarc(0,1.05,.98,Math.PI,0,true);fr.lineTo(.98,0);fr.lineTo(.78,0);fr.lineTo(.78,1.05);fr.absarc(0,1.05,.78,0,Math.PI);fr.lineTo(-.78,0);
 const lg=glow('#ffd98a');add(.95,ext(shp([[-.9,0],[.9,0],[.9,1.95],[-.9,1.95]]),'#fff',.01,lg),0,.05,(o,t)=>{lg.color.set('#4a4550').lerp(new T.Color('#ffe9b0'),io((t-wp+1.0)/.8))});
 const cave=G(ext(c,'#a89a84',.1),at(ext(fr,'#c9bba2',.06),0,0,.1));[[-1.6,.7,.4],[1.5,.9,.36],[-1.3,1.7,.34],[1.15,1.9,.4],[0,2.4,.42]].forEach(([x,y,r],i)=>{const s=new T.Shape;s.absellipse(0,0,r,r*.55,0,Math.PI*2);cave.add(at(ext(s,i%2?'#978a75':'#b5a78f',.03),x,y,.1,.2*i))});add(1.05,cave,0,.06);
 const bmM=glow('#ffe2a0',.0);bmM.transparent=true;bmM.depthWrite=false;add(1.5,ext(shp([[-.7,1.5],[.7,1.5],[1.5,0],[-1.5,0]]),'#fff',.004,bmM),0,.1,(o,t)=>{bmM.opacity=.22*io((t-wp+.4)/.9)});
 add(1.4,G(circ(.92,'#d6cbb6',.13),at(circ(.6,'#c7bba4',.03),0,0,.13),at(circ(.2,'#b5a88f',.03),.2,.1,.16)),0,.14,(o,t)=>{const k=io((t-wp+1.0)/1.0);o.position.set(k*1.52,.93,0);o.rotation.z=-k*1.7});
 add(1.9,tree(1.5,'#7d946f','#92a67f'),-1.8,.2);[[-1.5,'#fdf6ea'],[-1.0,'#e08a82'],[-.4,'#f4c25a'],[.7,'#fdf6ea'],[1.25,'#c97fa8'],[1.8,'#f4c25a']].forEach(([x,c2],i)=>add(2.95,G(at(rect(.035,.35,'#6f8a60',.03,.01)),at(flower(.18,c2),0,.42,.02)),x,.3+i*.03,(o,t)=>{o.rotation.z=Math.sin(t*2+i)*.05}))})}
// S7 city
spread('city',page((x,W,H)=>{grad('#f3b98a','#f9d9a0','#fff2d0')(x,W,H);x.translate(W/2,H*.75);for(let i=0;i<28;i++){x.rotate(Math.PI/14);x.fillStyle='rgba(255,247,214,.5)';x.beginPath();x.moveTo(0,0);x.lineTo(-60,-1300);x.lineTo(60,-1300);x.fill()}},'#f9d9a0'),'#e9c98c',add=>{
 const g1='#e9bd5c',g2='#f3d488',g3='#d9a441';const T1=(x,h,w0,c,dome)=>{const g=G(at(rect(w0,h,c,.08,.02),x,0));if(dome){const s=new T.Shape;s.absarc(0,0,w0*.56,0,Math.PI);g.add(at(ext(s,g3,.08),x,h,0))}else g.add(at(ext(shp([[-w0*.6,0],[0,w0*1.1],[w0*.6,0]]),g3,.08),x,h));for(let k=0;k<2;k++)g.add(at(rect(w0*.26,.24,'#fff6d8',.02,.05),x,h*.5+k*.36-.1,.085));return g};
 add(.5,G(T1(-1.7,2.3,.55,g2,1),T1(-.6,3.0,.6,g2,0),T1(.6,3.0,.6,g2,0),T1(1.7,2.3,.55,g2,1),T1(0,3.35,.5,g1,1)),0,.04);
 add(1.0,G(T1(-1.2,1.9,.6,g1,0),T1(1.2,1.9,.6,g1,0)),0,.1);
 const wl=G(at(rect(1.55,1.05,g3,.1,.02),-1.5,0),at(rect(1.55,1.05,g3,.1,.02),1.5,0));[-1,1].forEach(s=>{for(let i=0;i<5;i++)wl.add(at(rect(.18,.18,g3,.1,.01),s*(.86+i*.32),1.03));['#c4513f','#4f7ea3','#6f9a62','#7a4a67'].forEach((c,i)=>wl.add(at(circ(.075,c,.03),s*(.95+i*.36),.45,.11)))});const ar=new T.Shape;ar.absarc(0,.75,.8,0,Math.PI);ar.lineTo(-.6,.75);ar.absarc(0,.75,.6,Math.PI,0,true);wl.add(at(ext(ar,g1,.1),0,.2,.02));add(1.6,wl,0,.16);
 const rv=new T.Shape;rv.moveTo(-.34,.85);rv.lineTo(.34,.85);rv.bezierCurveTo(.5,.5,1.0,.3,1.05,0);rv.lineTo(-1.05,0);rv.bezierCurveTo(-1.0,.3,-.5,.5,-.34,.85);add(2.1,G(ext(rv,'#7cc6cf',.05),at(waveS(.12,.05,7,0,'#c9ecea',.75),0,0,.06),at(waveS(.06,.05,7,1,'#fff',.85),0,0,.09)),0,.24,(o,t)=>{o.children[1].position.x=Math.sin(t*2)*.06;o.children[2].position.x=-Math.sin(t*2)*.06});
 add(2.35,tree(1.85,'#5f9a5a','#82b56c','#d9483b'),-1.45,.28,(o,t)=>{o.rotation.z=Math.sin(t*1.2)*.015});add(2.35,tree(1.85,'#5f9a5a','#82b56c','#d9483b'),1.45,.32,(o,t)=>{o.rotation.z=-Math.sin(t*1.2)*.015})});
