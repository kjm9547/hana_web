# Blender 시험: 펭귄·정어리를 3D로 만들어 한 컷을 렌더한다 (2026-12-24)
# 사용: blender -b -P penguin_test.py -- <flat|cel|soft> <out.png>
import bpy, bmesh, sys, math
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = argv[0] if argv else 'cel'
OUT = argv[1] if len(argv) > 1 else '/tmp/penguin.png'

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def lin(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (a,)

MATS = {}
def mat(hexcol, rough=0.65):
    if hexcol in MATS: return MATS[hexcol]
    m = bpy.data.materials.new(hexcol)
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); col = lin(hexcol)
    if MODE == 'flat':
        e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = col
        nt.links.new(e.outputs[0], out.inputs['Surface'])
    elif MODE == 'cel':
        d = nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs['Color'].default_value = (1, 1, 1, 1)
        s = nt.nodes.new('ShaderNodeShaderToRGB'); r = nt.nodes.new('ShaderNodeValToRGB')
        r.color_ramp.interpolation = 'CONSTANT'
        r.color_ramp.elements[0].position = 0.0
        r.color_ramp.elements[0].color = (col[0] * 0.66, col[1] * 0.70, col[2] * 0.84, 1)
        r.color_ramp.elements[1].position = 0.30
        r.color_ramp.elements[1].color = col
        e = nt.nodes.new('ShaderNodeEmission')
        nt.links.new(d.outputs[0], s.inputs[0]); nt.links.new(s.outputs[0], r.inputs[0])
        nt.links.new(r.outputs[0], e.inputs['Color']); nt.links.new(e.outputs[0], out.inputs['Surface'])
    else:
        p = nt.nodes.new('ShaderNodeBsdfPrincipled'); p.inputs['Base Color'].default_value = col
        p.inputs['Roughness'].default_value = rough
        nt.links.new(p.outputs[0], out.inputs['Surface'])
    MATS[hexcol] = m
    return m

P = bpy.data.objects.new('penguin', None); scene.collection.objects.link(P)

def finish(o, name, color, parent=True):
    o.name = name; o.data.materials.append(mat(color))
    for p in o.data.polygons: p.use_smooth = True
    if parent: o.parent = P
    return o

def sphere(name, loc, scale, color, rot=(0, 0, 0), parent=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = 1; sub.render_levels = 1
    return finish(o, name, color, parent)

def box(name, loc, scale, color, rot=(0, 0, 0), bevel=0.05, parent=True):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 6
    return finish(o, name, color, parent)

def torus(name, loc, R, r, color, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=24, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale
    return finish(o, name, color)

def cone(name, loc, r, h, color, parent=False):
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r, radius2=0, depth=h, location=loc)
    return finish(bpy.context.object, name, color, parent)

NAVY, DARK, CREAM, RED, YEL, ORG, BROWN = '#2B3456', '#1E2540', '#FFF6E6', '#E2453C', '#FFC43D', '#F08A24', '#C8873E'

# ── 펭귄 (정면이 -Y, 키 2.6) ──
body = sphere('body', (0, 0, 1.3), (1, 0.92, 1.3), NAVY)
for v in body.data.vertices:
    f = 1.06 - 0.25 * ((v.co.z + 1) / 2)
    v.co.x *= f; v.co.y *= f
sphere('belly', (0, -0.50, 0.92), (0.70, 0.45, 0.74), CREAM)
for sx in (-1, 1):
    sphere('foot', (0.40 * sx, -0.42, 0.09), (0.34, 0.44, 0.12), '#FFB627')
    sphere('flipper', (0.99 * sx, 0.02, 1.22), (0.13, 0.30, 0.56), DARK, rot=(0, math.radians(-14 * sx), 0))
    a = 0.47 * sx
    n = Vector((math.sin(a), -math.cos(a), 0))
    c = Vector((0.33 * sx, -0.515, 2.02))
    er = 0.27 if sx < 0 else 0.29
    sphere('eye', c, (er, 0.10, er * 1.1), '#FFFFFF', rot=(0, 0, a))
    sphere('pupil', c + n * 0.078 + Vector((0, 0, -0.085)), (0.115, 0.04, 0.125), '#1A1F2E', rot=(0, 0, a))
    sphere('glint', c + n * 0.112 + Vector((0.035, 0, -0.05)), (0.038, 0.02, 0.038), '#FFFFFF', rot=(0, 0, a))
    lid = sphere('lid', c + n * 0.008, (er * 1.05, 0.108, er * 1.15), NAVY, rot=(0, 0, a))
    bm = bmesh.new(); bm.from_mesh(lid.data)
    res = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0.08), plane_no=(0, 0, 1), clear_inner=True)
    bmesh.ops.holes_fill(bm, edges=[e for e in res['geom_cut'] if isinstance(e, bmesh.types.BMEdge)])
    bm.to_mesh(lid.data); bm.free()
sphere('beak', (0, -0.84, 1.73), (0.23, 0.20, 0.085), YEL)
sphere('beak2', (0, -0.82, 1.66), (0.15, 0.15, 0.06), ORG)
sphere('curl', (0.02, 0, 2.66), (0.06, 0.06, 0.15), NAVY, rot=(0, math.radians(-20), 0))
sphere('curl2', (0.10, 0, 2.80), (0.055, 0.055, 0.07), NAVY)
torus('scarf', (0, 0, 1.36), 0.93, 0.16, RED, rot=(math.radians(-5), 0, 0), scale=(1, 0.93, 1.2))
box('scarf_end', (-0.42, -0.93, 0.92), (0.27, 0.10, 0.74), RED, rot=(math.radians(6), math.radians(5), 0))
for z in (0.68, 0.78):
    box('stripe', (-0.405, -0.945 + (0.92 - z) * 0.1, z), (0.275, 0.105, 0.05), CREAM, rot=(math.radians(6), math.radians(5), 0), bevel=0.01)
