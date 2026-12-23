#!/usr/bin/env python3
"""POH value-shorts kit.
  python3 make.py setup                 install everything (once per machine)
  python3 make.py list                  the queue, in production order
  python3 make.py check  [V01 ...]      validate specs (KJV marks, cues, copy rules) without rendering
  python3 make.py prep   V01 file.pdf   voice + word timing + product page images + build
  python3 make.py stills V01 [t ...]    contact sheet work/V01/sheet.jpg  -> LOOK at it
  python3 make.py render V01            final mp4 + cover + post.json in out/V01/   (then LOOK at out/V01/final.jpg)
"""
import sys,os,json,subprocess,glob,re,shutil,wave
import urllib.request
K=os.path.dirname(os.path.abspath(__file__));os.chdir(K);H=os.path.expanduser('~/kokoro')
run=lambda *a,**k:subprocess.run([str(x) for x in a],check=True,**k)
Q=json.load(open('queue.json'));ORDER=[q['id'] for q in Q['videos']]
def spec(i):
    f=glob.glob(f'specs/{i}-*.json')
    if len(f)!=1:sys.exit(f'{i}: found {len(f)} spec files')
    return json.load(open(f[0]))
def norm(s):return re.sub(r"[^a-z']",'',s.lower())
def lines(s):return [' '.join(c.strip() for c in b['say'].split('|')) for b in s['beats']]
def check(i):
    s=spec(i);e=[];txt=json.dumps(s,ensure_ascii=False)
    if '\u2014' in txt or '\u2013' in txt:e.append('em or en dash in spec')
    if s['voice'] not in('af_heart','af_bella'):e.append('voice')
    for n,b in enumerate(s['beats'],1):
        ch=[c for c in b['say'].split('|')]
        if 'show' in b and len(b['show'])!=len(ch):e.append(f"beat {n}: {len(ch)} say chunks, {len(b['show'])} show")
        if re.search(r'\d',b['say']):e.append(f'beat {n}: write numbers as words in say')
    wc=sum(len(l.split()) for l in lines(s))
    if not 60<=wc<=135:e.append(f'{wc} words (aim 80 to 125)')
    if s['format']=='highlight':
        P=s['passage'];kj=json.load(open(f"kjv/{P['file']}.json"))
        for m in s['marks']:
            v=[x['text'] for c in kj['chapters'] if int(c['chapter'])==m['chapter'] for x in c['verses'] if int(x['verse'])==m['verse']]
            t=v[0].replace("'",'’') if v else '';f=m['find'].replace("'",'’')
            if len(re.findall(r'(?<![A-Za-z])'+re.escape(f)+r'(?![A-Za-z])',t))<m.get('occ',1):e.append(f"mark {m['id']}: '{m['find']}' x{m.get('occ',1)} not in {P['book']} {m['chapter']}:{m['verse']}")
        ids={m['id'] for m in s['marks']};used=[]
        for n,b in enumerate(s['beats'],1):
            ws=[norm(w) for w in b['say'].replace('|',' ').split()];k=0
            for id_,cue in b.get('mark',[]):
                used.append(id_)
                if id_ not in ids:e.append(f'beat {n}: unknown mark {id_}')
                try:k=ws.index(norm(cue),k)+1
                except ValueError:e.append(f"beat {n}: cue '{cue}' missing or out of order")
            for id_ in b.get('focus',[]):
                if id_ not in ids:e.append(f'beat {n}: unknown focus {id_}')
            for id_ in re.findall(r'\{(\w+):',' '.join(b.get('show',[]))):
                if id_ not in('blue','green','pink','orange','purple','yellow'):e.append(f'beat {n}: colour {id_}')
        for id_ in ids-set(used):e.append(f'mark {id_} is never highlighted')
        for r in s.get('notes',[]):
            if r['from'] not in ids or r['to'] not in ids:e.append('note anchors')
        acts=[b['act'] for b in s['beats']]
        if acts[0]!='hook' or acts[-1]!='cta' or 'page' not in acts or 'reveal' not in acts:e.append('acts need hook ... reveal ... page, cta')
        rv=' '.join(b['say'] for b in s['beats'] if b['act']=='reveal').lower()
        for r in s.get('notes',[]):
            if r.get('cue') and norm(r['cue']) not in [norm(w) for w in rv.replace('|',' ').split()]:e.append(f"note cue '{r['cue']}' not in reveal")
    else:
        n=len(s['scenes'])+(1 if s.get('recap') else 0)+1
        if n!=len(s['beats']):e.append(f"{len(s['beats'])} beats, needs {n} (scenes + recap + cta)")
        for sc in s['scenes']:
            for ref in sc.get('kjv',[]):
                b,c,v=ref[:3];kj=json.load(open(f'kjv/{b}.json'));t=[x['text'] for q in kj['chapters'] if int(q['chapter'])==c for x in q['verses'] if int(x['verse'])==v]
                if not t or ref[3].replace("'",'’').lower() not in t[0].replace("'",'’').lower():e.append(f'KJV text differs: {ref}')
    p=s['post']
    if len(p['yt_title'])>100 or len(p['pin_title'])>100:e.append('title over 100')
    if len(p['pin_desc'])>500:e.append(f"pin description {len(p['pin_desc'])} chars")
    if not s['product']['url'].startswith('https://pathoftheheart.gumroad.com/l/'):e.append('url')
    return e,wc
