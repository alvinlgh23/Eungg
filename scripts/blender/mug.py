"""Eungi's mug: modelled, ambient-occlusion baked and exported as public/models/mug.glb.

Run headless (from the repo root):
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/blender/mug.py -- [--preview out.png]

Frame matches the procedural mug it replaces in components/Room.tsx: origin at the body's
mid-height (base at y=-.18, rim at y=+.18), handle toward +X, front (logo) toward +Z in three.js.
Blender is Z-up; the glTF exporter turns -Y into +Z, so the front here faces -Y.

Only occlusion is baked into the colour texture. The room's lamp and daylight are live, so baking
directional light would shade the mug twice.
"""
import math, os, sys
import bpy, bmesh
sys.path.insert(0, os.path.dirname(__file__))
from common import lin, reset, join_and_unwrap, bake_occlusion, export_mat, export, maybe_preview

GLAZE, CLAY, SPECK, COFFEE, CREMA = lin('#f1d6be'), lin('#cdb49c'), lin('#9a8576'), lin('#6e5546'), lin('#a48a76')
scene = reset()

# ---------- body: a lathed profile (r, z), outer wall up, over the lip, inner wall down ----------
profile = [
    (0.000, -0.180), (0.120, -0.180), (0.150, -0.179), (0.163, -0.176), (0.169, -0.170), (0.171, -0.160),
    (0.180, -0.080), (0.190, 0.020), (0.198, 0.120), (0.201, 0.168), (0.200, 0.177),
    (0.196, 0.182), (0.190, 0.183), (0.184, 0.180), (0.181, 0.172),   # rolled lip
    (0.179, 0.120), (0.170, 0.000), (0.160, -0.110), (0.154, -0.145),
    (0.145, -0.156), (0.120, -0.160), (0.000, -0.160),
]
bm = bmesh.new()
STEPS = 36  # doubled by the subdivision pass
rings = []
for i in range(STEPS):
    a = 2 * math.pi * i / STEPS
    rings.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z)) if r > 0 else None for r, z in profile])
poles = [bm.verts.new((0, 0, profile[0][1])), bm.verts.new((0, 0, profile[-1][1]))]
n = len(profile)
for i in range(STEPS):
    A, B = rings[i], rings[(i + 1) % STEPS]
    for j in range(1, n - 2):
        bm.faces.new((A[j], B[j], B[j + 1], A[j + 1]))
    bm.faces.new((poles[0], B[1], A[1]))          # outer base cap
    bm.faces.new((poles[1], A[n - 2], B[n - 2]))  # inner floor cap
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
body_me = bpy.data.meshes.new('MugBody')
bm.to_mesh(body_me); bm.free()
body = bpy.data.objects.new('MugBody', body_me)
scene.collection.objects.link(body)
for p in body_me.polygons: p.use_smooth = True
m = body.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = 1

# ---------- handle: a C-shaped curve swept with a flattened oval ----------
cd = bpy.data.curves.new('HandlePath', 'CURVE'); cd.dimensions = '3D'
sp = cd.splines.new('BEZIER')
pts = [(0.165, 0, 0.115), (0.290, 0, 0.100), (0.318, 0, -0.005), (0.280, 0, -0.095), (0.160, 0, -0.105)]
sp.bezier_points.add(len(pts) - 1)
for bp, co in zip(sp.bezier_points, pts):
    bp.co = co; bp.handle_left_type = bp.handle_right_type = 'AUTO'
bpy.ops.curve.primitive_bezier_circle_add(radius=1)
oval = bpy.context.object; oval.scale = (0.019, 0.030, 1)
bpy.ops.object.transform_apply(scale=True)
cd.bevel_mode = 'OBJECT'; cd.bevel_object = oval; cd.use_fill_caps = True
cd.resolution_u = 14; oval.data.resolution_u = 4
handle = bpy.data.objects.new('Handle', cd); scene.collection.objects.link(handle)
handle.rotation_euler = (0, 0, 0)
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
h_me = bpy.data.meshes.new_from_object(handle.evaluated_get(dg))
handle_mesh = bpy.data.objects.new('HandleMesh', h_me); scene.collection.objects.link(handle_mesh)
for p in h_me.polygons: p.use_smooth = True
bpy.data.objects.remove(handle); bpy.data.objects.remove(oval)

# ---------- coffee: a disc just under the rim, sealed into the inner wall ----------
bpy.ops.mesh.primitive_circle_add(vertices=72, radius=0.1785, fill_type='TRIFAN', location=(0, 0, 0.128))
coffee = bpy.context.object; coffee.name = 'Coffee'

# ---------- source materials (only used for the bake) ----------
def src_glaze():
    mt = bpy.data.materials.new('SrcGlaze'); nt = mt.node_tree; N = nt.nodes; L = nt.links
    bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = .5
    geo = N.new('ShaderNodeTexCoord')
    noise = N.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 260; noise.inputs['Detail'].default_value = 1
    L.new(geo.outputs['Object'], noise.inputs['Vector'])
    ramp = N.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    ramp.color_ramp.elements[0].position = 0; ramp.color_ramp.elements[0].color = GLAZE
    e = ramp.color_ramp.elements[1]; e.position = .72; e.color = SPECK
    L.new(noise.outputs['Fac'], ramp.inputs['Fac'])
    # unglazed clay foot: everything below z=-.168
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Object'], sep.inputs['Vector'])
    foot = N.new('ShaderNodeMapRange'); foot.inputs['From Min'].default_value = -.172; foot.inputs['From Max'].default_value = -.166
    foot.inputs['To Min'].default_value = 1; foot.inputs['To Max'].default_value = 0
    L.new(sep.outputs['Z'], foot.inputs['Value'])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    L.new(foot.outputs['Result'], mix.inputs['Factor']); L.new(ramp.outputs['Color'], mix.inputs['A'])
    mix.inputs['B'].default_value = CLAY
    L.new(mix.outputs['Result'], bsdf.inputs['Base Color'])
    return mt

def src_coffee():
    mt = bpy.data.materials.new('SrcCoffee'); nt = mt.node_tree; N = nt.nodes; L = nt.links
    bsdf = N['Principled BSDF']
    geo = N.new('ShaderNodeTexCoord')
    grad = N.new('ShaderNodeTexGradient'); grad.gradient_type = 'SPHERICAL'
    mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (6.2, 6.2, 6.2)
    L.new(geo.outputs['Object'], mp.inputs['Vector']); L.new(mp.outputs['Vector'], grad.inputs['Vector'])
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = COFFEE; ramp.color_ramp.elements[1].color = CREMA
    ramp.color_ramp.elements[1].position = .55
    L.new(grad.outputs['Fac'], ramp.inputs['Fac']); L.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
    return mt

body.data.materials.append(src_glaze()); h_me.materials.append(body.data.materials[0])
coffee.data.materials.append(src_coffee())

mug = join_and_unwrap([body, handle_mesh, coffee], 'Mug')
tex = bake_occlusion(mug, ground_z=-.18)
mug.data.materials[0] = export_mat('Glaze', tex, .42)
mug.data.materials[1] = export_mat('Coffee', tex, .28)
export(mug, 'mug.glb')
maybe_preview(floor_z=-.18, cam=(.62, -1.05, .42), target=(.03, 0, 0))
