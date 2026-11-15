# Phase 1.2 character study

## Inspected architecture
Next App Router; client LivingRoom owns personalityReducer and timer cleanup. Eung owns frame-loop posture/head tracking; Face owns lids/gaze/mouth interpolation. Scene supplies camera, lights, fallback and profiling. Room owns prop placement and object handlers. Beanie/Headphones are separate reusable accessories. SpatialSpeech projects the head anchor to a sibling DOM overlay. All 48 lines and five locales stay intact. Still/OS reduced motion use one flag. Shared geometry, capped DPR, static contact shadows and merged foliage remain.

## Art gaps (approved original image available)
1. Body contact: paired spherical feet and separated arms look assembled and slightly suspended. Settle feet, round/taper limbs and seat the pelvis into the cushion.
2. Head: shell/display are too uniformly rectangular; reference has a domed forehead, subtly tapered chin, broad inset display and restrained mouth.
3. Face: straight lids, synchronous binary blinks and immediate gaze/head movement lack sleepy hesitation. Preserve expression targets and dialogue timing; refine the frame-level blend.
4. Accessories: hat ribs are screen-space stripes and earcups need clearer cushioning. Preserve attachment coordinates and removable behavior.
5. Mobile: full-room fitting makes the face small. Move foreground props inward on narrow layouts before tightening the camera; preserve all touch targets and speech space.

## Architecture comparison
| Criterion | A: refined procedural | B: dedicated Blender/GLB | C: GLB character/procedural room |
| --- | --- | --- | --- |
| Visual control | Limited sculpting, directly tunable silhouettes | Best potential with authored sculpt/rig | Same character benefit as B |
| Runtime | Existing shared geometry, no loader | Depends on mesh/material budget | Can retain room optimizations |
| Animation | Existing transforms and shader expressions | Needs rig/morph mapping | Needs adapter at Eung boundary |
| Interaction | Existing accessory groups retained | Named nodes/hit proxies required | Existing handlers reusable with adapter |
| Maintainability | Reproducible TS; separate geometry from motion | Blender source/export/validation required | Both TS and asset pipeline maintained |
| Asset complexity | No external binary assets | Mesh, textures, rig, exporter | Character asset only |
| Integration risk | Low | High without authored asset | Moderate, but no proven asset available |

Blender is absent from PATH and /Applications/Blender.app. No supplied GLB exists. Exporting the same primitives to GLB would not itself improve art quality. Test A first in an isolated development-only character study; do not select C without a demonstrated model benefit. No claim of a Blender model or production rig.

## Gate
Before adoption, review candidate/baseline under same scene/camera, resting/sleepy/annoyed expressions, transition, head movement, accessories on/off, desktop/mobile and render counts. If no meaningful visual benefit or unacceptable regression, retain baseline. Then test complete interaction/controller behavior and multiple mobile widths, run lint/typecheck/tests/build. No deployment or Phase 1.3.

## POC gate decision (before default adoption)
Compared candidate/baseline in the same development-only /character-study scene. Saved neutral, annoyed, sleepy/bare-head and mobile images. Display is less box-like, lids are curved and feet settle lower; recognizable cream/lavender/mustard silhouette preserved. Existing head tracking and expression interpolation remain functional. Both accessories toggle with intact head geometry. Mobile renders correctly, though framing still needs improvement. Candidate POC sample: desktop 123 calls vs 126 baseline; mobile 109 vs 112, medians about 16.7 ms. Counts after A/B toggles include cached baseline geometry and are not a clean memory comparison.

Gate PASS for incremental procedural refinement, not a claim of production-quality art or an exact reference match. Select Option A; no GLB migration. Keep the isolated development study for reproducibility, exclude its route from production with notFound(). Adopt only the candidate model/face and continue focused accessory/mobile/animation validation.

## Completion (Claude Code handoff, 2026-11-13)
Audit confirmed the candidate model/face/motion split was already default in production and all checks passed (29 tests). The remaining art gap was gap 1 (body contact). Against the approved reference image, the body was reworked into asymmetric arms folded across the belly over small splayed feet. A slim-limb variant was tried and rejected. Option A is unchanged. A favicon 404 was fixed. Full validation and measurements are in the README Phase 1.2 section.
