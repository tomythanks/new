import sys; sys.argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
import os; exec(open(os.environ.get('FILM_ROOT',os.getcwd())+'/b3d/scene.py').read())
shot=sys.argv[0]; ts=[float(x) for x in sys.argv[1].split(',')]; W=int(sys.argv[2]); spp=int(sys.argv[3]); out=sys.argv[4]
mix=lambda a,b,t:tuple(x+(y-x)*t for x,y in zip(a,b)); sm=lambda t:max(0,min(1,t))**2*(3-2*max(0,min(1,t)))
upd=lambda t:None
if shot=='win':
    world((.05,.08,.2),.3); window(y=8,x=0); flowers((1.6,7.6,1.1),.8); cup((-1.6,7.5,1.1))
    light('AREA',(2,13,14),900,(.45,.6,1),4,(0,7,2)); light('POINT',(-4,2,4),700,(1,.58,.25),.8)
    c=cam((0,-3,4.3),(0,8,4.6),42,2.2,(0,7.5,3)); upd=lambda t:aim(mix((-.3,-3,3.2),(0,-1.6,5),sm(t)),mix((0,8,3.6),(0,8,6.4),sm(t)),(0,7.8,4))
if shot in('card','verse','phone','blank'):
    world((.05,.08,.2),.35); table(); L=lamp((-2.6,3.3,0) if shot!='verse' else (-3.6,2.2,0),300); window(y=9.5,x=3.4); light('AREA',(5,8,7),170,(.4,.55,1),4,(0,0,0))
    if shot=='card': k=card('tex/card_new.png',(0,0,0),-.06); phone((2.6,1.6,0),-.45); cup((2.7,4.3,0)); cam((0,-5.6,6.4),(0,.6,0),46,3.2,(0,0,0)); upd=lambda t:(aim(mix((.5,-6.2,6.3),(-.1,-4.6,5.5),sm(t)),mix((0,.75,.3),(0,-.05,.1),sm(t)),(0,0,0)))
    if shot=='verse': k=card('tex/card_new.png',(0,0,0),0,bend=.05); cam((0,-3.3,6.6),(0,-.5,0),40,5.6,(0,0,0))
    if shot=='phone': phone((0,.5,0),.28); card('tex/card_new.png',(.75,3.35,0),.12,2.4); cup((3.1,3.6,0)); cam((0,-5,5),(0,1,0),46,2.4,(0,0,.1)); upd=lambda t:(aim(mix((.3,-5.6,4.7),(0,-4.7,4.5),t),mix((0,1.2,.2),(0,.75,.1),t),(0,.2,.1)))
    if shot=='blank':
        k=card('tex/card_blank.png',(0,0,0),.04); b=mat('pen',(.02,.035,.09),.2,coat=1); g=mat('gold',(.75,.45,.15),.22,metal=1)
        p=lathe([(0,0),(.02,.02),(.05,.35),(.1,.5)],g); q=lathe([(.1,.5),(.12,1.2),(.12,2.6),(.1,2.75),(0,2.78)],b); r=lathe([(.125,1.5),(.125,1.58)],g)
        for o in(p,q,r): o.rotation_euler=(0,math.radians(84),math.radians(14)); o.location=(.25,-1.35,.14)
        cup((2.6,3.8,0)); cam((0,-5,6),(0,.6,0),46,3.2,(0,0,0)); upd=lambda t:aim(mix((-.5,-5.9,6.2),(.05,-4.3,5.4),sm(t)),mix((0,.7,.3),(0,-.1,.1),sm(t)),(0,.1,0))
if shot in('worn','name'):
    world((1,.86,.68),.4); table(); window(y=9.5,x=1.2,day=True,sky='tex/garden.png',es=2.2); k=card('tex/card_worn.png',(0,0,0),-.1,bend=.22); flowers((-2.3,4.4,0),.95); cup((2.5,3.4,0))
    sun=light('SUN',(0,0,0),6.5,(1,.74,.44)); sun.rotation_euler=Vector((-.19,-.75,-.52)).to_track_quat('-Z','Y').to_euler(); sun.data.angle=.02
    # leaf and mullion gobo, and a visitor whose shadow crosses the table
    gm=mat('gobo',(0,0,0),1)
    import random; R=random.Random(7); d=Vector((-.19,-.75,-.52)).normalized()
    def at(px,py,dist): return Vector((px,py,0))-d*dist
    for i in range(26):
        p=at(R.uniform(-5,5),R.choice([R.uniform(2.2,6),R.uniform(-5,-2.2)]),6.2+R.random()); bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=6,location=p,rotation=(R.random()*3,R.random()*3,R.random()*3)); o=bpy.context.object; o.scale=(.34,.15,.02); put(o,gm); o.visible_camera=False
    man=bpy.data.objects.new('man',None); S.collection.objects.link(man)
    for (x,z,sx,sz) in((0,3.1,.62,.78),(0,2.2,.3,.5),(0,.2,1.55,1.9),(0,-2.6,1.45,2.6)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x,0,z)); o=bpy.context.object; o.scale=(sx,.25,sz); put(o,gm); o.parent=man; o.visible_camera=False
    man.rotation_euler=(-.5,0,0)
    if shot=='worn':
        cam((0,-5,6),(0,.6,0),46,3.4,(0,0,0))
        def upd(t):
            aim(mix((.6,-6,6),(0,-4.3,5.2),.4),mix((0,1,.4),(0,0,.1),.4),(0,0,0)); e=t; man.location=at(6.2-3.5*e,4.9-3.2*e,6)
    else:
        man.location=at(20,20,6); cam((0,-5,6),(0,.6,0),60,2.8,(0,0,0)); wm=mat('wet',(.9,.9,.9),.02,trans=1); wm.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.33
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,radius=.06); dr=bpy.context.object; put(dr,wm); dr.visible_shadow=False
        tx,ty=.66,.30
        def upd(t):
            aim((.3,-2.5,3.5),(.12,.3,0),(.12,.5,0)); f=(t-.38)/.1
            if f<0: dr.location=(tx,ty,9)
            elif f<1: dr.location=(tx,ty,.1+3*(1-f*f)); dr.scale=(.8,.8,1.25)
            else: dr.location=(tx,ty,.045); g=min(1,(f-1)/.6+.35); dr.scale=(1.45*g,1.35*g,.42)
