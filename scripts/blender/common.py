"""Shared pipeline for the room props in scripts/blender/*.py.

A prop script models its parts with procedural source materials, then calls:
  obj = join_and_unwrap(parts, 'Name')
  tex = bake_occlusion(obj, ground_z=...)       # albedo x soft AO, one sRGB atlas
  obj.data.materials[i] = export_mat('Name', tex, roughness)
  export(obj, 'name.glb'); maybe_preview(...)

Blender is Z-up; the glTF exporter maps Blender (x, y, z) to three.js (x, z, -y). Props are
built to keep the frame of the procedural prop they replace in components/Room.tsx.
Only occlusion is baked: the room's lights are live, and baked direct light would double them.
"""
import math, os, sys
import bpy
import numpy as np
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
PREVIEW = ARGV[ARGV.index('--preview') + 1] if '--preview' in ARGV else None


def lin(hex_):
    """sRGB hex to a linear RGBA tuple for node sockets."""
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(((v + .055) / 1.055) ** 2.4 if v > .04045 else v / 12.92 for v in c) + (1,)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene


def principled(name, color, roughness=.6, metallic=0.):
    mt = bpy.data.materials.new(name)
    b = mt.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = color
    b.inputs['Roughness'].default_value = roughness
    b.inputs['Metallic'].default_value = metallic
    return mt


def smooth(obj, subsurf=0):
    for p in obj.data.polygons: p.use_smooth = True
    if subsurf:
        m = obj.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = subsurf


def curve_to_mesh(curve_obj, name):
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(curve_obj.evaluated_get(dg))
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob.matrix_world = curve_obj.matrix_world
    for p in me.polygons: p.use_smooth = True
    return ob


def join_and_unwrap(parts, name, angle=55, margin=.006):
    """Apply modifiers and transforms, join, weld and give the result one packed UV atlas."""
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        bpy.context.view_layer.objects.active = o; o.select_set(True)
        for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
        o.select_set(False)
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.ops.object.join()
    obj = bpy.context.object; obj.name = obj.data.name = name
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.remove_doubles(threshold=1e-5)
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=margin, area_weight=1)
    bpy.ops.uv.pack_islands(margin=margin * .7, rotate=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    return obj


def _cycles(scene, samples):
    scene.render.engine = 'CYCLES'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'; prefs.get_devices()
        for d in prefs.devices: d.use = True
        scene.cycles.device = 'GPU'
    except Exception:
        pass
    scene.cycles.samples = samples


def bake_occlusion(obj, ground_z, size=1024, distance=.25, floor=.42, gamma=1.15, samples=256, extra=()):
    """Bake albedo and AO (with a temporary ground plane, plus `extra` occluders) into one texture.

    floor keeps the darkest occlusion from going black: a crease should read as shade, not a hole.
    """
    scene = bpy.context.scene
    _cycles(scene, samples)
    if not scene.world:
        scene.world = bpy.data.worlds.new('W')
    scene.world.color = (1, 1, 1)
    scene.world.light_settings.distance = distance
    bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, ground_z))
    ground = bpy.context.object

    def bake(kind, **kw):
        img = bpy.data.images.new(f'{obj.name}_{kind}', size, size, float_buffer=True)
        for mt in obj.data.materials:
            nd = mt.node_tree.nodes.new('ShaderNodeTexImage'); nd.image = img
            mt.node_tree.nodes.active = nd
        bpy.ops.object.select_all(action='DESELECT'); obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.bake(type=kind, margin=8, **kw)
        return np.array(img.pixels[:]).reshape(size, size, 4)

    ao = bake('AO')[..., 0]
    col = bake('DIFFUSE', pass_filter={'COLOR'})
    bpy.data.objects.remove(ground)
    for o in extra: bpy.data.objects.remove(o)

    final = col.copy()
    final[..., :3] *= (floor + (1 - floor) * np.clip(ao, 0, 1) ** gamma)[..., None]
    final[..., 3] = 1
    rgb = np.clip(final[..., :3], 0, 1)
    final[..., :3] = np.where(rgb > .0031308, 1.055 * rgb ** (1 / 2.4) - .055, rgb * 12.92)
    baked = bpy.data.images.new(f'{obj.name}Baked', size, size)  # byte image: stored as written
    baked.pixels[:] = final.ravel()
    path = os.path.join(bpy.app.tempdir, f'{obj.name.lower()}_baked.png')
    baked.filepath_raw = path; baked.file_format = 'PNG'; baked.save()
    tex = bpy.data.images.load(path); tex.name = f'{obj.name.lower()}_baked'
    return tex


def export_mat(name, tex, roughness, metallic=0.):
    mt = bpy.data.materials.new(name); N = mt.node_tree.nodes; L = mt.node_tree.links
    b = N['Principled BSDF']
    b.inputs['Roughness'].default_value = roughness; b.inputs['Metallic'].default_value = metallic
    t = N.new('ShaderNodeTexImage'); t.image = tex
    L.new(t.outputs['Color'], b.inputs['Base Color'])
    return mt


