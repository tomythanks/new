"""POH story Short engine. Run inside the film folder (a copy of this kit holding film.json).
  python3 film.py check            read film.json, list shot times, warn about problems
  python3 film.py voice            Kokoro voice + word times -> work/vo.wav, work/t.json
  python3 film.py prep             card textures, clip frames, depth maps
  python3 film.py scenes           render the 3D stills/frames that the shots need (slow, cached in r/)
  python3 film.py stills           work/sheet.jpg, two small frames per shot
  python3 film.py render [n ...]   shots -> work/p_NN.mp4, 3 at a time
  python3 film.py mix              music + effects + captions
  python3 film.py join OUT.mp4     final file + loudness"""
import sys,os,re,json,subprocess,glob
import numpy as np
from concurrent.futures import ThreadPoolExecutor
os.environ['FILM_ROOT']=os.getcwd(); os.makedirs('work',exist_ok=True); os.makedirs('r',exist_ok=True)
J=json.load(open('film.json')); W,H,F,SR=1080,1920,30,48000
BL=os.environ.get('BPY_PYTHON',os.path.expanduser('~/bl/bin/python'))
run=lambda c:subprocess.check_call(c,shell=True)
# ---------------------------------------------------------------- time: "8" line, "8.3" word 3, "8e" line end, each with optional +/-seconds
def load_t():
    global T,DUR; d=json.load(open('work/t.json')); T=d['lines']; DUR=d['total']
def at(x):
    if isinstance(x,(int,float)) and not isinstance(x,bool) and x==0: return 0.
    m=re.fullmatch(r'(\d+)(?:\.(\d+)|(e))?([+-][\d.]+)?',str(x)); assert m,f'bad time {x!r}'
    if m[1]=='0': return float(m[4] or 0)
    l=T[int(m[1])-1]; t=l['words'][int(m[2])-1][1] if m[2] else l['end'] if m[3] else l['start']-.08
    return max(0,t+float(m[4] or 0))
def shots():
    S=J['shots']; a=[round(at(s['at'])*F)/F for s in S]; a[0]=0.; return [(i,s,a[i],a[i+1] if i+1<len(S) else round(DUR*F)/F) for i,s in enumerate(S)]
# ---------------------------------------------------------------- voice
def voice():
    import vlib as V; from kokoro_onnx import Kokoro
    M=os.path.expanduser('~/kokoro/'); k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin'); r=24000; L=J['lines']
    A=[]
    for l in L:
        a,_=k.create(l.get('say',l['text']),voice=J.get('voice','af_heart'),speed=J.get('speed',.92),lang='en-us'); a=np.asarray(a,np.float32).ravel(); e=np.where(np.abs(a)>.01)[0]; A.append(a[max(0,e[0]-360):e[-1]+1500])
    es=V.Espeak(); t=.12; out=[np.zeros(int(.12*r),np.float32)]; R=[]
    for l,a in zip(L,A):
        z=np.interp(np.arange(int(len(a)*16000/r))*r/16000,np.arange(len(a)),a).astype(np.float32); ws=l['text'].split(); sy=[];st=[0]
        for w in ws: q=es.say(re.sub(r"[^\w]","",w) or 'a'); sy.append(q); st.append(st[-1]+len(q))
        d=V.rms_db(z,400,160); vz=np.where(d>np.percentile(d,95)-32)[0]; X=np.concatenate(sy); X=X/np.abs(X).max(); A_=V.mfcc(X); B=V.mfcc(z); vz=vz[vz<len(B)]
        mp=V.dtw(A_,B[vz],int(max(len(A_),len(vz))*.3)+40); tt=[vz[min(len(vz)-1,mp[min(len(A_)-1,int(st[j]/160))])]*.01 for j in range(len(ws))]
        ends=[b for _,b in V.silences(z,16000,.08)]
        for j in range(1,len(ws)):
            if ws[j-1][-1] in ',.?':
                c=[e for e in ends if abs(e-tt[j])<.5]
                if c: tt[j]=min(c,key=lambda e:abs(e-tt[j]))
        tt[0]=.015; tt=np.maximum.accumulate(tt); R.append(dict(start=round(t,3),end=round(t+len(a)/r,3),words=[[w,round(float(t+x),3)] for w,x in zip(ws,tt)]))
        g=l.get('gap',.45); out+=[a,np.zeros(int(g*r),np.float32)]; t+=len(a)/r+g
    V.wav('work/raw.wav',np.concatenate(out+[np.zeros(int(1.3*r),np.float32)]),r)
    run('ffmpeg -v error -y -i work/raw.wav -af highpass=f=70,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7 -ar 48000 -ac 1 work/vo.wav')
    json.dump(dict(total=round(t+1.3,2),lines=R),open('work/t.json','w')); print('voice',round(t+1.3,1),'s,',len(R),'lines')
