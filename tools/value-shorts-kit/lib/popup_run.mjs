// node lib/popup_run.mjs <workdir> stills t1 t2 ...   |   node lib/popup_run.mjs <workdir> video from to out
import p from 'puppeteer-core';import fs from 'fs';import http from 'http';import path from 'path';import {spawn} from 'child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),[wd,mode,...a]=process.argv.slice(2),W=path.resolve(wd);
const chrome=process.env.CHROME||['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>fs.existsSync(f));
if(!chrome)throw new Error('No Chrome found. Set CHROME=/path/to/chrome');
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=[path.join(W,u),path.join(root,u)].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());if(!f){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':/\.m?js$/.test(f)?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0);
fs.copyFileSync(path.join(root,'templates/popup.html'),path.join(W,'popup.html'));
const b=await p.launch({executablePath:chrome,protocolTimeout:600000,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const g=await b.newPage();let err=null;
g.on('console',m=>{if(!/GPU stall|GL Driver|too many|404/.test(m.text()))console.log(m.text())});g.on('pageerror',e=>{err=e.message;console.log('ERR',e.message)});
await g.goto(`http://localhost:${srv.address().port}/popup.html`);for(let i=0;i<120&&!(await g.evaluate('!!window.ready'));i++){if(err)process.exit(1);await new Promise(r=>setTimeout(r,500))}
if(mode=='stills'){fs.mkdirSync(W+'/st',{recursive:true});for(const t of a){const d=await g.evaluate(t=>frame(t),+t);fs.writeFileSync(`${W}/st/${t}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}
else{const[f,to,o]=[+a[0],+a[1],a[2]];const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','15','-i','-','-r','30','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=f;i<to;i++){const d=await g.evaluate(t=>frame(t),i/15);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if(i%60==0)console.log('frame',i)}
ff.stdin.end();const c=await new Promise(r=>ff.on('close',r));if(c)process.exit(c);fs.renameSync(o+'.tmp.mp4',o)}
await b.close();process.exit(0);
