# Character assets: hybrid architecture

`characters.glb` holds five named meshes: `MomoBody`, `MomoPaw` (instanced for both paws), `Beanbag`, `CatBody` and `CatHead`. It is generated from code, not authored in Blender. Do not edit it by hand; rebuild it with:

```sh
npm run bake:characters   # scripts/bake-characters.mts
```

## Pipeline

1. **Sculpt.** Each character is a signed-distance field built from smooth unions of simple shapes:
   - `character/momo.ts`: MOMO's unified plush body (low, horizontal cloud-like mochi about 1.7× wider than tall, lower cheeks, integrated paw bulges, flat sitting base) and the movable paw tip modelled around its pivot.
   - `character/cat.ts`: the curled plush calico. Body (loaf, four short legs with toed paws, wrapped bushy tail) and head (cheeks, whisker pads, cupped ears) are separate SDFs and meshes; the head pivots at `CAT_NECK`.
   - `character/beanbag.ts`: the beanbag in room coordinates. Its seat is carved from MOMO's body (shared `MOMO_POSE`), and MOMO's contact occlusion is baked into its vertex colours. Fleece UVs are generated at load (`components/Beanbag.tsx`).
2. **Mesh** (`character/sdf.ts`). Surface nets turn each field into one closed, watertight surface. Vertices are projected onto the true surface, normals come from the field itself, and ambient occlusion is baked into the vertex colours.
3. **Optimise.** meshoptimizer simplifies each mesh to about 30% of its triangles while keeping the exact surface normals and occlusion. It then reorders vertices for GPU-cache efficiency.
4. **Encode** (`character/glb.ts`). Positions are stored as 12-bit integers, normals as 8-bit, colours as 8-bit. The file is compressed with `EXT_meshopt_compression`: 347 KB on disk, about 247 KB over the wire with gzip, about 61k triangles. At runtime a short shell-fur pile (`components/character/FurShells.tsx`) is drawn over MOMO, the cat and the beanie.

The runtime loads the GLB with three.js's `GLTFLoader` and `MeshoptDecoder` (`components/character/SculptedModel.tsx`, `Cat.tsx`). Load-time UVs (`components/character/surfaceUV.ts`) let tiling normal maps run on the baked meshes: plush pile on MOMO, directional fur on the cat, fleece on the beanbag.

## What stays procedural

- **Faces:** shader eyes and mouth on conforming patches (`components/character/PlushFace.tsx`), driven by the expression table.
- **Accessories and room:** beanie, headphones and the whole room.
- **Behaviour:** all interaction state.

The meshes keep the same pivots as the original model (`Eung` body pivot, `Head` pivot; +Y up, +Z faces the visitor). The existing motion adapter therefore drives them without changes.

## Fallback

If the GLB fails to load, `BakedBoundary` renders the Phase 1.3 procedural parts instead, including the deformed-sphere beanbag.

## Future animation (not implemented)

New behaviours can be added without rebaking:
- The cat stretching or looking up can be done with transforms on its group, or by splitting the head into its own node. The bake script already takes per-part specs, so that only means adding one more spec.
- EUNG's emotions use the existing face shader.

## Blender

Blender was not installed or used. A Blender-sculpted asset could still go beyond this one, especially for real knit geometry and fur. It would have to keep the same node names and frames, and pass the same tests in `tests/characters.test.ts`.

## Blender props

Room props are being remodelled in Blender, one GLB per prop. The shared modelling, baking and export code is in `scripts/blender/common.py`. Each script builds the prop, bakes ambient occlusion into its colour texture with Cycles, and exports a meshopt-compressed GLB. Only occlusion is baked, because the lamp and daylight are live. Run it headless:

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/blender/mug.py -- --preview out.png
```

| Prop | Script | File |
| --- | --- | --- |
| Mug | `scripts/blender/mug.py` | `mug.glb` (~180 KB) |
| Floor lamp | `scripts/blender/lamp.py` | `lamp.glb` (~135 KB). The diffuser disc and the light stay live in `Room.tsx`, and the `ShadeInner` material glows when the lamp is on. |
| Laptop | `scripts/blender/laptop.py` | `laptop.glb` (~190 KB). Two nodes: `LaptopBase` and `LaptopLid`. The lid is built around its hinge pivot, so `Room.tsx` still animates it. `Keys` and `Screen` glow when the laptop is open. |
| Book stack | `scripts/blender/books.py` | `books.glb` (~165 KB). Three hardcovers under the mug, deliberately unsquared, one turned pages-out with a bookmark left in. Not a shelf: the shelf was removed with the 2026-11-15 room redesign. The top cover ends at y=.50, where the mug's base sits. |

`components/Props.tsx` loads them, and the old procedural prop stays as the loading and error fallback.
