# Retired with the room redesign — 2026-11-15

`Vines.tsx.txt` → `components/Vines.tsx`. Trailing ivy down the window wall. Removed with the
shelf, its arranged books and the shelf plant: all of them say somebody waters, arranges and
dusts this room, which is the opposite of what the mascot is. Nothing imports it any more.

The `.txt` suffix keeps `tsconfig`'s `**/*.tsx` include from type-checking it. This folder is the
only copy; the project has no Git metadata.

The shelf and its books were inline in `components/Room.tsx` rather than their own file, so they
are recoverable from the diff description in the main README, not from here.
