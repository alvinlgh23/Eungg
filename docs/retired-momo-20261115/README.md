# Retired: MOMO and the beanbag — 2026-11-15

The source of the retired mascot, kept verbatim so the retirement is reversible. This folder is
the only copy: the checkpoint this repository's README refers to
(`../eungg-checkpoint-phase1.3-final-20261114-0905`) does not exist on disk, and the project has no
Git metadata.

| file here | restore to |
| --- | --- |
| `momo.ts.txt` | `character/momo.ts` |
| `beanbag.ts.txt` | `character/beanbag.ts` |
| `Momo.tsx.txt` | `components/Momo.tsx` |
| `Beanbag.tsx.txt` | `components/Beanbag.tsx` |

Each carries a `.txt` suffix on purpose: `tsconfig.json` includes `**/*.ts` and `**/*.tsx`, so a
copy keeping its real extension would be type-checked and would fail on imports that no longer
exist.

Restoring also needs the pieces that were removed elsewhere, all of them listed in the main README
under "MOMO is retired from the baked asset": the three bake specs in `scripts/bake-characters.mts`,
the `MomoBody` / `MomoLimb` / `Beanbag` names in `components/character/SculptedModel.tsx`, the
`momo` / `eung` / `bag` / `pair` subjects in `components/study/Studio.tsx`, and the four tests.

`components/Beanie.tsx` and `components/Headphones.tsx` were NOT removed: `components/Eung.tsx`
still imports them. That file is itself unreferenced dead code from Phase 1.2 and is a separate
retirement.
