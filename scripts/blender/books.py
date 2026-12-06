"""The floor stack of three hardcovers under Eungi's mug, exported as public/models/books.glb.

Run headless (from the repo root):
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/blender/books.py -- [--preview out.png]

One node, Books, in the frame of the book-stack group in components/Room.tsx. The stack stands
where the procedural books did (centre x=-1.85, z=.75, bottom on y=-.08), but the top cover now
ends at y=.50, where the mug's base sits. The old stack topped out at .46 and the mug floated.
Spines face the room on the bottom and top books; the middle one is turned round, pages out, with
a bookmark left in. They aren't squared up: nobody here arranges anything (see the room notes
in README.md).
"""
import math, os, sys
import bpy
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(__file__))
from common import (lin, reset, principled, lathe, slab, along, curve_to_mesh, join_and_unwrap, bake_occlusion,
                    export_mat, export, maybe_preview, THREE_TO_BLENDER)

scene = reset()


def cloth(name, hex_):
    """Book cloth: the colour with a faint woven mottle."""
    mt = principled(name, lin(hex_), .85); N = mt.node_tree.nodes; L = mt.node_tree.links
    tc = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 140
    L.new(tc.outputs['Object'], nz.inputs['Vector'])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs['Factor'].default_value = .1
    mix.inputs['A'].default_value = lin(hex_); L.new(nz.outputs['Color'], mix.inputs['B'])
    L.new(mix.outputs['Result'], N['Principled BSDF'].inputs['Base Color'])
    return mt


def pages():
    """Page edges: fine horizontal lines of slightly different paper."""
    mt = principled('SrcPages', lin('#e4ddd0'), .9); N = mt.node_tree.nodes; L = mt.node_tree.links
    tc = N.new('ShaderNodeTexCoord'); wave = N.new('ShaderNodeTexWave')
    wave.bands_direction = 'Z'; wave.inputs['Scale'].default_value = 420; wave.inputs['Distortion'].default_value = 2
    L.new(tc.outputs['Object'], wave.inputs['Vector'])
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = lin('#d2c9b8'); ramp.color_ramp.elements[1].color = lin('#ece6da')
    L.new(wave.outputs['Fac'], ramp.inputs['Fac']); L.new(ramp.outputs['Color'], N['Principled BSDF'].inputs['Base Color'])
    return mt


# name: (source material, export roughness)
P = {
    'CoverA': (cloth('SrcCoverA', '#8f8992'), .86), 'CoverB': (cloth('SrcCoverB', '#7b747a'), .86),
    'CoverC': (cloth('SrcCoverC', '#bdb09f'), .86), 'Pages': (pages(), .92),
    'Label': (principled('SrcLabel', lin('#d6cdc0'), .8), .8), 'Ribbon': (principled('SrcRibbon', lin('#a3888b'), .6), .55),
}
PAL = {k: v[0] for k, v in P.items()}
BOARD = .018