def timing(W,s):
    import numpy as np
    t=json.load(open(W+'/vo/work/timing.json'));w=wave.open(W+'/vo/work/vo.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    h=sr//100;r=np.sqrt(np.convolve(x**2,np.ones(h*2)/(h*2),'same'))[::h];on=np.r_[r>.0126,True];sil=[];st=None   # pauses: (end, length)
    for i,o in enumerate(on):
        if not o and st is None:st=i
        elif o and st is not None:
            if i-st>=8 and st>0:sil.append((i/100,(i-st)/100))
            st=None
    # every phrase start (each | chunk) is anchored to a real pause in the audio; line starts must land on one
    it=[]
    for bi,(L,b) in enumerate(zip(t['lines'],s['beats'])):
        ch=b['say'].split('|');sh=b.get('show',[c.strip() for c in ch]);k=0
        for n,(c,d) in enumerate(zip(ch,sh)):it.append(dict(bi=bi,k=k,must=n==0,show=d,t=L['words'][k]['t']));k+=len(c.split())
        assert k==len(L['words']),(b['say'],k,len(L['words']))
    def dp(it):
        N,M_=len(it),len(sil);INF=1e9;D=np.full((N+1,M_+1),INF);D[1,0]=0;bk={}
        for n in range(1,N):
            q=it[n]
            for m in range(M_+1):
                if D[n,m]>=INF:continue
                if not q['must'] and D[n,m]+.5<D[n+1,m]:D[n+1,m]=D[n,m]+.5;bk[n+1,m]=(m,None)
                for j in range(m,M_):
                    e,d=sil[j]
                    if q['must'] and d<.24:continue
                    c=D[n,m]+abs(e-q['t'])+.4*max(0,.3-d)/.3
                    if c<D[n+1,j+1]:D[n+1,j+1]=c;bk[n+1,j+1]=(m,j)
        m=int(np.argmin(D[N]));assert D[N,m]<INF,'could not match line starts to pauses';A={0:it[0]['t']}
        for n in range(N,1,-1):
            m,j=bk[n,m]
            if j is not None:A[n-1]=sil[j][0]
        return A
    N=len(it);F=dp([q for q in it if q['must']]);lst=[F[i] for i in range(len(F))]+[len(x)/sr-.05]          # 1) line starts, 2) blend word times with letter count, 3) phrases
    for bi,L in enumerate(t['lines']):
        a,z=lst[bi],lst[bi+1]-.38;W0=L['words'];n=[len(re.sub('[^A-Za-z]','',w_['w']))+1.2 for w_ in W0];tot=sum(n);acc=0;o,e=W0[0]['t'],max(W0[-1]['t'],W0[0]['t']+.1);fe=a+(z-a)*(tot-n[-1])/tot
        for w_,c in zip(W0,n):lin=a+(z-a)*acc/tot;w_['t']=.5*lin+.5*(a+(w_['t']-o)*(fe-a)/(e-o) if len(W0)>1 else a);acc+=c
    old=[q['t'] for q in it]
    for q in it:q['t']=t['lines'][q['bi']]['words'][q['k']]['t']
    A=dp(it)
    src=[it[i]['t'] for i in sorted(A)]+[max(t['lines'][-1]['words'][-1]['t'],len(x)/sr-.4)];dst=[A[i] for i in sorted(A)]+[src[-1]];off=max(abs(old[i]-A[i]) for i in A)
    for i in range(1,len(src)):src[i]=max(src[i],src[i-1]+.02)
    for L in t['lines']:
        for w_ in L['words']:w_['t']=round(float(np.interp(w_['t'],src,dst)),3)
    for i,v in A.items():t['lines'][it[i]['bi']]['words'][it[i]['k']]['t']=round(v,3)
    ph=[dict(t=t['lines'][q['bi']]['words'][q['k']]['t'],show=q['show'],beat=q['bi']) for q in it];print('phrase starts on real pauses: %d of %d, largest correction %.2f s'%(len(A),N,off))
    for a,b_ in zip(ph,ph[1:]):b_['t']=max(b_['t'],a['t']+.25)
    ls=[next(p['t'] for p in ph if p['beat']==i) for i in range(len(s['beats']))];ls[0]=0;vo=len(x)/sr
    json.dump(dict(ph=ph,lines=ls,words=t['lines'],vo=vo,total=round(max(vo,t['lines'][-1]['words'][-1]['t']+.6)+1.7,2)),open(W+'/tm.json','w'));print('length %.1f s'%(vo+1.7))
def prep(i,pdf):
    e,wc=check(i)
    if e:sys.exit(f'{i}: '+'; '.join(e))
    s=spec(i);W=f'{K}/work/{i}';os.makedirs(W+'/vo/work',exist_ok=True);os.makedirs(W+'/assets',exist_ok=True);json.dump(s,open(W+'/spec.json','w'),ensure_ascii=False)
    vl=[dict(text=l,l2=l.split()[len(l.split())//2]) for l in lines(s)]
    for a,b in zip(vl,s['beats']):
        if 'speak' in b:a['say']=b['speak']
    json.dump(vl,open(W+'/vo/vo-lines.json','w'),ensure_ascii=False)
    run('python3','lib/tts.py',W+'/vo','--voice',s['voice'],'--speed',s.get('speed',.96 if s['voice']=='af_bella' else 1.0),'--gap',.5);run('python3','lib/voice.py',W+'/vo',W+'/vo/voice.mp3');timing(W,s)
    import pymupdf
    d=pymupdf.open(pdf);print('PDF',len(d),'pages')
    for n,pg in enumerate(s['product']['pages'][:6],1):
        if pg>len(d):print(f'!! page {pg} is not in the PDF, skipped');continue
        r=d[pg-1].rect;d[pg-1].get_pixmap(matrix=pymupdf.Matrix(*(2*[(1500 if n==1 else 900)/max(r.width,r.height)]))).save(f'{W}/assets/page{n}.png')
    if s['format']=='highlight':run('node','lib/highlight.mjs',W);run('python3','lib/audio.py',W)
    else:
        if not os.path.exists(f'specs/{i}.scenes.js'):print(f'Now write specs/{i}.scenes.js (see POPUP-GUIDE.md), then: python3 make.py stills {i}');return
        shutil.copy(f'specs/{i}.scenes.js',W+'/scenes.js');run('python3','lib/audio.py',W)
def stills(i,ts):
    s=spec(i);W=f'{K}/work/{i}';tm=json.load(open(W+'/tm.json'));L=tm['lines'];T=tm['total']
    if not ts:
        ts=[0]+[round(min(a+.72*(b-a),b-.5),2) for a,b in zip(L,L[1:]+[T])]
    if s['format']=='highlight':
        run('node','lib/snap.mjs',W,*ts)
    else:
        shutil.copy(f'specs/{i}.scenes.js',W+'/scenes.js');run('node','lib/popup_run.mjs',W,'stills',*ts)
    run('montage',*[f'{W}/st/{t}.jpg' for t in ts],'-resize','480x','-tile','4x','-geometry','+6+6',W+'/sheet.jpg');print('LOOK at',W+'/sheet.jpg')
def render(i):
    s=spec(i);W=f'{K}/work/{i}';O=f"{K}/out/{i}";os.makedirs(O,exist_ok=True);T=json.load(open(W+'/tm.json'))['total'];raw=W+'/raw.mp4';sl=s['slug']
    if s['format']=='highlight':
        run('npx','hyperframes','render',W+'/hf','-o',raw,'--quality','looks','--workers','2','--max-bitrate','7M','--fps','30')
    else:
        shutil.copy(f'specs/{i}.scenes.js',W+'/scenes.js');run('python3','lib/audio.py',W);n=int(T*15);h=n//2;ps=[subprocess.Popen(['node','lib/popup_run.mjs',W,'video',str(a),str(b),f'{W}/{c}.mp4']) for a,b,c in((0,h,'A'),(h,n,'B'))]
        if any([p.wait() for p in ps]):sys.exit('render failed')
        open(W+'/l.txt','w').write(f'file {W}/A.mp4\nfile {W}/B.mp4\n');run('ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',W+'/l.txt','-i',W+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',raw)
    br=min(4400,int(23.5*8*1000*1000/T/1000-200));f=f'{O}/{sl}-short.mp4'
    run('ffmpeg','-y','-v','error','-i',raw,'-c:v','libx264','-preset','medium','-b:v',f'{br}k','-maxrate','7M','-bufsize','10M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',f)
    L=json.load(open(W+'/tm.json'))['lines'];acts=[b.get('act') for b in s['beats']]
    c=L[acts.index('reveal')+1]-.35 if 'reveal' in acts else (L[-1]-.7 if s.get('recap') else L[2]-.8)
    run('ffmpeg','-y','-v','error','-ss',round(c,2),'-i',f,'-frames:v','1','-q:v','2',f'{O}/{sl}-cover.jpg');run('ffmpeg','-y','-v','error','-i',f,'-vf','fps=1,scale=216:-1,tile=11x5','-frames:v','1',O+'/final.jpg')
    json.dump(dict(id=i,slug=sl,schedule=next(q for q in Q['videos'] if q['id']==i),product=s['product'],post=s['post']),open(O+'/post.json','w'),indent=1,ensure_ascii=False)
    run('ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration:format=size','-of','compact',f);print('LOOK at',O+'/final.jpg')
def setup():
    run('pip','install','--break-system-packages','-q','kokoro-onnx','soundfile','espeakng-loader','pymupdf','numpy');run('npm','install','--silent','hyperframes@latest','gsap@3','three@0.188.0','puppeteer-core');subprocess.run(['npx','hyperframes','telemetry','disable'])
    os.makedirs(H,exist_ok=True)
    for f in('kokoro-v1.0.onnx','voices-v1.0.bin'):
        if not os.path.exists(f'{H}/{f}'):run('curl','-sSL','-f','-o',f'{H}/{f}',f'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/{f}')
    for b in('ffmpeg','montage','node'):
        if not shutil.which(b):print('!! missing',b,'(apt-get install -y ffmpeg imagemagick nodejs)')
    if not any(os.path.exists(p) for p in('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser')) and not os.environ.get('CHROME'):print('!! No Chrome found: apt-get install -y chromium, or set CHROME=/path')
    print('setup done')
if __name__=='__main__':
    a=sys.argv[1:] or ['help'];c=a[0]
    if c=='setup':setup()
    elif c=='list':
        for q in Q['videos']:s=spec(q['id']);print(q['id'],s['format'].ljust(9),q['youtube'][:16],'|',s['title'],'|',s['product']['name'])
    elif c=='check':
        bad=0
        for i in a[1:] or ORDER:e,wc=check(i);print(i,'OK' if not e else 'FIX: '+'; '.join(e),f'({wc} words)');bad+=bool(e)
        sys.exit(bool(bad))
    elif c=='prep':prep(a[1],a[2])
    elif c=='stills':stills(a[1],a[2:])
    elif c=='render':render(a[1])
    else:print(__doc__)
