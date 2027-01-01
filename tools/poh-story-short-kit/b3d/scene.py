import bpy,math,sys,json,os
from mathutils import Vector
import addon_utils; addon_utils.enable('cycles',default_set=True)
ROOT=os.environ.get('FILM_ROOT',os.getcwd()).rstrip('/')+'/'
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; S.render.engine='CYCLES'; C=S.cycles; C.device='CPU'
C.use_denoising=True
try: C.denoiser='OPENIMAGEDENOISE'
except Exception as e: print(e)
C.max_bounces=6; C.diffuse_bounces=3; C.glossy_bounces=3; C.transmission_bounces=4; C.sample_clamp_indirect=6; C.use_adaptive_sampling=True; C.adaptive_threshold=.03
S.render.use_persistent_data=True; S.view_settings.view_transform='AgX'
S.view_settings.exposure=.75
try:S.view_settings.look='AgX - Punchy'
except Exception: pass
def mat(n,col=(.8,.8,.8),rough=.5,emit=None,es=1,metal=0,trans=0,sss=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=(*col,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Transmission Weight'].default_value=trans; I['Coat Weight'].default_value=coat; I['Subsurface Weight'].default_value=sss
    if emit: I['Emission Color'].default_value=(*emit,1); I['Emission Strength'].default_value=es
    return m
def nd(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items():
        if a.startswith('i_'): n.inputs[a[2:].replace('_',' ')].default_value=v
        else: setattr(n,a,v)
    return n
def wood(n,a,b,scale=1,rough=.32,coat=.5,axis='X',bump=.25):
    m=mat(n,rough=rough,coat=coat); L=m.node_tree.links; P=m.node_tree.nodes['Principled BSDF']
    tc=nd(m,'ShaderNodeTexCoord'); mp=nd(m,'ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.35*scale,4*scale,4*scale) if axis=='X' else ((4*scale,4*scale,.35*scale) if axis=='Z' else (4*scale,.35*scale,4*scale))
    L.new(tc.outputs['Object'],mp.inputs['Vector'])
    n1=nd(m,'ShaderNodeTexNoise',i_Scale=1.1,i_Detail=9,i_Roughness=.62,i_Distortion=.9); n2=nd(m,'ShaderNodeTexNoise',i_Scale=7,i_Detail=6,i_Roughness=.7)
    L.new(mp.outputs[0],n1.inputs['Vector']); L.new(mp.outputs[0],n2.inputs['Vector'])
    mx=nd(m,'ShaderNodeMath',operation='MULTIPLY_ADD'); mx.inputs[1].default_value=.35; L.new(n2.outputs[0],mx.inputs[0]); L.new(n1.outputs[0],mx.inputs[2])
    r=nd(m,'ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.45; e[0].color=(*a,1); e[1].position=.85; e[1].color=(*b,1); L.new(mx.outputs[0],r.inputs[0]); L.new(r.outputs[0],P.inputs['Base Color'])
    w=nd(m,'ShaderNodeTexNoise',i_Scale=1.6,i_Detail=5); L.new(tc.outputs['Object'],w.inputs['Vector']); mr=nd(m,'ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.35; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=rough*.6; mr.inputs['To Max'].default_value=rough*1.9; L.new(w.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],P.inputs['Roughness'])
    bp=nd(m,'ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.03; L.new(mx.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],P.inputs['Normal']); return m
def imgmat(n,path,rough=.75,emit=0,sss=0):
    m=mat(n,rough=rough); P=m.node_tree.nodes['Principled BSDF']; t=nd(m,'ShaderNodeTexImage'); t.image=bpy.data.images.load(ROOT+path); t.extension='EXTEND'; L=m.node_tree.links
    if emit: P.inputs['Base Color'].default_value=(0,0,0,1); L.new(t.outputs[0],P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value=emit
    else: L.new(t.outputs[0],P.inputs['Base Color'])
    return m
def put(o,m,bev=0,seg=4,smooth=True):
    if m: o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
        if bev: o.modifiers.new('wn','WEIGHTED_NORMAL')
    return o
def box(c,s,m,bev=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return put(o,m,bev)
def lathe(pts,m,loc=(0,0,0),n=64):
    v=[];f=[];k=len(pts)
    for i in range(n):
        a=2*math.pi*i/n
        for r,z in pts: v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(k-1):
            a=i*k+j;b=((i+1)%n)*k+j; f.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new('l',me); S.collection.objects.link(o); o.location=loc; put(o,m); o.modifiers.new('s','SUBSURF').render_levels=1; return o
def plane(c,w,h,m,rot):
    bpy.ops.mesh.primitive_plane_add(size=1,location=c,rotation=rot); o=bpy.context.object; o.scale=(w,h,1); return put(o,m,0,smooth=False)
def light(k,loc,e,col,size=1,target=None,ang=.01):
    l=bpy.data.lights.new('L',k); l.energy=e; l.color=col
    if k=='AREA': l.size=size
    elif k=='SUN': l.angle=ang
    else: l.shadow_soft_size=size
    o=bpy.data.objects.new('L',l); S.collection.objects.link(o); o.location=loc
    if target is not None: o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o
def world(col,s):
    w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(*col,1); w.node_tree.nodes['Background'].inputs[1].default_value=s
def cam(loc,tgt,lens=50,fst=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.sensor_fit='VERTICAL'; c.sensor_height=36; o=bpy.data.objects.new('c',c); S.collection.objects.link(o); S.camera=o; aim(loc,tgt)
    if fst: c.dof.use_dof=True; c.dof.aperture_fstop=fst; c.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
    return o
def aim(loc,tgt,focus=None):
    o=S.camera; o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if focus: o.data.dof.focus_distance=(Vector(focus)-Vector(loc)).length
def card(path,loc=(0,0,0),rz=0,w=3,bend=.12):
    h=w*1400/2100; nx,ny=60,40; v=[];f=[];uv=[]; r=.05*w/3
    for j in range(ny+1):
        for i in range(nx+1):
            x=(i/nx-.5)*w; y=(j/ny-.5)*h
            cx=max(0,abs(x)-(w/2-r)); cy=max(0,abs(y)-(h/2-r)); q=math.hypot(cx,cy)
            X,Y=x,y
            if q>r: X=math.copysign(w/2-r+cx*r/q,x); Y=math.copysign(h/2-r+cy*r/q,y)
            z=.012+bend*(max(0,abs(x)/(w/2)-.5)**2*1.3*(1+.5*math.copysign(1,x*y))+.05*math.sin(x*2+1)*math.cos(y*2.3)+.05)
            v.append((X,Y,z)); uv.append((i/nx,j/ny))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('card'); me.from_pydata(v,[],f); ul=me.uv_layers.new()
    for l in me.loops: ul.data[l.index].uv=uv[l.vertex_index]
    o=bpy.data.objects.new('card',me); S.collection.objects.link(o); put(o,imgmat('card',path,.8)); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.014; o.location=loc; o.rotation_euler=(0,0,rz); return o
def phone(loc,rz=0):
    b=box((0,0,0),(1.35,2.75,.16),mat('ph',(.012,.012,.014),.25,coat=.4),.075,(0,0,0)); g=box((0,0,.078),(1.25,2.63,.012),mat('gl',(.004,.005,.008),.045,coat=1),.01)
    rim=box((0,0,-.01),(1.38,2.78,.1),mat('rim',(.25,.24,.22),.25,metal=1),.05)
    e=bpy.data.objects.new('e',None); S.collection.objects.link(e)
    for o in(b,g,rim): o.parent=e
    e.location=(loc[0],loc[1],.09+loc[2]); e.rotation_euler=(0,0,rz); return e
def lamp(loc,power=260):
    br=mat('brass',(.46,.27,.1),.28,metal=1); cer=mat('cer',(.16,.24,.19),.2,coat=.8)
    lathe([(0,0),(1,0),(1.02,.08),(.9,.16),(.42,.2),(.3,.3)],br,loc); lathe([(.25,.25),(.62,.55),(.82,1.05),(.72,1.6),(.34,2.0),(.2,2.15),(.18,2.3)],cer,loc); lathe([(.07,2.2),(.07,3.2)],br,loc,24)
    sh=mat('shade',(.92,.78,.55),.9,emit=(1,.56,.2),es=2.1); lathe([(1.75,2.5),(1.05,4.5)],sh,loc); lathe([(1.77,2.5),(1.77,2.6),(1.72,2.62)],mat('tr',(.6,.42,.22),.8),loc)
    return light('POINT',(loc[0],loc[1],loc[2]+2.45),power*2.1,(1,.6,.27),.45)
def cup(loc):
    m=mat('por',(.82,.84,.85),.12,coat=1); lathe([(0,.03),(.45,.03),(1.0,.14),(1.05,.17),(.98,.17),(.45,.07),(0,.07)],m,loc); lathe([(0,.1),(.32,.1),(.52,.35),(.62,.8),(.64,.86),(.6,.86),(.48,.38),(0,.16)],m,loc); lathe([(0,.72),(.57,.72)],mat('tea',(.16,.05,.012),.05,coat=1),loc)
    bpy.ops.mesh.primitive_torus_add(location=(loc[0]+.66,loc[1],loc[2]+.52),rotation=(math.pi/2,0,0),major_radius=.2,minor_radius=.05); put(bpy.context.object,m)
def flowers(loc,s=1):
    import random; R=random.Random(4); lathe([(0,0),(.5*s,0),(.68*s,.95*s),(.76*s,.95*s),(.76*s,1.12*s),(.62*s,1.12*s),(.6*s,.9*s),(0,.9*s)],mat('terra',(.5,.17,.07),.75),loc)
    g=mat('leaf',(.07,.2,.04),.5); y=mat('pet',(.95,.55,.03),.5); o=mat('cen',(.35,.14,.02),.7)
    for i in range(46):
        a=R.random()*6.28; r=R.random()**.6*.9*s; h=(1.3+R.random()*.9)*s; bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,location=(loc[0]+r*math.cos(a),loc[1]+r*math.sin(a),loc[2]+h*.85),rotation=(R.random()*3,R.random()*3,0)); q=bpy.context.object; q.scale=(.3*s,.13*s,.03*s); put(q,g)
    for i in range(15):
        a=i*2.4; r=(i/15)**.5*.85*s; h=(2.35-r/s*.55+R.random()*.15)*s; p=Vector((loc[0]+r*math.cos(a),loc[1]+r*math.sin(a),loc[2]+h)); tilt=Vector((math.cos(a)*r,math.sin(a)*r-.5*s,.9*s)).to_track_quat('Z','Y')
        for k in range(9):
            t=k*math.pi*2/9; off=tilt@Vector((.15*s*math.cos(t),.15*s*math.sin(t),0)); bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,location=p+off); q=bpy.context.object; q.scale=(.13*s,.06*s,.02*s); q.rotation_euler=(tilt@__import__('mathutils').Quaternion((0,0,1),t)).to_euler(); put(q,y)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.075*s,location=p); put(bpy.context.object,o)
TAB=lambda:wood('table',(.035,.013,.006),(.2,.082,.03),.55,.3,.45)
def table(): return box((0,1,-.3),(22,13,.6),TAB(),.06)
def window(y=8,day=False,x=3.2,sky='tex/sky.png',es=1.6):
    fr=mat('fr',(.72,.66,.55) if day else (.35,.3,.25),.45); w,h=6,8; z0=1.2
    plane((x,y+1.6,z0+h/2),w*1.8,h*1.5,imgmat('sky',sky,emit=es),(math.pi/2,0,0)).visible_shadow=False
    for dx in(-w/2,0,w/2): box((x+dx,y,z0+h/2),(.3 if dx else .2,.35,h),fr,.04)
    for dz in(0,h/2,h): box((x,y,z0+dz),(w,.35,.3 if dz!=h/2 else .2),fr,.04)
    box((x,y-.35,z0-.22),(w+.9,1.1,.2),fr,.05)
    wl=mat('wall',(.5,.4,.28) if day else (.24,.19,.15),.9)
    box((x-w/2-7.1,y+.1,5),(14,.3,20),wl,0); box((x+w/2+7.1,y+.1,5),(14,.3,20),wl,0); box((x,y+.1,-5+z0),(w+.4,.3,10),wl,0); box((x,y+.1,z0+h+5),(w+.4,.3,10),wl,0)
def render(path,w=720,h=1280,spp=40):
    S.render.resolution_x=w; S.render.resolution_y=h; S.render.resolution_percentage=100; C.samples=spp; S.render.image_settings.file_format='PNG'; S.render.filepath=path; bpy.ops.render.render(write_still=True)
def proj(o,pts):
    from bpy_extras.object_utils import world_to_camera_view as W
    bpy.context.view_layer.update(); return [[v.x,1-v.y] for v in(W(S,S.camera,o.matrix_world@Vector(p)) for p in pts)]
