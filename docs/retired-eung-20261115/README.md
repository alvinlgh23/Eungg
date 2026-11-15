# Retired: the Phase 1.2 robot (EUNG) — 2026-11-15

`components/Eung.tsx` was imported by nothing. It was the last consumer of the files here, and of
`SculptedHead` / `SculptedBody` / `FACE_LAYOUT` / `shellMaterial` / `screenMaterial` /
`plushMaterial` in `components/character/SculptedModel.tsx`, which were removed with it. The
`EungHead`, `EungVisor` and `EungBody` baked names those used have never been produced by
`scripts/bake-characters.mts`, so that path could only ever render its procedural fallback.

| file here | restore to |
| --- | --- |
| `Eung.tsx.txt` | `components/Eung.tsx` |
| `ExpressiveFace.tsx.txt` | `components/character/ExpressiveFace.tsx` |
| `CharacterModel.tsx.txt` | `components/character/CharacterModel.tsx` |
| `eung.ts.txt` | `character/eung.ts` |
| `Beanie.tsx.txt` | `components/Beanie.tsx` |
| `Headphones.tsx.txt` | `components/Headphones.tsx` |

The `.txt` suffix keeps `tsconfig`'s `**/*.ts` / `**/*.tsx` include from type-checking these. This
folder is the only copy: the project has no Git metadata.

`Beanie.tsx` and `Headphones.tsx` are the authored knit beanie and headphone geometry, with their
V-stitch and ribbed-cuff normal maps. They are kept here rather than thrown away in case the
half-submerged mascot is ever given something to wear.

`animation.ts.txt` → `character/animation.ts` was retired with this layer too: nothing imported it.
Its `eyeOpening` was superseded by `blinkClosure` in `character/motion.ts`, and its `assetContract`
described `/models/eung.glb`, an asset that was never produced.

`Face.tsx.txt` → `components/Face.tsx` was also unreferenced: the Phase 1.1 robot face, superseded
by `components/character/PlushFace.tsx`.

## The legacy controller and the Phase 0 dialogue table

`state.ts.before-trim.txt` is `character/state.ts` as it stood before `Event`, `transition`,
`CharacterState`, `CharacterEvent`, `initialState`, `controller`, `moodFor` and `speechSide` were
removed. The live path has used `personalityReducer` since Phase 1.0 and needs only `Phase`, `Mood`
and `sequence`, which stay.

`state.test.ts.txt` is the test file that was the sole user of those exports. Three of its nine
tests covered live code and were moved rather than deleted: the expression-table test went to
`tests/personality.test.ts`, and the two `speechLayout` tests went to `tests/motion.test.ts`.

`dialogue.ts.before-trim.txt` is `character/dialogue.ts` before its `dialogue` table was removed.
That table was the Phase 0 six-line-per-language script, superseded by the 42 authored entries in
`character/library.ts`, and `state.test.ts` was the only thing importing it — deleting that test
would have left it orphaned. `languages` and `Language` are live and stay.
