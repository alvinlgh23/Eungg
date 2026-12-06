"""Eungi's floor lamp: modelled, ambient-occlusion baked and exported as public/models/lamp.glb.

Run headless (from the repo root):
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/blender/lamp.py -- [--preview out.png]

Parts are written in the three.js frame of the lamp group in components/Room.tsx (Y up, base
centred at the origin, bottom at y=-.07) and turned into Blender's Z-up frame by THREE_TO_BLENDER.
The shade keeps the procedural shade's transform (position [-.5,2.75,0], rotation [-.5,0,-.48]),
so the glowing diffuser disc and the point light, which stay live in React, still sit in its mouth.
Materials ShadeInner is the reflector React warms up when the lamp is on.
"""
import math, os, sys
import bpy, bmesh
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(__file__))
import common
from common import along, THREE_TO_BLENDER, lin, reset, principled, join_and_unwrap, bake_occlusion, export_mat, export, maybe_preview

scene = reset()
SHADE = Matrix.Translation((-.5, 2.75, 0)) @ Matrix.Rotation(-.5, 4, 'X') @ Matrix.Rotation(-.48, 4, 'Z')

# source colours (the bake reads them; export materials only keep roughness and metalness)
MATS = {
    'Metal': principled('SrcMetal', lin('#776c70'), .5),
    'Shade': principled('SrcShade', lin('#8e868b'), .7),
    'ShadeInner': principled('SrcInner', lin('#eadfcd'), .8),
    'Brass': principled('SrcBrass', lin('#b39a76'), .35),
}


def lathe(name, profile, steps, matrix=Matrix(), mats=None):
    return common.lathe(name, profile, steps, MATS, matrix, mats, 'Metal')


parts = []

# weighted base: a low dome with a raised collar for the pole
parts.append(lathe('Base', [
    (0, -.07), (.37, -.07), (.392, -.066), (.402, -.052), (.4, -.03), (.388, -.004), (.36, .03),
    (.3, .056), (.2, .068), (.095, .072), (.085, .076), (.082, .11), (.074, .118), (0, .12)], 64))

# pole, tapering slightly, with a height-adjust collar and a little brass thumbscrew facing the room
parts.append(lathe('Pole', [(0, .1), (.055, .1), (.051, 1.25), (.045, 2.46), (0, 2.46)], 24))
parts.append(lathe('Collar', [(0, 1.18), (.066, 1.18), (.07, 1.19), (.07, 1.25), (.066, 1.26), (0, 1.26)], 32))
m, L = along((0, 1.22, .05), (0, 1.22, .125))
parts.append(lathe('Screw', [(0, 0), (.014, 0), (.014, L - .02), (.03, L - .02), (.032, L - .008), (.028, L), (0, L)], 16,
                   m, {i: 'Brass' for i in range(6)}))

# hinge on top of the pole: a drum across Z with brass caps
HINGE = (0, 2.49, 0)
m, _ = along((0, 2.49, -.055), (0, 2.49, .055))
parts.append(lathe('Hinge', [(0, 0), (.058, 0), (.062, .006), (.062, .104), (.058, .11), (0, .11)], 32, m,
                   {0: 'Brass', 4: 'Brass'}))

# arm: from the hinge to the neck of the shade
shade_axis = (SHADE.to_3x3() @ Vector((0, 1, 0))).normalized()
neck = SHADE @ Vector((0, .35, 0))
m, L = along(HINGE, neck + shade_axis * .03)
parts.append(lathe('Arm', [(0, 0), (.04, 0), (.04, L), (0, L)], 20, m))
parts.append(lathe('Knuckle', [(0, -.055), (.03, -.05), (.052, -.025), (.056, 0), (.052, .025), (.03, .05), (0, .055)], 24,
                   Matrix.Translation(neck + shade_axis * .03)))

# shade: closed top with a neck, cone down to a rolled rim, lighter reflector inside
shade_profile = [
    (0, .38), (.04, .38), (.046, .37), (.048, .33), (.07, .3), (.2, .286), (.262, .272), (.276, .255),
    (.44, -.255), (.452, -.268), (.452, -.282), (.44, -.287), (.428, -.275),
    (.262, .245), (.24, .262), (.06, .27), (0, .272)]
parts.append(lathe('Shade', shade_profile, 64, SHADE, {**{i: 'Shade' for i in range(12)}, **{i: 'ShadeInner' for i in range(12, 16)}}))

lamp = join_and_unwrap(parts, 'Lamp', angle=50, margin=.004)
tex = bake_occlusion(lamp, ground_z=-.07, distance=.18, floor=.55, size=1024)
finish = {'Metal': (.45, .25), 'Shade': (.72, 0), 'ShadeInner': (.85, 0), 'Brass': (.32, .7)}
for i, name in enumerate(MATS):
    lamp.data.materials[i] = export_mat(name, tex, *finish[name])
export(lamp, 'lamp.glb')
maybe_preview(floor_z=-.07, cam=(1.5, -4.6, 1.9), target=(-.15, 0, 1.45), lens=50, key=(2.2, -2.5, 3.6), key_energy=500)
