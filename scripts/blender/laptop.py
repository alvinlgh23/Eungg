"""Eungi's laptop: base and lid modelled, occlusion baked and exported as public/models/laptop.glb.

Run headless (from the repo root):
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/blender/laptop.py -- [--preview out.png]

Two nodes, because the lid animates:
- LaptopBase: the laptop group's frame in components/Room.tsx (deck centred on the origin,
  1.45 x .07 x .85). The hinge runs along +Z, toward the room. Eungi sits on the -Z side, so the
  keyboard is near the hinge and the trackpad is near Eungi.
- LaptopLid: the lid group's frame (pivot on the hinge, panel from y=0 to .92, outer face +Z with
  the stickers). Room rotates it about X: -.2 open, -1.42 shut.
Materials Keys and Screen are the ones React lights when the laptop is open.
"""
import math, os, sys
import bpy, bmesh
from mathutils import Matrix
sys.path.insert(0, os.path.dirname(__file__))
from common import (lin, reset, principled, lathe, slab, along, join_and_unwrap, bake_occlusion, export_mat,
                    export, maybe_preview, PREVIEW)

scene = reset()
P = {  # name: (source colour, export roughness, export metalness)
    'Metal': ('#6d686f', .46, .3), 'Bezel': ('#2f2c33', .55, 0), 'Screen': ('#2d333d', .2, 0),
    'Keys': ('#4a464d', .7, 0), 'Trackpad': ('#77727a', .3, .2), 'Sticker': ('#d8d3d6', .6, 0),
    'Rubber': ('#353337', .9, 0),
}
PAL = {k: principled('Src' + k, lin(c), r, m) for k, (c, r, m) in P.items()}
LID_AWAY = Matrix.Translation((12, 0, 0))  # bake the lid far from the deck, then split it off
parts = []

# ---------- base ----------
parts.append(slab('Deck', 1.45, .85, .08, [
    (None, -.035), (.03, -.035), (.01, -.032), (.002, -.026), (0, -.018),
    (0, .02), (.003, .03), (.01, .0345), (.02, .035), (None, .035)], PAL, corner=10))

KEY = [(None, .035), (0, .035), (0, .04), (.004, .043), (None, .043)]
def key(x, z, w=.066, d=.066):
    parts.append(slab('Key', w, d, .012, KEY, PAL, Matrix.Translation((x, 0, z)), default='Keys', corner=2))
PITCH = .078
for row, z in enumerate((.27, .192, .114, .036)):
    for c in range(13):
        key((c - 6) * PITCH, z, d=.05 if row == 0 else .066)  # short function row
for x, w in ((-.468, .066), (-.39, .066), (-.312, .066), (-.234, .066), (0, .366), (.234, .066), (.312, .066),
             (.39, .066), (.468, .066)):
    key(x, -.042, w=w)
parts.append(slab('Trackpad', .46, .26, .03, [(None, .035), (0, .035), (0, .0356), (None, .0356)], PAL,
                  Matrix.Translation((0, 0, -.24)), default='Trackpad', corner=6))
m, L = along((-.5, .042, .365), (.5, .042, .365))
parts.append(lathe('Hinge', [(0, 0), (.022, 0), (.028, .006), (.028, L - .006), (.022, L), (0, L)], 20, PAL, m))
for x in (-.6, .6):
    for z in (-.33, .3):
        parts.append(lathe('Foot', [(0, -.043), (.028, -.043), (.032, -.04), (.032, -.035), (0, -.035)], 16, PAL,
                           Matrix.Translation((x, 0, z)), default='Rubber'))

# ---------- lid (built in the lid's frame, then moved away for the bake) ----------
FACE = LID_AWAY @ Matrix.Translation((0, .46, 0)) @ Matrix.Rotation(math.radians(90), 4, 'X')  # slab height -> +Z
lid_parts = [slab('Panel', 1.45, .92, .12, [
    (None, -.01), (.012, -.01), (.004, -.007), (0, 0), (0, .045), (.004, .052), (.012, .055), (None, .055)], PAL,
    FACE, bands={0: 'Bezel'}, corner=10)]
