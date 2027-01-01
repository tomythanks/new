import numpy as np,json,os
CARD=json.load(open('film.json'))['card']; os.makedirs('tex',exist_ok=True)
from PIL import Image,ImageDraw,ImageFont,ImageFilter
rng=np.random.default_rng(5)
W,H=2100,1400
def noise(h,w,s):
    a=rng.random((max(2,h//s),max(2,w//s)))*255
    return np.asarray(Image.fromarray(a.astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
def paper(worn):
    b=np.ones((H,W,3))*[240,228,202]
    n=noise(H,W,3)*9+noise(H,W,40)*8+noise(H,W,400)*12; b+=n[...,None]
    if worn:
        yy,xx=np.mgrid[0:H,0:W]; d=np.minimum.reduce([xx,yy,W-xx,H-yy])
        e=np.exp(-d/90.)*(.7+noise(H,W,60)); b-=e[...,None]*[22,30,40]
        c=np.exp(-((xx-.5*(yy-700)*.1-1480)/5.)**2); b-=c[...,None]*26; c=np.exp(-((xx+.35*yy-420)/5.)**2)*(yy>850); b-=c[...,None]*30
        for cx,cy,r in((1760,1120,150),):
            q=np.hypot(xx-cx,yy-cy)+noise(H,W,80)*16; b-=(np.exp(-((q-r)/9.)**2)*.8+(q<r)*.13)[...,None]*[30,44,62]
    return b
def card(name,worn,fn):
    b=paper(worn); m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    f=lambda s:ImageFont.truetype('Cormorant-Bold.ttf',s)
    def ff(s,wt=600):
        x=f(s)
        try:x.set_variation_by_axes([wt])
        except Exception:pass
        return x
    pos={}
    V=CARD['lines']; size=122
    while max(d.textlength(l,font=ff(size,700)) for l in V)>1745: size-=2
    y=610; F=ff(size,700); sp=d.textlength(' ',font=F)
    for ln in V:
        x=(W-d.textlength(ln,font=F))/2
        for w in ln.split():
            l=d.textlength(w,font=F); d.text((x,y),w,font=F,fill=225); pos.setdefault('w',[]).append((w,x,y+20,l,120)); x+=l+sp
        y+=168
    F=ff(74,700); s=CARD['ref'].upper(); x=(W-sum(d.textlength(c,font=F)+12 for c in s))/2
    pos['ref']=(x,1172,W-2*x,90)
    for c in s: d.text((x,1170),c,font=F,fill=190); x+=d.textlength(c,font=F)+12
    d.line((W/2-170,545,W/2+170,545),fill=120,width=3)
    F=ff(104,600); d.text((430,330),'for',font=F,fill=200)
    d.line((640,450,1640,450),fill=110,width=4)
    ink=np.array([62,44,34]); a=np.asarray(m).astype(float)[...,None]/255*(.72 if worn else .93)
    if worn: a*=(.85+noise(H,W,12)*.9)[...,None].clip(.45,1)
    b=b*(1-a)+ink*a
    if name:
        m2=Image.new('L',(W,H),0); d2=ImageDraw.Draw(m2); F=ImageFont.truetype('Hand.ttf',min(215,int(215*6/max(6,len(name))))); l=d2.textlength(name,font=F); d2.text((1140-l/2,165),name,font=F,fill=255)
        pos['name']=(1140-l/2,180,l,300)
        a=np.asarray(m2.filter(ImageFilter.GaussianBlur(1))).astype(float)/255
        if worn:
            yy,xx=np.mgrid[0:H,0:W]; rub=np.exp(-(((xx-1180)/330.)**2+((yy-330)/120.)**2))
            sm=np.asarray(m2.filter(ImageFilter.GaussianBlur(16))).astype(float)/255
            a=a*(1-.72*rub)*(.8+noise(H,W,10)*.8).clip(.3,1)+sm*.28*rub
        b=b*(1-a[...,None]*.9)+np.array([36,52,96])*a[...,None]*.9
    Image.fromarray(b.clip(0,255).astype('uint8')).save(fn); return pos
import json
P=card(CARD['name'],0,'tex/card_new.png'); card(CARD['name'],1,'tex/card_worn.png'); card('',0,'tex/card_blank.png')
json.dump(P,open('tex/pos.json','w'))
# night sky, garden
h,w=1400,1000; g=np.linspace(0,1,h)[:,None,None]; s=np.array([10,20,58])*(1-g)+np.array([44,72,132])*g; s=np.repeat(s,w,1)+noise(h,w,160)[...,None]*[18,20,26]
im=Image.fromarray(s.clip(0,255).astype('uint8')); d=ImageDraw.Draw(im)
for _ in range(170):
    x,y=rng.integers(0,w),int(rng.random()**1.3*h*.85); r=rng.choice([1,1,1,2]); v=int(rng.integers(130,255)); d.ellipse((x-r,y-r,x+r,y+r),fill=(v,v,255))
gl=Image.new('RGB',(w,h)); g2=ImageDraw.Draw(gl); g2.ellipse((640,330,716,420),fill=(255,248,225)); im=Image.fromarray((np.asarray(im).astype(float)+np.asarray(gl.filter(ImageFilter.GaussianBlur(70))).astype(float)*1.1+np.asarray(gl.filter(ImageFilter.GaussianBlur(2))).astype(float)).clip(0,255).astype('uint8')); im.save('tex/sky.png')
im=Image.new('RGB',(1400,1400),(255,238,200)); d=ImageDraw.Draw(im)
for i in range(700):
    x,y=rng.integers(-50,1450),rng.integers(250,1450); r=rng.integers(20,90); t=(y-250)/1200
    c=np.array([255,226,150])*(1-t)+np.array([196,140,46])*t+rng.integers(-14,14); d.ellipse((x-r,y-r,x+r,y+r),fill=tuple(int(v) for v in c.clip(0,255)))
im.filter(ImageFilter.GaussianBlur(13)).save('tex/garden.png')
