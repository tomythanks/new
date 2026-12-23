// node lib/highlight.mjs <workdir>   builds a HyperFrames project in <workdir>/hf from spec.json + tm.json
import p from 'puppeteer-core';import fs from 'fs';import path from 'path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),W=path.resolve(process.argv[2]),A=W+'/hf/assets';
const S=JSON.parse(fs.readFileSync(W+'/spec.json')),TM=JSON.parse(fs.readFileSync(W+'/tm.json')),P=S.passage;
fs.mkdirSync(A,{recursive:true});for(const f of fs.readdirSync(root+'/fonts'))fs.copyFileSync(`${root}/fonts/${f}`,`${A}/${f}`);fs.copyFileSync(root+'/node_modules/gsap/dist/gsap.min.js',A+'/gsap.min.js');for(const f of ['hyperframes.json','meta.json'])fs.copyFileSync(`${root}/templates/${f}`,`${W}/hf/${f}`);
const PAL={blue:['#7fb8f7','#3f86d4','#2f73c0','b'],green:['#93dc78','#4da534','#3d8f2b','g'],pink:['#f7a3c4','#d9588c','#c23a72','p'],orange:['#fbbd74','#e08a2c','#c46d12','o'],purple:['#c9a7f3','#8d5fd0','#7443bd','u'],yellow:['#f7dc5c','#d1a90e','#9c7c00','y']};
// ---- KJV text by reference, never typed by hand
const kjv=JSON.parse(fs.readFileSync(`${root}/kjv/${P.file}.json`));const esc=s=>s.replace(/&/g,'&amp;');const lord=s=>s.replace(/LORD/g,'L<small>ORD</small>');
const marks={};let html='';
for(const part of P.parts){html+=`${part.title?`<div class="ti">${part.title}</div>`:""}${part.sub?`<div class="sub">${part.sub}</div>`:''}<div class="tx">`;
 const [a,z]=String(part.verses).split('-').map(Number);const ch=kjv.chapters.find(c=>+c.chapter===part.chapter);
 for(const v of ch.verses.filter(v=>+v.verse>=a&&+v.verse<=(z||a))){let t=esc(v.text.trim()).replace(/'/g,'’');const ms=S.marks.filter(m=>m.chapter===part.chapter&&m.verse===+v.verse);
  const hits=ms.map(m=>{let i=-1,from=0;for(let n=0;n<(m.occ||1);n++){const re=new RegExp('(?<![A-Za-z])'+m.find.replace(/'/g,'’').replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z])','g');re.lastIndex=from;const x=re.exec(t);if(!x)throw new Error(`mark "${m.id}": "${m.find}" #${m.occ||1} is not in ${P.book} ${part.chapter}:${v.verse}`);i=x.index;from=i+m.find.length}return{i,l:m.find.length,m}}).sort((x,y)=>y.i-x.i);
  for(const h of hits){t=t.slice(0,h.i)+`\u0001${h.m.id}\u0002`+t.slice(h.i,h.i+h.l)+'\u0003'+t.slice(h.i+h.l);marks[h.m.id]=h.m}
  t=lord(t).replace(/\u0001(.*?)\u0002/g,'<span class="w" id="$1">').replace(/\u0003/g,'</span>');html+=`<div class="ln"><b>${v.verse}</b>${t}</div>`}html+='</div>'}
for(const m of S.marks)if(!marks[m.id])throw new Error('mark never placed: '+m.id);
const css=fs.readFileSync(root+'/templates/highlight.css','utf8');
const bleed=n=>{let s='';for(let i=0;i<n;i++)s+=`<div class="bleed" style="top:${215+i*63}px;left:${130+(i*37)%60}px;width:${620+(i*91)%170}px"></div>`;return s};
let li='';for(let i=0;i<27;i++)li+=`<i style="top:${170+i*63}px;width:${560+(i*83)%230}px"></i>`;
const body=(fs_,over='')=>`<div id="desk"></div><div id="tilt"><div id="world"><div id="left">${li}</div><div id="page" style="--fs:${fs_}px">${bleed(24)}<div class="hd"><span>${P.book.toUpperCase()}</span><span>KING JAMES VERSION</span></div><div id="flow">${html}</div></div>${over}</div></div>`;
const chrome=process.env.CHROME||['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>fs.existsSync(f));
const b=await p.launch({executablePath:chrome,args:['--no-sandbox','--allow-file-access-from-files']});const g=await b.newPage();await g.setViewport({width:1080,height:2000});
let M,FS,bot;for(FS=62;FS>=34;FS-=2){fs.writeFileSync(W+'/hf/_m.html',`<style>${css}</style><div id=root style="overflow:visible">${body(FS)}</div>`);await g.goto('file://'+W+'/hf/_m.html');await g.evaluate('document.fonts.ready');
 bot=await g.evaluate(()=>document.querySelector('#flow').getBoundingClientRect().bottom);M=await g.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.w')].map(e=>{const r=e.getBoundingClientRect();return[e.id,[r.left,r.top,r.width,r.height]]})));if(bot<=1760)break}
if(bot>1760)throw new Error('Passage too long for one page: use fewer verses');await b.close();fs.unlinkSync(W+'/hf/_m.html');
const LH=FS*1.26,SH=FS*1.04,mid=k=>[M[k][0]+M[k][2]/2,M[k][1]+M[k][3]/2];console.log('font',FS,'page bottom',Math.round(bot));
const strokes=S.marks.map(m=>{const[x,y,w,h]=M[m.id],c=PAL[m.color][0],w2=w+15,yy=y+h/2-SH/2;return`<div class="st" id="s_${m.id}" style="left:${x-9}px;top:${yy}px;width:${w2}px;height:${SH}px"><svg viewBox="0 0 ${w2} 52" preserveAspectRatio="none"><path d="M2 7 Q ${w2*.3} 2 ${w2*.6} 5 T ${w2-3} 4 Q ${w2+3} 26 ${w2-2} 47 Q ${w2*.6} 52 ${w2*.35} 48 T 3 50 Q -3 28 2 7Z" fill="${c}"/><path d="M4 40 Q ${w2*.5} 46 ${w2-4} 41 L ${w2-3} 48 Q ${w2*.5} 52 4 50Z" fill="${c}" opacity=".5"/></svg></div>`}).join('');
const notes=(S.notes||[]).map((n,i)=>{const y0=M[n.from][1]-2,y1=M[n.to][1]+M[n.to][3]+2,h=Math.max(y1-y0,90),c=PAL[n.color][2],r=Math.min(24,h/5);return{n,y0,h,svg:`<svg class="br" style="left:878px;top:${y0}px" width="40" height="${h}"><path id="b${i}" pathLength="1" stroke-dasharray="1 1.3" stroke-dashoffset="1.15" d="M4 4 Q 26 8 24 ${r+8} L 24 ${h/2-r} Q 24 ${h/2} 40 ${h/2} Q 24 ${h/2} 24 ${h/2+r} L 24 ${h-r-8} Q 26 ${h-8} 4 ${h-4}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg><div class="note" id="n${i}" style="left:928px;top:${y0+h/2-26*n.text.split('|').length}px;color:${c};font-size:${Math.min(66,Math.round(345/Math.max(...n.text.split('|').map(x=>x.length))))}px;line-height:.9">${n.text.replace(/\|/g,'<br>')}</div>`}});
const cols=[...new Set(S.marks.map(m=>m.color))];
const pen=c=>{const[a,d]=PAL[c];return`<div class="pen" id="pen_${c}"><svg width="1" height="1"><g transform="rotate(38)"><path d="M0 0 L46 -17 L46 17 Z" fill="${a}"/><rect x="42" y="-25" width="44" height="50" rx="5" fill="#f4f1ea"/><path d="M84 -36 h34 v72 h-34 z" fill="${d}"/><rect x="116" y="-41" width="420" height="82" rx="15" fill="${a}"/><rect x="116" y="-41" width="420" height="21" rx="10" fill="#fff" opacity=".38"/><rect x="116" y="17" width="420" height="24" rx="11" fill="${d}" opacity=".5"/><rect x="230" y="-20" width="170" height="37" rx="8" fill="#fff" opacity=".85"/><rect x="528" y="-36" width="30" height="72" rx="9" fill="${d}"/></g></svg></div>`};
// ---- captions: *gold* and {blue:word}
const cap=s=>s.replace(/\{(\w+):([^}]*)\}/g,(_,c,t)=>`<em class="${PAL[c][3]}">${t}</em>`).replace(/\*([^*]+)\*/g,'<em>$1</em>');
const D=TM.total,CAP=TM.ph.map((q,i)=>[q.t,i<TM.ph.length-1?TM.ph[i+1].t-.03:D,q.show,q.beat]).filter(c=>c[2]);
// ---- timeline
const J=[],ev=[],js=s=>J.push(s),n2=x=>+x.toFixed(3),B=S.beats,L=TM.lines;
const cam=(t,d,cx,cy,s,{r,rx,e='power2.inOut',sy=1040}={})=>{t=Math.max(0,t);js(`tl.to('#world',{x:${n2(540-cx*s)},y:${n2(sy-cy*s)},scale:${s},duration:${d},ease:'${e}'},${n2(t)});`);if(r!==undefined)js(`tl.to('#tilt',{rotationX:${rx||0},rotationZ:${r},transformPerspective:2200,duration:${d},ease:'${e}'},${n2(t)});`)};
const cueT=(bi,word,after)=>{const nm=s=>s.toLowerCase().replace(/[^a-z']/g,'');const ws=TM.words[bi].words;for(let i=after;i<ws.length;i++)if(nm(ws[i].w)===nm(word))return[ws[i].t,i+1];throw new Error(`beat ${bi+1}: cue word "${word}" not found in "${B[bi].say}"`)};
const c0=cols[0];js(`gsap.set('#world',{x:${540-490*1.24},y:${1040-560*1.24},scale:1.24});gsap.set('#tilt',{rotationX:14,rotationZ:-3.5,transformPerspective:2200});gsap.set('.pen',{x:1600,y:1900});gsap.set('#pen_${c0}',{x:560,y:1010,rotation:-6});gsap.set('.note',{opacity:0,scale:.6});`);
let penOut=null,dark=false,seq=0,onDesk=true,paged=false;
let lastPen=-9;const leave=t=>{if(penOut){t=Math.max(t,lastPen+.56);js(`tl.to('#pen_${penOut}',{x:1600,y:1900,duration:.6,ease:'power2.in'},${n2(t)});`);penOut=null}};
B.forEach((q,i)=>{const t0=L[i],t1=i<B.length-1?L[i+1]:D,act=q.act;
 if(act==='hook'){cam(0,n2(Math.max(2,t1-.1)),490,600,1.38,{r:-1.5,rx:9,e:'sine.inOut'})}
 else if(act==='pick'){js(`tl.to('#pen_${c0}',{x:700,y:760,rotation:0,duration:.7,ease:'back.out(1.3)'},${n2(t0-.1)});tl.to('#pen_${c0}',{rotation:-7,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},${n2(t0+.8)});`);cam(t0-.1,1.3,500,620,1.3,{r:2,rx:6});penOut=c0;ev.push(['switch',t0+.5]);onDesk=false}
 else if(act==='mark'){let after=0,prev=null;q.mark.forEach(([id,word],k)=>{let t;[t,after]=cueT(i,word,after);const m=marks[id],[x,y,w,h]=M[id],s=Math.min(q.zoom||1.48,900/(w+60)),pn=m.color;if(prev!==null&&t<prev+.3)t=prev+.3;prev=t;
   if(penOut&&penOut!==pn)leave(t-.75);if(!penOut&&onDesk&&pn===c0)js(`tl.set('#pen_${pn}',{rotation:0},${n2(t-.5)});`);penOut=pn;onDesk=false;const[cx,cy]=mid(id);const gap=k?.45:.7;
   const same=k&&Math.abs(mid(q.mark[k-1][0])[1]-cy)<LH*.5&&Math.abs(mid(q.mark[k-1][0])[0]-cx)<330;if(!same)cam(t-gap-.02,gap+.05,Math.min(Math.max(cx+(540-cx)*.42,540/s-40),1100-540/s),cy,s,{r:(seq++%2?1.6:-1.8),rx:10});
   const py=y+h/2;lastPen=t;js(`tl.to('#pen_${pn}',{x:${n2(x-10)},y:${n2(py+6)},duration:.26,ease:'power2.out'},${n2(t-.28)});tl.to('#s_${id}',{clipPath:'inset(-20% -5% -20% 0%)',duration:.32,ease:'power1.inOut'},${n2(t)});tl.to('#pen_${pn}',{x:${n2(x+w+6)},y:${n2(py+4)},duration:.32,ease:'power1.inOut'},${n2(t)});tl.to('#pen_${pn}',{x:${n2(x+w+55)},y:${n2(py+70)},duration:.2,ease:'power1.out'},${n2(t+.33)});`);ev.push(['marker',t]);
   if(dark&&q.light&&k===0){js(`tl.to('#dark',{scale:.72,duration:.6},${n2(t-.7)});tl.to('#warm',{opacity:.6,duration:.5},${n2(t+.05)});tl.to('#dark',{scale:3.4,opacity:.5,duration:1.4,ease:'power2.out'},${n2(t+.05)});tl.to('#warm',{opacity:0,duration:1.6},${n2(t+.8)});tl.to('#dark',{opacity:0,duration:1.1},${n2(t+1.45)});`);ev.push(['light',t]);dark=false}});
   if(i+1>=B.length||B[i+1].act!=='mark')leave(t1-.45)}
 else if(act==='focus'){const ys=q.focus.flatMap(k=>[M[k][1],M[k][1]+M[k][3]]),cy=(Math.min(...ys)+Math.max(...ys))/2,s=q.zoom||Math.min(1.42,Math.max(1.02,900/(Math.max(...ys)-Math.min(...ys)+260)));
   if(q.dark){cam(t0-.2,n2(Math.max(2,t1-t0)),480,cy,s,{r:-2,rx:12,e:'sine.inOut'});js(`tl.to('#dark',{opacity:1,duration:2,ease:'sine.inOut'},${n2(t0-.1)});tl.fromTo('#dark',{scale:2.2},{scale:1.05,duration:${n2(Math.max(2.4,t1-t0))},ease:'sine.inOut'},${n2(t0-.1)});`);ev.push(['dark',t0-.1]);dark=true}
   else cam(t0-.25,1.0,480,cy,s,{r:0,rx:4})}
 else if(act==='reveal'){if(dark){js(`tl.to('#dark',{opacity:0,duration:.9},${n2(t0-.4)});`);dark=false}const cy=(150+bot)/2,s=Math.min(1.02,1480/(bot-60));cam(t0-.5,1.2,543,cy,n2(s*.97),{r:0,rx:0,sy:1190});cam(t0+.75,n2(Math.max(.6,t1-t0-1)),543,cy,n2(s),{sy:1200,e:'sine.inOut'});let after=0;
   notes.forEach((o,k)=>{let t=t0+1+k*1.2;if(o.n.cue){try{[t,after]=cueT(i,o.n.cue,after)}catch(e){if(B.filter(z=>z.act==='reveal').length<2)throw e;return}}js(`tl.to('#b${k}',{strokeDashoffset:0,duration:.55,ease:'power1.inOut'},${n2(t-.15)});tl.to('#n${k}',{opacity:1,scale:1,duration:.3,ease:'back.out(2)'},${n2(t+.35)});`);ev.push(['pen',t-.15])})}
 else if(act==='page'){if(!paged){paged=true;ev.push(['page',t0-.32]);js(`tl.to('#tilt',{x:-1700,rotationZ:-9,duration:.5,ease:'power2.in'},${n2(t0-.12)});tl.set('#k2',{opacity:1},${n2(t0-.12)});tl.set('.pen',{opacity:0},${n2(t0-.1)});tl.to('#hero',{x:0,rotation:-1.2,duration:.6,ease:'power3.out'},${n2(t0-.08)});tl.to('#hero',{y:-26,scale:1.05,rotation:.6,duration:${n2(Math.max(1,t1-t0-.6))},ease:'sine.inOut'},${n2(t0+.54)});`)}}
 else if(act==='cta'){js(`tl.to('#hero',{scale:HS,y:HY,rotation:-3,duration:.7,ease:'power2.inOut'},${n2(t0-.3)});FAN.forEach((r,n)=>tl.fromTo('#f'+n,{opacity:0,rotation:0,y:60},{opacity:1,rotation:r,y:0,duration:.5,ease:'back.out(1.4)'},${n2(t0+.05)}+n*.09));tl.fromTo('#cta',{opacity:0,y:140,scale:.9},{opacity:1,y:0,scale:1,duration:.5,ease:'back.out(1.6)'},${n2(t0+.75)});tl.to('#cta',{scale:1.035,duration:.55,yoyo:true,repeat:3,ease:'sine.inOut'},${n2(t0+1.5)});`);ev.push(['cta',t0+.75])}
 else throw new Error('unknown act '+act)});
CAP.forEach(([a,z],i)=>{if(i==0)js(`gsap.set('#c0',{opacity:1});`);else js(`tl.fromTo('#c${i}',{opacity:0,scale:.86},{opacity:1,scale:1,duration:.16,ease:'back.out(2)'},${n2(a)});`);if(i<CAP.length-1)js(`tl.set('#c${i}',{opacity:0},${n2(CAP[i+1][0]<z+.2?CAP[i+1][0]-.01:z)});`)});
const imgs=fs.existsSync(W+'/assets')?fs.readdirSync(W+'/assets').filter(f=>/^page\d\.png$/.test(f)).sort():[];if(!imgs.length)throw new Error('No product page images in '+W+'/assets');for(const f of imgs)fs.copyFileSync(`${W}/assets/${f}`,`${A}/${f}`);
const dim=f=>{const u=fs.readFileSync(`${A}/${f}`);return[u.readUInt32BE(16),u.readUInt32BE(20)]};const[hw,hh]=dim(imgs[0]),land=hw>hh*1.05,HW=land?1000:Math.min(960,1240*hw/hh),HH=HW*hh/hw,HX=540-HW/2,HT=Math.max(400,1060-HH/2);
const HS=Math.min(.74,900/HH*.95),FANN=imgs.slice(1,6),FW=HW*HS*.96,FT=HT+HH/2-HH*HS/2-20,FR=[-24,-13,13,24,34].slice(0,FANN.length);
const out=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1080,height=1920"><title>${esc(S.title)}</title><script src="assets/gsap.min.js"></script><style>${css}</style></head><body>
<div id="root" data-composition-id="root" data-start="0" data-duration="${D}" data-fps="30" data-width="1080" data-height="1920">
${body(FS,strokes+notes.map(o=>o.svg).join('')+cols.map(pen).join(''))}<div id="warm"></div><div id="dark"></div>
<div id="k2">${FANN.map((f,i)=>`<img class="fan" id="f${i}" src="assets/${f}" alt="" style="width:${FW}px;left:${540-FW/2}px;top:${FT-60}px">`).join('')}<img id="hero" src="assets/${imgs[0]}" alt="${esc(S.product.name)}" style="width:${HW}px;left:${HX}px;top:${HT}px"></div>
${CAP.map((c,i)=>`<div class="cap${c[3]===0?' hook':''}" id="c${i}"><span>${cap(c[2].replace(/\//g,'~~')).replace(/~~/g,'<br>')}</span></div>`).join('\n')}
<div id="cta"><div>${S.cta.kicker}</div>${S.cta.title}<br><div class="s">${S.cta.sub}</div></div>
<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${D}" data-volume="1"></audio></div><script>
const HS=${n2(HS)},HY=${n2(-60)},FAN=${JSON.stringify(FR)};const tl=gsap.timeline({paused:true});gsap.set('#hero',{x:1300,rotation:5});
${J.join('\n')}
window.__timelines=window.__timelines||{};window.__timelines.root=tl;</script></body></html>`;
fs.writeFileSync(W+'/hf/index.html',out);fs.writeFileSync(W+'/events.json',JSON.stringify(ev.map(([k,t])=>[k,n2(Math.max(0,t))])));