lid_parts.append(slab('Screen', 1.3, .74, .03, [(None, -.0112), (0, -.0112), (0, -.0102), (None, -.0102)], PAL,
                      LID_AWAY @ Matrix.Translation((0, .5, 0)) @ Matrix.Rotation(math.radians(90), 4, 'X'),
                      default='Screen', corner=6))
m, _ = along((0, .885, -.0098), (0, .885, -.0125))
lid_parts.append(lathe('Camera', [(0, 0), (.009, 0), (.009, .0027), (0, .0027)], 12, PAL, LID_AWAY @ m, default='Rubber'))
# the sleepy cloud sticker: four flattened blobs, as in the procedural lid
SPHERE = [(0, -1)] + [(math.sin(math.pi * i / 10), -math.cos(math.pi * i / 10)) for i in range(1, 10)] + [(0, 1)]
for x, y, r in ((-.09, 0, .075), (0, .035, .09), (.09, 0, .075), (0, -.02, .1)):
    lid_parts.append(lathe('Cloud', SPHERE, 20, PAL,
                           LID_AWAY @ Matrix.Translation((-.18 + x, .6 + y, .055)) @ Matrix.Diagonal((r * 1.25, r, .006, 1)),
                           default='Sticker'))
m, _ = along((.35, .3, .053), (.35, .3, .06))
lid_parts.append(lathe('Badge', [(0, 0), (.16, 0), (.16, .004), (.156, .007), (0, .007)], 40, PAL, LID_AWAY @ m,
                       default='Sticker'))

laptop = join_and_unwrap(parts + lid_parts, 'Laptop', angle=50, margin=.004)
tex = bake_occlusion(laptop, ground_z=-.043, distance=.12, floor=.5)
for i, name in enumerate(P):
    laptop.data.materials[i] = export_mat(name, tex, P[name][1], P[name][2])

# split the lid off (everything bakes in one atlas) and bring it back to its hinge frame
bm = bmesh.new(); bm.from_mesh(laptop.data)
lid_faces = [f for f in bm.faces if f.calc_center_median().x > 6]
lid_me = bpy.data.meshes.new('LaptopLid')
out = bmesh.new(); uv_in = bm.loops.layers.uv.active; uv_out = out.loops.layers.uv.new(laptop.data.uv_layers.active.name)
vmap = {}
for f in lid_faces:
    vs = [vmap.setdefault(v, out.verts.new(v.co)) for v in f.verts]
    nf = out.faces.new(vs); nf.material_index = f.material_index; nf.smooth = f.smooth
    for lo, li in zip(nf.loops, f.loops): lo[uv_out].uv = li[uv_in].uv
bmesh.ops.delete(bm, geom=lid_faces, context='FACES')
bm.to_mesh(laptop.data); bm.free()
out.transform(Matrix.Translation((-12, 0, 0))); out.to_mesh(lid_me); out.free()
for mt in laptop.data.materials: lid_me.materials.append(mt)
lid = bpy.data.objects.new('LaptopLid', lid_me); scene.collection.objects.link(lid)
laptop.name = laptop.data.name = 'LaptopBase'
for ob in (laptop, lid):
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
    bpy.ops.object.material_slot_remove_unused()
export([laptop, lid], 'laptop.glb')

if PREVIEW:  # open, as the room shows it: lid on its hinge at three (0,.08,.35), tilted -.2
    lid.location = (0, -.35, .08); lid.rotation_euler = (-.2, 0, 0)
maybe_preview(floor_z=-.043, cam=(1.35, -2.2, 1.05), target=(0, 0, .35), lens=50, key=(1.8, -1.5, 2.6), key_energy=260)