# 가방과 정어리
torus('strap', (0, 0, 1.02), 1.0, 0.045, '#8A5A2B', rot=(0, math.radians(17), 0), scale=(1, 1.0, 1))
box('bag', (0.74, -0.70, 0.72), (0.62, 0.30, 0.50), BROWN, rot=(0, 0, 0.35), bevel=0.08)
box('flap', (0.74, -0.70, 0.90), (0.64, 0.32, 0.17), '#A86C2C', rot=(0, 0, 0.35), bevel=0.06)
S = Vector((0.74, -0.74, 1.10)); t = math.radians(-32)
sphere('sardine', S, (0.34, 0.075, 0.115), '#C9DAE8', rot=(0, t, 0.35))
sphere('sardine_back', S + Vector((-0.02, 0.0, 0.03)), (0.30, 0.07, 0.085), '#6F95B8', rot=(0, t, 0.35))
hd = Vector((math.cos(t), 0, -math.sin(t)))
sphere('s_eye', S + hd * 0.20 + Vector((0.02, -0.065, 0.03)), (0.05, 0.02, 0.05), '#FFFFFF', rot=(0, 0, 0.35))
sphere('s_pupil', S + hd * 0.205 + Vector((0.025, -0.08, 0.035)), (0.028, 0.012, 0.028), '#1A1F2E', rot=(0, 0, 0.35))
sphere('s_tail', S - hd * 0.36, (0.09, 0.03, 0.13), '#5F86A8', rot=(0, t, 0.35))

P.location = (-0.62, 0, 0); P.rotation_euler = (0, 0, math.radians(20))

# ── 배경: 눈밭, 트리 ──
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, 0)); finish(bpy.context.object, 'snow', '#F4F8FC', False)
sphere('mound', (2.2, 3.5, -0.9), (4.5, 3, 1.6), '#F4F8FC', parent=False)
TX, TY = 2.05, 1.3
bpy.ops.mesh.primitive_cylinder_add(radius=0.16, depth=0.7, location=(TX, TY, 0.35)); finish(bpy.context.object, 'trunk', '#8A5A2B', False)
for i, (r, h, z, col) in enumerate([(1.15, 1.5, 1.25, '#2F7D5B'), (0.92, 1.3, 2.05, '#35896A'), (0.68, 1.1, 2.75, '#3E9676')]):
    cone('tree%d' % i, (TX, TY, z), r, h, col)
sphere('star', (TX, TY, 3.40), (0.16, 0.16, 0.16), YEL, parent=False)
for (dx, dz, col) in [(-0.55, 0.85, RED), (0.35, 1.05, YEL), (-0.25, 1.75, CREAM), (0.26, 1.98, RED), (-0.10, 2.65, YEL), (0.62, 0.75, CREAM)]:
    r = max(0.15, (1.15 * (1 - (dz - 0.5) / 1.5)) if dz < 1.6 else (0.92 * (1 - (dz - 1.4) / 1.3)) if dz < 2.4 else (0.68 * (1 - (dz - 2.2) / 1.1)))
    y = TY - math.sqrt(max(r * r - dx * dx, 0.0)) - 0.02
    sphere('orn', (TX + dx, y, dz), (0.095, 0.095, 0.095), col, parent=False)

# ── 카메라·빛 ──
cam = bpy.data.cameras.new('cam'); cam.lens = 62
co = bpy.data.objects.new('cam', cam); scene.collection.objects.link(co)
co.location = (0.75, -11.5, 1.15)
co.rotation_euler = (Vector((0.75, 0, 1.85)) - co.location).to_track_quat('-Z', 'Y').to_euler()
scene.camera = co

sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 3.2 if MODE != 'soft' else 2.6; sun.angle = math.radians(2 if MODE == 'cel' else 18)
so = bpy.data.objects.new('sun', sun); scene.collection.objects.link(so)
so.rotation_euler = Vector((0.42, 0.72, -0.55)).to_track_quat('-Z', 'Y').to_euler()

w = bpy.data.worlds.new('w'); scene.world = w
try: w.use_nodes = True
except Exception: pass
nt = w.node_tree; nt.nodes.clear()
wo = nt.nodes.new('ShaderNodeOutputWorld'); mix = nt.nodes.new('ShaderNodeMixShader'); lp = nt.nodes.new('ShaderNodeLightPath')
bl = nt.nodes.new('ShaderNodeBackground'); bs = nt.nodes.new('ShaderNodeBackground')
bl.inputs['Color'].default_value = lin('#DCE8FF'); bl.inputs['Strength'].default_value = 0.0 if MODE == 'cel' else 0.75
bs.inputs['Color'].default_value = lin('#CFE4F5'); bs.inputs['Strength'].default_value = 1.0
nt.links.new(lp.outputs['Is Camera Ray'], mix.inputs[0]); nt.links.new(bl.outputs[0], mix.inputs[1]); nt.links.new(bs.outputs[0], mix.inputs[2])
nt.links.new(mix.outputs[0], wo.inputs['Surface'])

r = scene.render
if MODE == 'soft':
    r.engine = 'CYCLES'; scene.cycles.samples = 128; scene.cycles.use_denoising = True
else:
    for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
        try: r.engine = e; break
        except Exception: pass
r.resolution_x, r.resolution_y, r.resolution_percentage = 1008, 1238, 100
scene.view_settings.view_transform = 'Standard'
try: scene.view_settings.look = 'None'
except Exception: pass
r.image_settings.file_format = 'PNG'; r.filepath = OUT
bpy.ops.render.render(write_still=True)
print('RENDERED', MODE, r.engine, OUT)
