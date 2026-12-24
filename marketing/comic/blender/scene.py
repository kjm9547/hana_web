# 2화 1컷(트리를 올려다보는 펭귄과 정어리)을 Blender로 렌더한다. 완성 컷 시험 (2026-12-24)
# 사용: blender -b -P scene.py -- <out.png> [samples] [face]
import bpy, bmesh, sys, math, random, os
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else '/tmp/scene.png'
SAMPLES = int(argv[1]) if len(argv) > 1 else 96
FACE = argv[2] if len(argv) > 2 else 'lookup'
HERE = os.path.dirname(os.path.abspath(__file__))
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
PX = 90.0  # 2D 펭귄 좌표(240×280)의 90px = 1 단위

def lin(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (a,)

def setin(node, names, value):
    for n in names:
        if n in node.inputs:
            node.inputs[n].default_value = value; return True
    return False

def new_mat(name):
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); p = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(p.outputs[0], out.inputs['Surface'])
    return m, nt, p

MATS = {}
def pm(color, rough=0.55, sss=0.0, emit=0.0, metal=0.0, sheen=0.0, bump=0.0):
    key = (color, rough, sss, emit, metal, sheen, bump)
    if key in MATS: return MATS[key]
    m, nt, p = new_mat(color)
    p.inputs['Base Color'].default_value = lin(color); p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    if sss:
        setin(p, ['Subsurface Weight', 'Subsurface'], sss); setin(p, ['Subsurface Scale'], 0.25)
        setin(p, ['Subsurface Radius'], (1.0, 0.6, 0.5))
    if emit:
        setin(p, ['Emission Color', 'Emission'], lin(color)); setin(p, ['Emission Strength'], emit)
    if sheen: setin(p, ['Sheen Weight', 'Sheen'], sheen)
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 38; n.inputs['Detail'].default_value = 3
        b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = 0.03
        tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
        nt.links.new(n.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    MATS[key] = m
    return m

def link(o, parent):
    if o.name not in scene.collection.objects: scene.collection.objects.link(o)
    if parent is not None: o.parent = parent
    return o

def smooth(o):
    for p in o.data.polygons: p.use_smooth = True

def sphere(name, loc, scale, mat, rot=(0, 0, 0), parent=None, sub=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = scale; o.data.materials.append(mat); smooth(o)
    if sub: s = o.modifiers.new('sub', 'SUBSURF'); s.levels = sub; s.render_levels = sub
    o.parent = parent
    return o

def box(name, loc, size, mat, rot=(0, 0, 0), bevel=0.05, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 8
    o.data.materials.append(mat); smooth(o); o.parent = parent
    return o

def lathe(name, prof, mat, n=96, ysc=1.0, loc=(0, 0, 0), parent=None):
    bm = bmesh.new(); rows = []
    for (r, z) in prof:
        if r < 1e-5: rows.append([bm.verts.new((0, 0, z))])
        else: rows.append([bm.verts.new((r * math.cos(2 * math.pi * i / n), ysc * r * math.sin(2 * math.pi * i / n), z)) for i in range(n)])
    for a, b in zip(rows, rows[1:]):
        for i in range(n):
            j = (i + 1) % n
            if len(a) == 1 and len(b) == 1: continue
            if len(a) == 1: bm.faces.new((a[0], b[i], b[j]))
            elif len(b) == 1: bm.faces.new((a[i], b[0], a[j]))
            else: bm.faces.new((a[i], b[i], b[j], a[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.location = loc; me.materials.append(mat); smooth(o)
    return link(o, parent)

def tube(name, pts, radius, mat, cyclic=False, radii=None, parent=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 8; cu.use_fill_caps = True
    sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1)
    for i, (p, c) in enumerate(zip(sp.points, pts)):
        p.co = (c[0], c[1], c[2], 1); p.radius = radii[i] if radii else 1.0
    sp.use_cyclic_u = cyclic; sp.use_endpoint_u = not cyclic; sp.order_u = 4; sp.resolution_u = 12
    o = bpy.data.objects.new(name, cu); cu.materials.append(mat)
    return link(o, parent)

def bez(p0, p1, p2, p3, n):
    out = []
    for i in range(n + 1):
        t = i / n; u = 1 - t
        out.append(tuple(u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3)))
    return out

NAVY, DARK, CREAM, RED, YEL, ORG, BROWN = '#2B3456', '#1E2540', '#FFF6E6', '#E2453C', '#FFC43D', '#F08A24', '#C8873E'

# ── 펭귄: 2D 몸 윤곽을 그대로 돌려서 만든다 (정면 = -Y) ──
prof_px = bez((120, 26), (176, 26), (213, 84), (215, 160), 28) + bez((215, 160), (217, 226), (178, 262), (120, 262), 28)[1:]
PROF = [((x - 120) / PX, (262 - y) / PX) for x, y in prof_px]
YS = 0.9
def body_r(z):
    for (r0, z0), (r1, z1) in zip(PROF, PROF[1:]):
        if z1 <= z <= z0: return r0 + (r1 - r0) * ((z0 - z) / (z0 - z1) if z0 != z1 else 0)
    return 0.0
def front_y(x, z, off=0.0):
    r = body_r(z) + off
    return -YS * math.sqrt(max(r * r - x * x, 0.0))

P = bpy.data.objects.new('penguin', None); scene.collection.objects.link(P)

# 몸 재질: 남색 + 정면에서 투영한 얼굴·배 데칼
bm_, nt, pr = new_mat('body')
pr.inputs['Roughness'].default_value = 0.5
setin(pr, ['Subsurface Weight', 'Subsurface'], 0.12); setin(pr, ['Subsurface Scale'], 0.2)
tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], sep.inputs[0])
def math_node(op, a, b):
    n = nt.nodes.new('ShaderNodeMath'); n.operation = op
    for i, v in enumerate((a, b)):
        if isinstance(v, (int, float)): n.inputs[i].default_value = v
        else: nt.links.new(v, n.inputs[i])
    return n.outputs[0]
u = math_node('ADD', math_node('MULTIPLY', sep.outputs['X'], PX / 240), 0.5)
v = math_node('ADD', math_node('MULTIPLY', sep.outputs['Z'], PX / 280), 18 / 280)
comb = nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(u, comb.inputs['X']); nt.links.new(v, comb.inputs['Y'])
img = nt.nodes.new('ShaderNodeTexImage'); img.image = bpy.data.images.load(os.path.join(HERE, 'face-%s.png' % FACE)); img.extension = 'CLIP'
nt.links.new(comb.outputs[0], img.inputs['Vector'])
front = math_node('LESS_THAN', sep.outputs['Y'], -0.05)
fac = math_node('MULTIPLY', img.outputs['Alpha'], front)
mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
nt.links.new(fac, mix.inputs['Factor']); mix.inputs['A'].default_value = lin(NAVY); nt.links.new(img.outputs['Color'], mix.inputs['B'])
nt.links.new(mix.outputs['Result'], pr.inputs['Base Color'])
lathe('body', PROF, bm_, ysc=YS, parent=P)

skin = lambda c, **k: pm(c, rough=0.5, sss=0.1, **k)
for sx in (-1, 1):
    sphere('foot', (0.40 * sx, -0.40, 0.10), (0.34, 0.46, 0.125), skin('#FFB627'), rot=(0, 0, math.radians(-10 * sx)), parent=P)
    sphere('flipper', (1.00 * sx, 0.04, 0.95), (0.15, 0.30, 0.52), skin(DARK), rot=(0, math.radians(-15 * sx), 0), parent=P)
zb = (262 - 111) / PX
sphere('beak', (0, front_y(0, zb) - 0.03, zb), (0.235, 0.16, 0.085), skin(YEL), parent=P)
sphere('beak2', (0, front_y(0, zb - 0.1) + 0.05, zb - 0.095), (0.14, 0.13, 0.05), skin(ORG), parent=P)
tube('curl', [(-0.02, 0, 2.52), (-0.10, 0, 2.72), (-0.08, 0, 2.86), (0.03, 0, 2.90), (0.10, 0, 2.84)], 0.075, pm(NAVY, 0.5), radii=[1.2, 1.0, 0.85, 0.7, 0.45], parent=P)
# 목도리: 뜨개 느낌
wool = lambda c: pm(c, rough=0.95, sheen=0.6, bump=0.35)
zs = 1.36
bpy.ops.mesh.primitive_torus_add(major_radius=body_r(zs) + 0.05, minor_radius=0.165, major_segments=96, minor_segments=24, location=(0, 0, zs), rotation=(math.radians(6), 0, 0))
sc = bpy.context.object; sc.scale = (1, YS, 1.12); sc.data.materials.append(wool(RED)); smooth(sc); sc.parent = P
ex, ez = -0.44, 0.97
an = math.atan2(ex, -front_y(ex, ez))
box('scarf_end', (ex, front_y(ex, ez, 0.09), ez), (0.31, 0.11, 0.84), wool(RED), rot=(math.radians(-3), 0, an), bevel=0.05, parent=P)
for z in (0.70, 0.81):
    box('stripe', (ex, front_y(ex, ez, 0.09) - 0.006, z), (0.318, 0.118, 0.055), wool(CREAM), rot=(math.radians(-3), 0, an), bevel=0.012, parent=P)
# 가방 끈: 왼쪽 어깨(목도리 밑)에서 오른쪽 허리로
strap = []
for i in range(96):
    ph = 2 * math.pi * i / 96; z = 1.10 - 0.27 * math.cos(ph); r = body_r(z) + 0.03
    strap.append((r * math.cos(ph), YS * r * math.sin(ph), z))
tube('strap', strap, 0.042, pm('#8A5A2B', 0.7), cyclic=True, parent=P)
# 가방
bx, bz = 0.66, 0.60; ba = math.atan2(bx, -front_y(bx, bz))
bc = Vector((bx, front_y(bx, bz), bz)) + Vector((math.sin(ba), -math.cos(ba), 0)) * 0.16
leather = lambda c: pm(c, rough=0.6)
box('bag', bc, (0.78, 0.34, 0.62), leather(BROWN), rot=(0, 0, ba), bevel=0.09, parent=P)
box('flap', bc + Vector((math.sin(ba), -math.cos(ba), 0)) * 0.012 + Vector((0, 0, 0.19)), (0.80, 0.35, 0.26), leather('#A86C2C'), rot=(0, 0, ba), bevel=0.08, parent=P)
box('buckle', bc + Vector((math.sin(ba), -math.cos(ba), 0)) * 0.185 + Vector((0, 0, 0.07)), (0.11, 0.03, 0.08), pm('#8A5A2B', 0.4, metal=0.3), rot=(0, 0, ba), bevel=0.012, parent=P)

# ── 정어리: 가방에서 고개를 내민다 ──
F = bpy.data.objects.new('sardine', None); scene.collection.objects.link(F); F.parent = P
fm, fnt, fp = new_mat('fish'); fp.inputs['Roughness'].default_value = 0.5
ftc = fnt.nodes.new('ShaderNodeTexCoord'); fs = fnt.nodes.new('ShaderNodeSeparateXYZ'); fnt.links.new(ftc.outputs['Object'], fs.inputs[0])
fr = fnt.nodes.new('ShaderNodeValToRGB'); fmap = fnt.nodes.new('ShaderNodeMapRange'); fmap.inputs['From Min'].default_value = -1; fmap.inputs['From Max'].default_value = 1
fnt.links.new(fs.outputs['Z'], fmap.inputs['Value']); fnt.links.new(fmap.outputs[0], fr.inputs[0])
el = fr.color_ramp.elements; el[0].position = 0.24; el[0].color = lin('#EEF4F8'); el[1].position = 0.60; el[1].color = lin('#6F95B8')
m_ = fr.color_ramp.elements.new(0.36); m_.color = lin('#C9DAE8'); m2 = fr.color_ramp.elements.new(0.52); m2.color = lin('#C9DAE8')
fnt.links.new(fr.outputs['Color'], fp.inputs['Base Color'])
sphere('f_body', (0, 0, 0), (0.40, 0.10, 0.135), fm, parent=F)
sphere('f_eye', (0.22, -0.083, 0.035), (0.062, 0.022, 0.062), pm('#FFFFFF', 0.3), parent=F, sub=0)
sphere('f_pupil', (0.228, -0.100, 0.048), (0.036, 0.012, 0.036), pm('#1A1F2E', 0.2), parent=F, sub=0)
sphere('f_glint', (0.24, -0.111, 0.062), (0.012, 0.006, 0.012), pm('#FFFFFF', 0.2, emit=1.0), parent=F, sub=0)
for i in range(3):
    sphere('f_dot', (-0.14 + i * 0.09, -0.094, 0.012), (0.016, 0.008, 0.016), pm('#3F6688', 0.5), parent=F, sub=0)
sphere('f_blush', (0.17, -0.088, -0.035), (0.03, 0.01, 0.018), pm('#F4A7A0', 0.6), parent=F, sub=0)
F.scale = (1.25, 1.25, 1.25); F.location = bc + Vector((0.06, -0.05, 0.36)); F.rotation_euler = (0, math.radians(-40), ba * 0.35)

P.location = (-0.30, 0, 0); P.rotation_euler = (math.radians(-3), 0, math.radians(16))

# ── 트리 ──
TX, TY = 1.95, 1.9
TIERS = [(0.55, 1.30, 1.25), (1.28, 1.08, 1.15), (1.95, 0.86, 1.05), (2.56, 0.62, 0.98)]
greens = ['#2C7556', '#31805E', '#378B66', '#3E9670']
def tier_prof(z0, r, h):
    pts = [(0, z0 + h), (r - 0.13, z0 + 0.21)]
    for k in range(7):
        t = math.radians(65 - k * 155 / 6); pts.append((r - 0.13 + 0.11 * math.cos(t), z0 + 0.11 + 0.11 * math.sin(t)))
    pts += [(r - 0.3, z0 + 0.0), (0, z0 + 0.02)]
    return pts
for i, (z0, r, h) in enumerate(TIERS):
    lathe('tier%d' % i, tier_prof(z0, r, h), pm(greens[i], 0.75, sss=0.05), n=72, loc=(TX, TY, 0))
bpy.ops.mesh.primitive_cylinder_add(radius=0.17, depth=0.8, location=(TX, TY, 0.4)); t_ = bpy.context.object; t_.data.materials.append(pm('#7A4E26', 0.8)); smooth(t_)
def tree_r(z):
    best = 0.0
    for (z0, r, h) in TIERS:
        if z0 + 0.21 <= z <= z0 + h: best = max(best, (r - 0.13) * (1 - (z - z0 - 0.21) / (h - 0.21)))
    return best
bulbs = ['#FFD27A', '#FFD27A', '#FF7A66', '#FFF1CF', '#FFD27A', '#8FD6FF']
for i in range(64):
    t = i / 63; z = 0.82 + t * 2.55; r = tree_r(z)
    if r <= 0.02: continue
    a = t * 6.2 * 2 * math.pi - 1.9
    sphere('bulb', (TX + (r + 0.035) * math.cos(a), TY + (r + 0.035) * math.sin(a), z), (0.05, 0.05, 0.05), pm(bulbs[i % len(bulbs)], 0.3, emit=5.0), sub=0)
for (ang, z, col) in [(-2.2, 1.00, RED), (-1.35, 1.25, '#F2B632'), (-0.75, 0.95, CREAM), (-1.9, 1.75, '#F2B632'), (-1.1, 2.05, RED), (-1.65, 2.42, CREAM), (-0.9, 2.75, '#F2B632'), (-2.3, 2.95, RED), (-2.75, 1.45, CREAM)]:
    r = tree_r(z) + 0.06
    sphere('orn', (TX + r * math.cos(ang), TY + r * math.sin(ang), z), (0.115, 0.115, 0.115), pm(col, 0.22, metal=0.35), sub=1)
# 별
bm = bmesh.new(); ring = []
for i in range(10):
    a = math.pi / 2 + i * math.pi / 5; r = 0.30 if i % 2 == 0 else 0.135
    ring.append(bm.verts.new((r * math.cos(a), 0, r * math.sin(a))))
cf = bm.verts.new((0, -0.09, 0)); cb = bm.verts.new((0, 0.09, 0))
for i in range(10):
    bm.faces.new((ring[i], ring[(i + 1) % 10], cf)); bm.faces.new((ring[(i + 1) % 10], ring[i], cb))
me = bpy.data.meshes.new('star'); bm.to_mesh(me); bm.free()
st = bpy.data.objects.new('star', me); st.location = (TX, TY, 3.80); me.materials.append(pm('#FFD24A', 0.4, emit=2.5)); scene.collection.objects.link(st)

# ── 눈밭, 눈송이, 먼 불빛 ──
snow = pm('#DDE6F4', 0.9, sss=0.3)
bpy.ops.mesh.primitive_plane_add(size=160, location=(0, 20, 0)); g = bpy.context.object; g.data.materials.append(snow)
for (loc, sc_) in [((-3.5, 6, -1.2), (6, 5, 2.2)), ((5, 8, -1.4), (7, 5, 2.6)), ((1.9, 2.0, -0.42), (1.9, 1.7, 0.62)), ((-0.3, 0.1, -0.30), (1.7, 1.5, 0.36))]:
    sphere('mound', loc, sc_, snow, sub=1)
flake = pm('#FFFFFF', 0.6, emit=0.6)
FLAKES = [(random.uniform(-3.5, 5.0), random.uniform(-3.0, 9.0), random.uniform(0.3, 5.2), random.uniform(0.018, 0.034)) for i in range(110)]
for i in range(46):
    x, y, z = random.uniform(-16, 18), random.uniform(26, 46), random.uniform(0.6, 11)
    col = random.choice(['#FFD27A', '#FFD27A', '#FFB3A0', '#FFE9C2', '#9FC8FF'])
    sphere('far', (x, y, z), (0.33, 0.33, 0.33), pm(col, 0.5, emit=random.uniform(1.1, 2.0)), sub=0)

# ── 카메라 ──
cam = bpy.data.cameras.new('cam'); cam.lens = 66
co = bpy.data.objects.new('cam', cam); scene.collection.objects.link(co)
co.location = (0.74, -11.0, 1.25)
tgt = Vector((0.74, 0, 1.72))
co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.use_dof = True; cam.dof.focus_distance = 10.6; cam.dof.aperture_fstop = 1.6
scene.camera = co
# 눈송이: 캡션(왼쪽 위)과 얼굴 자리는 비운다
from bpy_extras.object_utils import world_to_camera_view
bpy.context.view_layer.update()
for (x, y, z, r) in FLAKES:
    v = world_to_camera_view(scene, co, Vector((x, y, z)))
    if (v.x < 0.66 and v.y > 0.80) or (0.10 < v.x < 0.52 and 0.44 < v.y < 0.62): continue
    sphere('flake', (x, y, z), (r, r, r), flake, sub=0)

# ── 빛: 차가운 저녁빛 + 트리에서 오는 따뜻한 빛 ──
def area(name, loc, target, energy, color, size):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = energy; l.color = lin(color)[:3]; l.size = size
    o = bpy.data.objects.new(name, l); scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area('key', (-4.5, -7.5, 6.5), (0, 0, 1.4), 700, '#DCE6FF', 7)
area('rim', (-5.0, 6.0, 5.0), (0, 0, 1.6), 650, '#9FB6FF', 4)
area('fill', (2.0, -9.0, 1.0), (0, 0, 1.3), 90, '#C8D4FF', 8)
wl = bpy.data.lights.new('warm', 'POINT'); wl.energy = 120; wl.color = lin('#FFB55C')[:3]; wl.shadow_soft_size = 0.6
wo_ = bpy.data.objects.new('warm', wl); scene.collection.objects.link(wo_); wo_.location = (1.75, -0.55, 2.5)

w = bpy.data.worlds.new('w'); scene.world = w
try: w.use_nodes = True
except Exception: pass
wn = w.node_tree; wn.nodes.clear()
wout = wn.nodes.new('ShaderNodeOutputWorld'); wmix = wn.nodes.new('ShaderNodeMixShader'); lp = wn.nodes.new('ShaderNodeLightPath')
amb = wn.nodes.new('ShaderNodeBackground'); amb.inputs['Color'].default_value = lin('#4A5C9C'); amb.inputs['Strength'].default_value = 0.4
sky = wn.nodes.new('ShaderNodeBackground'); wtc = wn.nodes.new('ShaderNodeTexCoord'); wsep = wn.nodes.new('ShaderNodeSeparateXYZ'); wr = wn.nodes.new('ShaderNodeValToRGB')
wn.links.new(wtc.outputs['Window'], wsep.inputs[0]); wn.links.new(wsep.outputs['Y'], wr.inputs[0])
we = wr.color_ramp.elements; we[0].position = 0.25; we[0].color = lin('#8E9DD6'); we[1].position = 1.0; we[1].color = lin('#35447F')
wn.links.new(wr.outputs['Color'], sky.inputs['Color']); sky.inputs['Strength'].default_value = 1.0
wn.links.new(lp.outputs['Is Camera Ray'], wmix.inputs[0]); wn.links.new(amb.outputs[0], wmix.inputs[1]); wn.links.new(sky.outputs[0], wmix.inputs[2])
wn.links.new(wmix.outputs[0], wout.inputs['Surface'])

r = scene.render; r.engine = 'CYCLES'
scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'METAL'; prefs.get_devices()
    for d in prefs.devices: d.use = True
    scene.cycles.device = 'GPU'
except Exception as e:
    print('GPU 설정 실패, CPU로 렌더:', e)
r.resolution_x, r.resolution_y, r.resolution_percentage = 1008, 1238, 100
scene.view_settings.view_transform = 'Standard'
try: scene.view_settings.look = 'None'
except Exception: pass
r.image_settings.file_format = 'PNG'; r.filepath = OUT
bpy.ops.render.render(write_still=True)
print('RENDERED', OUT)
