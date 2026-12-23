import p from 'puppeteer-core';import fs from 'fs';
import path from 'path';const W=path.resolve(process.argv[2]);
const CH=process.env.CHROME||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>fs.existsSync(f));
const b=await p.launch({executablePath:CH,args:['--no-sandbox','--allow-file-access-from-files']});const g=await b.newPage();await g.setViewport({width:1080,height:1920});g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto('file://'+W+'/hf/index.html');await g.evaluate('document.fonts.ready');fs.mkdirSync(W+'/st',{recursive:true});
for(const t of process.argv.slice(3)){await g.evaluate(t=>{window.__timelines.root.seek(t)},+t);await g.screenshot({path:`${W}/st/${t}.jpg`,type:'jpeg',quality:88})}await b.close();