def book(W, D, T, cover, M, ribbon=False):
    """A hardcover in its own frame: spine along +Z, fore-edge at -Z, centred on the origin."""
    out = []
    r = T / 2
    BULGE = .035                       # how far the rounded spine stands proud of the boards
    zc = D / 2 - BULGE                 # spine axis: the boards end here and the round spine takes over
    S = M @ Matrix.Translation((0, 0, zc)) @ Matrix.Diagonal((1, 1, BULGE / r, 1)) @ Matrix.Translation((0, 0, -zc))
    def board(y0, y1):
        prof = [(None, y0), (.006, y0), (0, y0 + .006), (0, y1 - .006), (.006, y1), (None, y1)]
        out.append(slab('Board', W, D - BULGE, .012, prof, PAL, M @ Matrix.Translation((0, 0, -BULGE / 2)), default=cover, corner=4))
    board(-r, -r + BOARD); board(r - BOARD, r)
    z0 = -D / 2 + .012                 # page block sits a little inside the boards
    out.append(slab('Pages', W - .03, zc - z0, .004, [(None, -r + BOARD), (0, -r + BOARD), (0, r - BOARD), (None, r - BOARD)],
                    PAL, M @ Matrix.Translation((0, 0, (zc + z0) / 2)), default='Pages', corner=2))
    m, L = along((-W / 2 + .006, 0, zc), (W / 2 - .006, 0, zc))
    out.append(lathe('Spine', [(0, 0), (r - .004, 0), (r, .004), (r, L - .004), (r - .004, L), (0, L)], 28, PAL, S @ m, default=cover))
    for x in (-W / 2 + .1, W / 2 - .1 - .018):            # two raised ribs
        m, L = along((x, 0, zc), (x + .018, 0, zc))
        out.append(lathe('Rib', [(0, 0), (r + .003, 0), (r + .003, L), (0, L)], 28, PAL, S @ m, default=cover))
    m, L = along((-.08, 0, zc), (.08, 0, zc))              # a pale title label nobody can read from here
    out.append(lathe('Label', [(0, 0), (r + .0015, 0), (r + .0015, L), (0, L)], 28, PAL, S @ m, default='Label'))
    if ribbon:                          # bookmark left in, hanging out of the fore-edge
        cd = bpy.data.curves.new('Ribbon', 'CURVE'); cd.dimensions = '3D'
        sp = cd.splines.new('BEZIER')
        pts = [(.16, r - BOARD - .006, z0 + .09), (.16, r - BOARD - .006, z0 + .005), (.168, r - BOARD - .05, z0 - .012),
               (.176, -r + .01, z0 - .016)]
        sp.bezier_points.add(len(pts) - 1)
        for bp, p in zip(sp.bezier_points, pts):
            bp.co = THREE_TO_BLENDER @ M @ Vector(p); bp.handle_left_type = bp.handle_right_type = 'AUTO'
        bpy.ops.curve.primitive_bezier_circle_add(radius=1)
        prof = bpy.context.object; prof.scale = (.009, .0012, 1)
        bpy.ops.object.transform_apply(scale=True)
        cd.bevel_mode = 'OBJECT'; cd.bevel_object = prof; cd.resolution_u = 10; cd.use_fill_caps = True
        ob = bpy.data.objects.new('RibbonPath', cd); scene.collection.objects.link(ob)
        rib = curve_to_mesh(ob, 'Ribbon'); bpy.data.objects.remove(ob); bpy.data.objects.remove(prof)
        for mt in PAL.values(): rib.data.materials.append(mt)
        for p in rib.data.polygons: p.material_index = list(PAL).index('Ribbon')
        out.append(rib)
    return out


def at(x, y, z, turn, flip=False):
    return Matrix.Translation((x, y, z)) @ Matrix.Rotation(turn, 4, 'Y') @ (Matrix.Rotation(math.pi, 4, 'Y') if flip else Matrix())


parts = []
parts += book(.95, .68, .2, 'CoverA', at(-1.85, .02, .75, 0))                       # bottom: spine out
parts += book(.88, .62, .19, 'CoverB', at(-1.82, .215, .73, .1, flip=True), True)  # middle: pages out
parts += book(.9, .64, .19, 'CoverC', at(-1.87, .405, .78, -.06))                  # top: spine out, under the mug

books = join_and_unwrap(parts, 'Books', angle=50, margin=.004)
tex = bake_occlusion(books, ground_z=-.08, distance=.1, floor=.5)
for i, name in enumerate(P):
    books.data.materials[i] = export_mat(name, tex, P[name][1])
bpy.ops.object.select_all(action='DESELECT'); books.select_set(True); bpy.context.view_layer.objects.active = books
bpy.ops.object.material_slot_remove_unused()
export(books, 'books.glb')
# three (x, y, z) is Blender (x, -z, y): look at the stack from the room side
maybe_preview(floor_z=-.08, cam=(-0.45, -2.6, 1.05), target=(-1.85, -.75, .2), lens=50, key=(-.4, -2.2, 2.4), key_energy=180)
