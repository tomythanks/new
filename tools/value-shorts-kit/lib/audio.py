"""python3 lib/audio.py <workdir>: original felt-piano bed (no licensed music) + CC0 sound effects + voice -> mix.wav at -14 LUFS"""
import sys,os,json,wave,subprocess,hashlib,numpy as np
W=os.path.abspath(sys.argv[1]);R0=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=48000
S=json.load(open(W+'/spec.json'));TM=json.load(open(W+'/tm.json'));T=TM['total'];N=int(T*SR);seed=int(hashlib.md5(S['id'].encode()).hexdigest(),16)%9973;rng=np.random.default_rng(seed)
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
vo=np.zeros(N);v=load(W+'/vo/work/vo.wav')[:N];vo[:len(v)]=v;L=np.zeros(N);R=np.zeros(N)
def put(x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0:return
    x=x[:N-i];L[i:i+len(x)]+=x*g*np.sqrt(.5*(1-pan));R[i:i+len(x)]+=x*g*np.sqrt(.5*(1+pan))
hz=lambda m:440*2**((m-69)/12)
def note(m,dur=2.6,vel=1):
    f=hz(m);t=np.arange(int(dur*SR))/SR;y=0
    for k,a in enumerate([1,.42,.2,.09,.05,.025],1):y=y+a*np.sin(2*np.pi*f*k*(1+.0004*k*k)*t+k)*np.exp(-t*(1.25+.55*k)*(f/260)**.35)
    nz=np.convolve(rng.standard_normal(len(t)),np.ones(24)/24,'same')*np.exp(-t*90)*.5
    return (y+nz)*np.minimum(1,t/.006)*np.minimum(1,(dur-t)/.25)*vel
def pad(ms,t0,d,g):
    t=np.arange(int(d*SR))/SR;e=np.clip(t/1.2,0,1)*np.clip((d-t)/1.2,0,1);p=0
    for m in ms:f=hz(m);p=p+np.sin(2*np.pi*f*1.0025*t)+np.sin(2*np.pi*f*.9975*t+1)+.25*np.sin(4*np.pi*f*t)
    put(p*e,t0,g)
def pop(t,m,g=.08,pan=0):
    u=np.arange(int(.12*SR))/SR;put(np.sin(2*np.pi*hz(m)*u)*np.exp(-u*42)*np.minimum(1,u/.001),t,g,pan)
def fx(n,t,db,pan=0,ln=1.4):
    x=load(f'{R0}/sfx/{n}.mp3')
    if not len(x):print('!! missing sfx',n);return
    on=np.argmax(np.abs(x)>.08*np.abs(x).max());x=x[max(0,on-200):][:int(ln*SR)];x=x*10**(db/20)/np.abs(x).max();k=min(len(x)//3,SR//6);x[-k:]*=np.linspace(1,0,k);put(x,t,1.3,pan)
pop_fmt=S['format']=='popup';ev=json.load(open(W+'/events.json')) if not pop_fmt else []
key=[0,-2,3,-4,1,-1][seed%6];B=60/([88,92,96] if pop_fmt else [70,72,76])[seed%3];bar=4*B
PROG=[[(50,[62,66,69]),(43,[59,62,67]),(47,[62,66,71]),(45,[61,64,69])],[(50,[62,66,69]),(47,[62,66,71]),(43,[59,62,67]),(45,[61,64,69])],[(43,[59,62,67]),(45,[61,64,69]),(47,[62,66,71]),(50,[62,66,69])]][seed%3]
def piano(t0,c,dens):
    put(note(c[0]-12+key,3.6,.8),t0,.2);n=[c[1][0],c[1][1],c[1][2],c[1][1]+12,c[1][2],c[1][1],c[1][0]+12,c[1][2]]
    for i in dens:put(note(n[i]+key,2.4,.5+.2*(i%4==0)),t0+i*B/2+rng.uniform(-.008,.008),.17,[-.3,0,.3,.1,-.1,.3,-.3,.1][i])
dk=next((t for k,t in ev if k=='dark'),None);lt=next((t for k,t in ev if k=='light'),None);t0,b=0,0
if dk is not None and lt is None:lt=dk+3
while t0<T-.5:
    if dk is not None and t0+bar*.6>dk and t0<lt:
        pad([38+key,45+key,53+key],dk,lt-dk+.6,.03);put(note(41+key,4,.9),dk+1,.18);t0=lt;put(note(38+key,5,1),t0,.3)
        for i,m in enumerate([62,66,69,74,78]):put(note(m+key,4,.8),t0+i*.07,.24,(i-2)*.2)
        pad([c+key for c in [50,62,66,69]],t0,bar+1,.016);t0+=bar;b=1;continue
    c=PROG[b%4];end=t0>T-bar*1.3
    if end:c=(50,[62,66,69])
    pad([c[0]+key]+[m+key for m in c[1]],t0,bar+1,.014);piano(t0,c,(0,1,2) if end else ((0,2,3,5,6) if b==0 else range(8)));t0+=bar;b+=1
env=np.convolve(np.abs(vo),np.ones(9600)/9600,'same');duck=1-.5*np.clip(env/(np.percentile(env,70)+1e-6),0,1);f=int(1.5*SR);fade=np.ones(N);fade[-f:]=np.linspace(1,0,f)**1.5
m=max(np.abs(L).max(),np.abs(R).max());L*=duck*fade*.42/m;R*=duck*fade*.42/m;bed=np.sqrt(np.mean(L**2))
for k,t in ev:
    if k=='marker':fx('marker',t,-17,ln=.42)
    elif k=='pen':fx('pen',t,-24,ln=.6)
    elif k=='switch':fx('switch',t,-24,ln=.4)
    elif k=='dark':fx('wind',t+.4,-33,ln=3.4)
    elif k=='light':fx('chime',t+.1,-25,ln=2.4)
    elif k=='page':fx('page',t,-17);fx('rustle',t+.3,-26,ln=.5)
    elif k=='cta':fx('rustle',t-.6,-22,ln=.7);fx('ding',t,-26)
if pop_fmt:
    fx('creak',.42,-27);fx('page',.55,-20)
    for i in range(6):pop(.82+i*.08,[60,64,67,69,72,76][i]+key,.07,(-1)**i*-.35)
    for i,s in enumerate(TM['lines'][1:],1):
        a=s-.42;fx('page',a,-17);fx('rustle',a+.3,-25,ln=.6)
        for j in range(5):pop(a+.42+j*.085,[55,60,64,67,72][j]+key,.05,rng.uniform(-.4,.4))
    fx('ding',TM['lines'][-1]+1.2,-26)
for q in S.get('sfx',[]):   # [name, beat number (1-based), cue word or null, dB, length]
    bi=q[1]-1;ws=TM['words'][bi]['words'];t=TM['lines'][bi]
    if q[2]:t=next(x['t'] for x in ws if x['w'].lower().strip('.,;:?!')==q[2].lower())
    fx(q[0],t,q[3] if len(q)>3 else -24,ln=q[4] if len(q)>4 else 1.4)
vr=np.sqrt(np.mean(vo[np.abs(vo)>.02]**2));vo*=.13/vr
o=np.stack([L+vo*.95,R+vo*.95],1);o/=max(1,np.abs(o).max()/.97)
w=wave.open(W+'/raw.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'/raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000',W+'/mix.wav'],check=True)
if not pop_fmt:
    import shutil;shutil.copy(W+'/mix.wav',W+'/hf/assets/mix.wav')
print('voice over music: %.1f dB'%(20*np.log10(.13/bed)))