if shot=='door':
    world((.5,.55,.7),.16); wl=mat('wall',(.52,.43,.31),.9); dw=wood('dw',(.11,.035,.012),(.3,.115,.04),.5,.35,.35,'Z'); fr=mat('fr',(.7,.62,.5),.4)
    box((-7.4,8,5),(9.9,.4,20),wl,0); box((7.4,8,5),(9.9,.4,20),wl,0); box((0,8,14.3),(4.9,.4,8),wl,0); box((0,2,-.15),(24,20,.3),wood('fl',(.06,.025,.01),(.2,.09,.035),.35,.28,.5,'Y'),0)
    for x in(-2.75,2.75): box((x,7.75,5.1),(.5,.35,10.5),fr,.06)
    box((0,7.75,10.45),(6.2,.4,.6),fr,.06)
    for sx in(-1,1): box((sx*6.5,7.72,1.3),(7,.16,2.6),fr,.04); box((sx*6.5,7.66,2.7),(7,.3,.22),fr,.04)
    plane((0,22,6),34,26,imgmat('gar','tex/garden.png',emit=4.5),(math.pi/2,0,0)).visible_shadow=False
    box((0,5.2,.04),(5.4,4.6,.1),mat('rug',(.20,.045,.03),1),.04); box((0,5.2,.05),(4.7,3.9,.1),mat('rug2',(.34,.20,.11),1),.04); box((0,8,.02),(4.9,.5,.06),fr,.02)
    hz=bpy.data.objects.new('h',None); S.collection.objects.link(hz); hz.location=(-2.48,7.95,0); P=[box((2.48,0,5.05),(4.92,.26,10),dw,.03)]
    for cx in(-1.12,1.12):
        for cz,hh in((2.3,3.2),(7,4.6)): P.append(box((2.48+cx,-.1,cz),(1.72,.18,hh),dw,.09)); P.append(box((2.48+cx,-.17,cz),(1.2,.16,hh-.5),dw,.07))
    br=mat('kn',(.6,.36,.12),.2,metal=1); bpy.ops.mesh.primitive_uv_sphere_add(radius=.24,location=(4.5,-.48,4.7)); P.append(put(bpy.context.object,br)); P.append(box((4.5,-.16,4.7),(.42,.08,1.3),br,.05))
    for o in P: o.parent=hz
    light('SUN',(0,0,0),12,(1,.78,.46),target=None).rotation_euler=Vector((.12,-.86,-.36)).to_track_quat('-Z','Y').to_euler(); light('AREA',(-5,-2,9),520,(1,.62,.32),4,(0,8,4))
    gm=mat('man',(.03,.03,.035),.9)
    for (x,z,sx,sz) in((0,8.15,.6,.75),(0,7.3,.3,.5),(0,5.5,1.3,1.5),(0,4,1.1,1.7),(-.42,1.9,.48,2.2),(.42,1.9,.48,2.2),(-1.28,5.1,.34,1.6),(1.28,5.1,.34,1.6)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x+.3,11.5,z)); o=bpy.context.object; o.scale=(sx,.5,sz); put(o,gm); o.visible_camera=False; o.visible_glossy=False; o.visible_diffuse=False
    cam((0,-9,5),(0,8,5),40)
    def upd(t):
        kn=0
        for a in(.3,.38,.46): kn+=math.exp(-((t-a)/.012)**2)*.012
        hz.rotation_euler=(0,0,kn+1.25*sm((t-.62)/.38)); aim((.5,-8.6,4.5),(0,8,4.2))
import time
for i,t in enumerate(ts):
    upd(t); a=time.time(); render(out%i if '%' in out else out,W,W*16//9,spp); print('R',shot,t,round(time.time()-a,1),flush=True)
if shot in('verse',): json.dump(proj(k,[(-1.5,1,.02),(1.5,1,.02),(1.5,-1,.02),(-1.5,-1,.02)]),open(ROOT+'tex/quad.json','w'))