# ---------------------------------------------------------------- prep
key=lambda p:re.sub(r'\W+','_',os.path.splitext(p)[0])
def prep():
    import cv2
    run(f'{sys.executable} tex.py')
    for c in {s['src'] for s in J['shots'] if s['type']=='clip'}:
        d='work/fr_'+key(c)
        if not glob.glob(d+'/*'): os.makedirs(d,exist_ok=True); run(f"ffmpeg -v error -y -i '{c}' -r 24 -q:v 1 {d}/%04d.jpg")
    im=sorted({s['img'] for s in J['shots'] if s['type']=='image'})
    if im:
        import onnxruntime as o; m=os.path.expanduser('~/midas.onnx')
        if not os.path.exists(m): run(f'curl -sSL -o {m} https://github.com/isl-org/MiDaS/releases/download/v2_1/model-small.onnx')
        s=o.InferenceSession(m); n=s.get_inputs()[0].name
        for p in im:
            x=cv2.imread(p); h,w=x.shape[:2]; y=cv2.resize(x,(256,256),interpolation=cv2.INTER_AREA)[...,::-1]/255.; y=((y-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
            d=s.run(None,{n:y})[0].squeeze(); d=(d-d.min())/(d.max()-d.min()); np.save('work/d_'+key(p)+'.npy',cv2.GaussianBlur(cv2.resize(d,(w,h),interpolation=cv2.INTER_CUBIC),(0,0),w/84).astype(np.float32))
    print('prep ok:',len(im),'images')
L_=lambda a,b,n:[round(float(x),4) for x in np.linspace(a,b,n)]
SC={'verse':([0],1080,24),'card':([.4],1080,20),'phone':([.4],1080,20),'win':([.5],1080,16),'blank':([.4],1080,20),'worn':([0],1080,20),'name':([0]+L_(.44,.48,4)+L_(.5,.56,4),720,14),'door':([0,.3]+L_(.63,1,11),720,12)}
def scenes():
    need=sorted({s['scene'] for s in J['shots'] if s['type']=='scene'})
    def one(n):
        t,w,spp=SC[n]
        if len(glob.glob(f'r/{n}_*.png'))>=len(t): return n+' cached'
        with open(f'r/{n}.log','w') as f: c=subprocess.run([BL,'b3d/shots.py',n,','.join(map(str,t)),str(w),str(spp),f'{os.getcwd()}/r/{n}_%02d.png'],stdout=f,stderr=f).returncode
        return f"{n} {'ok' if c==0 and len(glob.glob(f'r/{n}_*.png'))>=len(t) else 'FAILED, see r/'+n+'.log'}"
    with ThreadPoolExecutor(2) as e:
        for x in e.map(one,need): print(x,flush=True)
# ---------------------------------------------------------------- picture
def picture():
    global cv2,yy,xx,vig,G,P,frost,ink; import cv2; cv2.setNumThreads(1); rng=np.random.default_rng(4)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); vig=1-.34*np.clip(((xx/W-.5)**2*1.6+(yy/H-.46)**2*1.5)*2.1,0,1)[...,None]
    P=[(rng.uniform(-.1,1.1),rng.uniform(0,1),rng.choice([4,6,8,12,22],p=[.34,.3,.2,.12,.04]),rng.uniform(.8,1.25),rng.uniform(0,6.3)) for _ in range(170)]
    n=cv2.GaussianBlur(rng.random((H//4,W//4)).astype(np.float32),(0,0),3); n=cv2.resize((n-n.min())/(n.max()-n.min()),(W,H)); ed=np.maximum(np.abs(xx/W-.5)*2,np.abs(yy/H-.5)*2); frost=(np.clip((ed-.80+.30*(n-.5))*4,0,1)**1.3*.72)[...,None]
    G=[rng.normal(0,2.6,(H,W,1)).astype(np.float32) for _ in range(6)]
sm=lambda t:(lambda x:x*x*(3-2*x))(float(np.clip(t,0,1)))
def view(im,c):
    h,w=im.shape[:2]; cx,cy,z=c; s=max(W/w,H/h)*z; return s,float(np.clip(cx,W/s/w/2,1-W/s/w/2))*w,float(np.clip(cy,H/s/h/2,1-H/s/h/2))*h
def crop(im,c): s,x,y=view(im,c); return cv2.warpAffine(im,np.float32([[s,0,W/2-x*s],[0,s,H/2-y*s]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=1).astype(np.float32)
def flow(a,b,t):
    t=float(t)
    if t<.02:return a
    if t>.98:return b
    g=lambda x:cv2.cvtColor(cv2.resize(x,None,fx=.5,fy=.5),cv2.COLOR_BGR2GRAY); f=cv2.resize(cv2.calcOpticalFlowFarneback(g(a),g(b),None,.5,5,31,4,7,1.5,0),(a.shape[1],a.shape[0]))*2
    y,x=np.mgrid[0:a.shape[0],0:a.shape[1]].astype(np.float32); return cv2.addWeighted(cv2.remap(a,x-f[...,0]*t,y-f[...,1]*t,1,borderMode=1),1-t,cv2.remap(b,x+f[...,0]*(1-t),y+f[...,1]*(1-t),1,borderMode=1),t,0)
C_={}
def rd(p):
    if p not in C_:
        if len(C_)>40: C_.clear()
        C_[p]=cv2.imread(p); assert C_[p] is not None,p
    return C_[p]
GR={'warm':((.94,1.02,1.08),1.06,1.05,0),'moon':((1.42,1.02,.74),1.04,.62,2),'winter':((1.06,1,.96),1,.92,0),'winter_night':((1.10,1,.91),1,.84,-8),'summer':((.90,1,1.07),1,1.08,0),'golden':((.80,1.08,1.22),.94,1.05,24),'bright':((1.12,1.12,1.12),1,1,0)}
def grade(im,g):
    if not g: return im
    b,c,s,l=GR[g]; m=im.mean(2,keepdims=True); im=m+(im-m)*s; return ((im-110)*c+110+l)*np.float32(b)
def dots(h,w,f,blur):
    L=np.zeros((h,w),np.float32); f(L); return cv2.GaussianBlur(np.clip(L,0,1),(0,0),blur)[...,None]
def season(k,im,t):      # seen through a frosty / sunlit window; makes one clip of a person pass for several seasons
    if k=='winter':
        b,im_=(1.28,1.04,.90),im; m=im_.mean(2,keepdims=True); im=((m+(im_-m)*.72-110)*1.05+114)*np.float32(b)
        L=cv2.resize(dots(H//2,W//2,lambda L:[cv2.circle(L,(int(((x+.03*np.sin(t*1.3+p)-.03*t)%1.1-.05)*W/2),int(((y+t*(.07+r*.011)*v)%1.1-.05)*H/2)),max(1,int(r/2)),.95 if r<12 else .42,-1,cv2.LINE_AA) for x,y,r,v,p in P],1.6),(W,H))[...,None]
        im=im*(1-L)+np.float32([255,248,238])*L; return im*(1-frost)+np.float32([250,236,218])*frost
    m=im.mean(2,keepdims=True); im=((m+(im-m)*1.12-110)*.98+130)*np.float32((.74,1.06,1.20)); gl=np.exp(-(((xx/W-1.02)/.55)**2+((yy/H-.12)/.42)**2))[...,None]; return im+gl*np.float32([60,140,215])*.95
def window_fx(im,p,s,t): # rain / snow inside a window polygon of a still (0..1 coordinates), behind the person
    h,w=im.shape[:2]; D=np.load('work/d_'+key(p)+'.npy')
    for k in('rain','snow'):
        if k not in s: continue
        q=np.float32(s[k]); x0,y0=q.min(0); x1,y1=q.max(0); kk=(p,k)
        if kk not in C_: m=cv2.fillPoly(np.zeros((h,w),np.float32),[np.int32(q*[w,h])],1); C_[kk]=cv2.GaussianBlur((m*(D<.31)).astype(np.float32),(0,0),w/250)[...,None]
        X=lambda x:int((x0+x*(x1-x0))*w); Y=lambda y:int((y0+(y%1)*(y1-y0))*h); u=w/756
        if k=='rain': L=dots(h,w,lambda L:[cv2.line(L,(X(x),Y(y+t*(1.7+v)+c)),(X(x)-2,Y(y+t*(1.7+v)+c)+int((14+r*2)*u)),.5,max(1,int(u)),cv2.LINE_AA) for x,y,r,v,c in P],.7); im=im+L*C_[kk]*np.float32([150,125,110])
        else: L=dots(h,w,lambda L:[cv2.circle(L,(X(x+.04*np.sin(t*1.5+c)),Y(y+t*.19*v)),max(1,int(r/3.2*u)),.9,-1,cv2.LINE_AA) for x,y,r,v,c in P[:120]],.8*u); im=im+L*C_[kk]*150
    return im
def verse_hl(t):
    if 'V' not in C_: C_['V']=([w for i in J.get('verse_lines',[]) for w in T[i-1]['words']],json.load(open('tex/pos.json'))['w'])
    ws,ps=C_['V']; hl=np.zeros((1400,2100),np.float32)
    for i,(w,p) in enumerate(zip(ws,ps)):
        end=ws[i+1][1] if i+1<len(ws) else 1e9; a=sm((t-w[1]+.05)/.12)*(1 if t<end else max(.34,1-(t-end)/.5*.66)); cv2.rectangle(hl,(int(p[1]-16),int(p[2]+8)),(int(p[1]+p[3]+12),int(p[2]+p[4]+4)),float(a),-1)
    return cv2.GaussianBlur(hl,(0,0),9)
QS=np.float32([[0,0],[2100,0],[2100,1400],[0,1400]])
def frame(s,t,a,b):
    u=(t-a)/(b-a); q=t-a; z0=s.get('from',[.5,.45,1.02]); z1=s.get('to',[z0[0],z0[1],z0[2]*1.07]); c=[x+(y-x)*u for x,y in zip(z0,z1)]; k=s['type']; fl=1+(.012*np.sin(t*7)+.008*np.sin(t*17) if s.get('flicker') else 0)
    if k=='clip':
        d='work/fr_'+key(s['src']); n=len(os.listdir(d)); i=(s.get('ss',0)+q*s.get('speed',1))*24; R=lambda i:rd(f'{d}/{int(np.clip(i,0,n-1))+1:04d}.jpg'); im=crop(flow(R(np.floor(i)),R(np.floor(i)+1),i-np.floor(i)),c)
    elif k=='image':
        im=window_fx(rd(s['img']).astype(np.float32),s['img'],s,q) if 'rain' in s or 'snow' in s else rd(s['img']).astype(np.float32); D=np.load('work/d_'+key(s['img'])+'.npy'); z,x,y=view(im,c); p=s.get('par',12); br=2.2*np.sin(2*np.pi*t/4.2)
        mx=((xx-W/2)/z+x).astype(np.float32); my=((yy-H/2)/z+y).astype(np.float32); d=cv2.remap(D,mx,my,1,borderMode=1)-.45; im=cv2.remap(im,(mx-d*p*(u-.5)*2/z).astype(np.float32),(my-br*np.clip(d+.1,0,1)/z).astype(np.float32),cv2.INTER_CUBIC,borderMode=1).clip(0,255)
    elif k=='card':      # print the card text onto a blank card in a flat photo; quad = its corners in image pixels, clockwise from top left
        r=rd(s['img']); im=crop(r,c).clip(0,255); z,x,y=view(r,c); M=cv2.getPerspectiveTransform(QS,np.float32([((px-x)*z+W/2,(py-y)*z+H/2) for px,py in s['quad']])); w=np.linalg.norm(np.subtract(s['quad'][1],s['quad'][0]))*z/2100
        if 'ink' not in C_: e=cv2.imread('tex/card_new.png').astype(np.float32).mean(2); e=e/np.maximum(cv2.dilate(cv2.GaussianBlur(e,(0,0),2),np.ones((61,61))),1); e=np.clip((e-.08)/.80,0,1)**1.1; e[:60]=e[-60:]=1; e[:,:60]=e[:,-60:]=1; C_['ink']=e
        m=cv2.warpPerspective(cv2.GaussianBlur(C_['ink'],(0,0),max(.1,.45/w)),M,(W,H),borderValue=1)[...,None]
        if s.get('verse'): im=im*(1+cv2.warpPerspective(verse_hl(t),M,(W,H))[...,None]*np.float32([-.30,.06,.20]))
        im=im*(m+(1-m)*np.float32([.28,.17,.15]))
    else:
        n=s['scene']; R=lambda i:rd(f'r/{n}_{i:02d}.png'); g=1.
        if n=='verse':
            im=R(0).astype(np.float32); hh,ww=im.shape[:2]; M=cv2.getPerspectiveTransform(QS,np.float32(json.load(open('tex/quad.json')))*np.float32([ww,hh])); im=(im*(1+cv2.warpPerspective(verse_hl(t),M,(ww,hh))[...,None]*np.float32([-.22,.20,.42]))).clip(0,255); g=1.28
        elif n=='door':
            o=(t-at(s['open']))/.85 if 'open' in s else -1; kn=sum(np.exp(-((t-at(x))/.022)**2) for x in s.get('knocks',[])); im=R(0) if o<=0 else flow(R(2+int(min(np.clip(o,0,1)**.8*10,9))),R(3+int(min(np.clip(o,0,1)**.8*10,9))),np.clip(o,0,1)**.8*10-int(min(np.clip(o,0,1)**.8*10,9))); g=1.12
            if kn>.02 and o<=0: im=cv2.addWeighted(im,1-min(1,kn),R(1),min(1,kn),0)
        elif n=='name':
            o=t-at(s['tear']) if 'tear' in s else -1; im=R(0) if o<0 else R(1+min(3,int(o/.05))) if o<.2 else R(5+min(3,int((o-.2)/.06)))
        elif n=='worn' and s.get('shadow',True):   # a visitor, only as a shadow leaning in
            im=R(0).astype(np.float32); h,w=im.shape[:2]; f=w/720; e=sm((q-.2)/1.9); ox=w*(1.55-.72*e)+4*f*np.sin(t*1.1); oy=h*(.30+.03*e); m=np.zeros((h,w),np.float32); Q=lambda x,y:(int(ox+(x-y*.22)*f),int(oy+y*f))
            cv2.ellipse(m,Q(0,0),(int(92*f),int(112*f)),-12,0,360,1,-1); cv2.rectangle(m,Q(-40,70),Q(52,190),1,-1); cv2.fillPoly(m,[np.int32([Q(-50,150),Q(-215,215),Q(-265,330),Q(-275,1400),Q(900,1400),Q(330,330),Q(250,215),Q(60,150)])],1); im=im*(1-cv2.GaussianBlur(m,(0,0),15*f)[...,None]*np.float32([.44,.48,.52]))
        else: im=R(0); g=1.2 if n=='phone' else 1.1 if n=='blank' else 1.
        im=crop(im,c)*g
        if n=='name': m=im.mean(2,keepdims=True); im=((m+(im-m)*1.1-110)*1.38+88)*np.float32((.90,1.0,1.06))
    im=grade(im,s.get('grade'))
    if s.get('season'): im=season(s['season'],im,q)
    im=im*fl
    if J.get('loop',True) and b>=DUR-.1:
        x=sm((t-(b-.45))/.42)
        if x>0:
            if 'L0' not in C_: _,s0,a0,b0=shots()[0]; C_['L0']=frame({**s0},a0,a0,b0+1e-6) if s0 is not s else im
            im=im*(1-x)+C_['L0']*x
    return im
def fin(im,k): return (im*vig+G[k%6]).clip(0,255).astype(np.uint8)
def stills():
    picture(); S=shots(); R=[]
    for i,s,a,b in S: R.append(np.vstack([cv2.resize(fin(frame(s,a+(b-a)*q,a,b),0),(216,384),interpolation=cv2.INTER_AREA) for q in(.1,.8)])); cv2.putText(R[-1],str(i+1),(8,34),0,1,(0,255,255),2)
    n=10; R+=[np.zeros_like(R[0])]*(-len(R)%n); cv2.imwrite('work/sheet.jpg',np.vstack([np.hstack(R[j:j+n]) for j in range(0,len(R),n)])); print('work/sheet.jpg')
def render_one(i):
    picture(); _,s,a,b=shots()[i]; k0,k1=round(a*F),round(b*F); o=f'work/p_{i+1:02d}.mp4'
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(F),'-i','-','-vf','unsharp=5:5:0.5','-threads','2','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
    for k in range(k0,k1): p.stdin.write(fin(frame(s,k/F,a,b),k).tobytes())
    p.stdin.close(); assert p.wait()==0; print('shot',i+1,k1-k0,'frames',flush=True)
def render(a):
    ids=[int(x)-1 for x in a] or range(len(J['shots']))
    with ThreadPoolExecutor(3) as e: assert not any(e.map(lambda i:subprocess.call([sys.executable,__file__,'_one',str(i)]),ids)),'a shot failed'
# ---------------------------------------------------------------- sound + captions
def mix():
    import wave; D=DUR; N=int(D*SR); rng=np.random.default_rng(2)
    load=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
    vo=load('work/vo.wav')[:N]; mix=np.zeros(N); mix[:len(vo)]+=vo; e=np.convolve(np.abs(mix)[::480],np.ones(40)/40,'same'); duck=np.interp(np.arange(N),np.arange(len(e))*480,np.clip(e/np.percentile(e,80),0,1))
    mu=np.zeros(N+8*SR); hz=lambda n:440*2**((n-69)/12)
    def note(t,n,g,d=4):
        i=int(t*SR);u=np.arange(int(d*SR))/SR
        if i+len(u)<=len(mu): mu[i:i+len(u)]+=sum(a*np.sin(2*np.pi*hz(n)*h*u)*np.exp(-u*(1+h*.9)) for h,a in((1,1),(2,.4),(3,.14)))*np.minimum(1,u/.01)*g
    def pad(t,ns,d,g):
        i=int(t*SR);u=np.arange(int(d*SR))/SR;env=np.clip(u/1.4,0,1)*np.clip((d-u)/1.4,0,1)
        for n in ns: mu[i:i+len(u)]+=(sum(np.sin(2*np.pi*hz(n)*(1+x)*u) for x in(-.0015,.0017))*env*g)[:len(mu)-i]
    Ch=dict(Bm=[47,54,59,62,66],G=[43,50,59,62,67],Em=[40,52,55,59,64],A=[45,52,57,61,64],D=[50,57,62,66,69]); turn=at(J['turn']) if 'turn' in J else D
    Q=[]
    for t0,t1,cy in((0,turn,['Bm','G','Em','A','D','Bm','G','D','A','G','Em']),(turn,D,['D','G','Bm','G','D','G','A'])):   # quiet and sad, then lifted from "turn" on
        n=max(1,round((t1-t0)/3.8)) if t1-t0>1 else 0; seq=[cy[j%len(cy)] for j in range(n)]
        if n and t1<D: seq[-1]='Em'
        if n and t1==D: seq[-1]='A'
        Q+=[(t0+(t1-t0)*j/n,(t1-t0)/n,c,t0>0,t1<D and j==n-1) for j,c in enumerate(seq)]
    for t,d,c,up,quiet in Q:
        c=Ch[c]; pad(t,[x+12 if x<48 else x for x in c[:3]],d+1,.056 if up else .045); note(t,c[0],.3)
        if up: pad(t,[c[3]+12],d+1,.014)
        for q,n in enumerate([c[2],c[4],c[3],c[2]+12]):
            if quiet and q>1: continue
            note(t+d/4.1*(q+.5)+rng.uniform(-.01,.01),n,.16)
            if up: note(t+d/4.1*q,n+12,.05)
    mu=mu[:N]; mu*=10**(-25/20)/np.sqrt(np.mean(mu**2))*(1-.45*duck); mix+=mu
    for s in J.get('sfx',[]):     # [time, name, peak dB, seconds]  or a bed: [time, name, rms dB, until-time, "bed"]
        i=int(at(s[0])*SR)
        if s[1]=='knock':
            for o in(0,.27,.54): u=np.arange(int(.22*SR))/SR; x=(np.sin(2*np.pi*(118*u+14*(1-np.exp(-u*40))))*np.exp(-u*26)+.5*np.sin(2*np.pi*310*u)*np.exp(-u*60)+.25*rng.standard_normal(len(u))*np.exp(-u*220))*.26; j=i+int(o*SR); mix[j:j+len(x)]+=x[:max(0,N-j)]
            continue
        x=load(f'sfx/{s[1]}.mp3'); bed=len(s)>4; m=int(((D if s[3]=='end' else at(s[3]))-i/SR if bed else s[3])*SR); x=np.tile(x,m//len(x)+1)[:m] if bed else x[:m]; x=x*10**(s[2]/20)/(np.sqrt(np.mean(x**2)) if bed else np.abs(x).max()); f=len(x)//6; x[-f:]*=np.linspace(1,0,f); x[:200]*=np.linspace(0,1,200); x=x[:N-i]; mix[i:i+len(x)]+=x
    mix/=max(1,np.abs(mix).max()/.95); mix[:96]*=np.linspace(0,1,96); mix[-240:]*=np.linspace(1,0,240)
    w=wave.open('work/mix.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
    h="[Script Info]\nPlayResX: 1080\nPlayResY: 1920\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: C,Jost,100,&H00FFFFFF,&H00101820,&H80000000,1,1,7,2,2,70,70,400\n[Events]\nFormat: Layer,Start,End,Style,Text\n"; ts=lambda t:f'0:{int(t//60):02d}:{t%60:05.2f}'
    for i,l in enumerate(T):
        if i+1 in J.get('verse_lines',[]): continue     # the verse is lit word by word on the card instead
        ch=[];c=[]
        for w in l['words']:
            c.append(w)
            if w[0][-1] in ',.?!' or len(c)==4 or sum(len(x[0])+1 for x in c)>19: ch.append(c);c=[]
        if c: ch.append(c)
        if len(ch)>1 and len(ch[-1])==1 and ch[-2][-1][0][-1] not in ',.?!' and sum(len(x[0])+1 for x in ch[-2]+ch[-1])<23: x=ch.pop();ch[-1]+=x
        f=[w for c in ch for w in c];k=0
        for c in ch:
            for w in c: k+=1; end=f[k][1] if k<len(f) else l['end']+.15; h+=f"Dialogue: 0,{ts(w[1])},{ts(end)},C,"+" ".join("{\\c&H7FD6FF&}"+x[0]+"{\\c&HFFFFFF&}" if x is w else x[0] for x in c)+"\n"
    open('work/c.ass','w').write(h); print('mix ok')
def join(out):
    open('work/l.txt','w').write(''.join(f'file p_{i+1:02d}.mp4\n' for i in range(len(J['shots']))))
    run(f'ffmpeg -v error -y -f concat -i work/l.txt -i work/mix.wav -filter_complex "[0:v]setsar=1,setpts=N/30/TB,ass=work/c.ass:fontsdir=.[v];[1:a]loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=48000[a]" -map "[v]" -map "[a]" -r 30 -c:v libx264 -crf 22 -maxrate 9M -bufsize 18M -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "{out}"')
    print(subprocess.run(f'ffprobe -v error -show_entries stream=codec_type,width,height,duration -of csv "{out}"; ffmpeg -hide_banner -i "{out}" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ffmpeg -v error -y -i "{out}" -vf "fps=1/2.2,scale=216:-1,tile=10x4" -frames:v 1 work/final.jpg',shell=True,capture_output=True,text=True).stdout,'work/final.jpg')
def check():
    bad=[]
    for i,s in enumerate(J['shots']):
        for p in(s.get('img'),s.get('src')):
            if p and not os.path.exists(p): bad.append(f'shot {i+1}: {p} missing')
        if s['type']=='scene' and s['scene'] not in SC: bad.append(f"shot {i+1}: unknown scene {s['scene']}")
    vw=' '.join(J['lines'][i-1]['text'] for i in J.get('verse_lines',[])); n=lambda x:re.sub(r'[^a-z ]','',x.lower()).split()
    if vw and n(vw)!=n(' '.join(J['card']['lines'])): bad.append('spoken verse_lines differ from card.lines')
    if re.search('[—–]',json.dumps(J,ensure_ascii=False)): bad.append('dash found in text')
    if os.path.exists('work/t.json'):
        load_t()
        if len(T)!=len(J['lines']) or any(' '.join(w[0] for w in t['words'])!=' '.join(l['text'].split()) for t,l in zip(T,J['lines'])): bad.append('lines changed: run voice again')
        else:
            for i,s,a,b in shots():
                print(i+1,round(a,2),round(b,2),s['type'],s.get('scene') or s.get('img') or s.get('src'))
                if b-a<.5: bad.append(f'shot {i+1} lasts {b-a:.2f}s')
                if b-a>6: bad.append(f'shot {i+1} lasts {b-a:.1f}s, split it')
    print('\n'.join(['PROBLEM '+x for x in bad]) or 'check ok')
if __name__=='__main__':
    c=sys.argv[1] if len(sys.argv)>1 else ''
    if c in('stills','render','mix','_one'): load_t()
    {'voice':voice,'prep':prep,'scenes':scenes,'stills':stills,'mix':mix,'check':check,'render':lambda:render(sys.argv[2:]),'_one':lambda:render_one(int(sys.argv[2])),'join':lambda:join(sys.argv[2])}.get(c,lambda:print(__doc__))()