def export(obj, filename):
    """Write one object, or a list of objects (each its own named node), as a GLB."""
    objs = obj if isinstance(obj, (list, tuple)) else [obj]
    out = os.path.join(ROOT, 'public', 'models', filename)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_yup=True,
                              export_image_format='JPEG', export_jpeg_quality=88, export_apply=True,
                              export_texcoords=True, export_normals=True, export_materials='EXPORT',
                              export_meshopt_compression_enable=True)  # runtime decodes meshopt
    print('wrote', out, os.path.getsize(out), 'bytes,', sum(len(o.data.polygons) for o in objs), 'faces')
    return out


def maybe_preview(floor_z, cam, target, lens=70, key=(-1.2, -1.4, 1.6), key_energy=120, size=900):
    """Cycles turntable-style still of the exported look, if --preview <png> was passed."""
    if not PREVIEW:
        return
    scene = bpy.context.scene
    _cycles(scene, 96)
    bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, floor_z))
    bpy.context.object.data.materials.append(principled('Floor', lin('#c9bfb8'), .8))
    w = scene.world
    w.use_nodes = True
    bg = w.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = lin('#d9cfc8'); bg.inputs['Strength'].default_value = .6
    bpy.ops.object.light_add(type='AREA', location=key)
    k = bpy.context.object; k.data.energy = key_energy; k.data.size = 1.2; k.data.color = (1, .9, .78)
    k.rotation_euler = (Vector(target) - Vector(key)).to_track_quat('-Z', 'Y').to_euler()
    bpy.ops.object.camera_add(location=cam); c = bpy.context.object; scene.camera = c; c.data.lens = lens
    c.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.resolution_x = scene.render.resolution_y = size
    scene.view_settings.view_transform = 'AgX'
    scene.render.filepath = PREVIEW; scene.render.image_settings.file_format = 'PNG'
    bpy.ops.render.render(write_still=True)
    print('preview', PREVIEW)


# ---------- building in the three.js frame ----------
# Prop scripts write coordinates as three.js sees them (Y up, +Z toward the room) and place
# parts with THREE_TO_BLENDER @ matrix, so numbers can be read straight across from Room.tsx.
from mathutils import Matrix
THREE_TO_BLENDER = Matrix.Rotation(math.radians(90), 4, 'X')  # (x, y, z)three -> (x, -z, y)blender


def along(a, b):
    """Matrix that puts a part built on +Y from 0 to |b-a| between three.js points a and b."""
    a, b = Vector(a), Vector(b)
    rot = Vector((0, 1, 0)).rotation_difference((b - a).normalized()).to_matrix().to_4x4()
    return Matrix.Translation(a) @ rot, (b - a).length


def _rings_to_object(name, rings, palette, matrix, bands, default, flat_caps=False):
    """Skin consecutive vertex rings (a ring of one vertex is a pole) into a smooth object."""
    import bmesh
    order = list(palette)
    bm = bmesh.new()
    vr = [[bm.verts.new(p) for p in ring] for ring in rings]
    for i in range(len(vr) - 1):
        A, B = vr[i], vr[i + 1]
        n = max(len(A), len(B))
        for k in range(n):
            quad = list(dict.fromkeys((A[k % len(A)], B[k % len(B)], B[(k + 1) % len(B)], A[(k + 1) % len(A)])))
            if len(quad) >= 3:
                f = bm.faces.new(quad); f.material_index = order.index((bands or {}).get(i, default))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in order: me.materials.append(palette[m])
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob.matrix_world = THREE_TO_BLENDER @ matrix
    for p in me.polygons:  # flat caps keep thin panels from shading as an X across their face
        p.use_smooth = not (flat_caps and len(p.vertices) == 3)
    return ob


def lathe(name, profile, steps, palette, matrix=Matrix(), bands=None, default=None):
    """Revolve (r, y) points around local +Y; r == 0 closes that end with a pole.

    bands[i] names the palette material of the band between profile points i and i+1.
    """
    rings = [[(0, y, 0)] if r == 0 else
             [(r * math.cos(2 * math.pi * k / steps), y, r * math.sin(2 * math.pi * k / steps)) for k in range(steps)]
             for r, y in profile]
    return _rings_to_object(name, rings, palette, matrix, bands, default or next(iter(palette)))


def slab(name, w, d, radius, profile, palette, matrix=Matrix(), bands=None, default=None, corner=8):
    """Sweep (inset, y) points around a w x d rounded rectangle in the XZ plane; inset None is a pole.

    Gives slabs with soft, bevelled edges (laptop deck, lid, shelf boards) without a bevel modifier.
    """
    def ring(inset):
        if inset is None:
            return [(0, 0, 0)]
        hx, hz, r = w / 2 - inset, d / 2 - inset, max(radius - inset, 1e-4)
        pts = []
        for cx, cz, a0 in ((hx - r, hz - r, 0), (-hx + r, hz - r, 90), (-hx + r, -hz + r, 180), (hx - r, -hz + r, 270)):
            for s in range(corner + 1):
                a = math.radians(a0 + 90 * s / corner)
                pts.append((cx + r * math.cos(a), 0, cz + r * math.sin(a)))
        return pts
    rings = [[(x, y, z) for x, _, z in ring(inset)] for inset, y in profile]
    return _rings_to_object(name, rings, palette, matrix, bands, default or next(iter(palette)), flat_caps=True)
