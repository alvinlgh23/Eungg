# eungg. — The Living Room

**MOMO Character Refinement 1.3 (four-limb, octopus-inspired) complete and locally validated; awaiting approval. Not deployed.** An original interactive procedural 3D character in a cozy room. Next.js App Router, TypeScript, Tailwind, React Three Fiber, Three.js and Drei. No AI chat, authentication, backend or deployment.

## Local development

Node 20.9+ recommended.

```sh
npm install
npm run dev                  # http://localhost:3000
npm run lint
npm run typecheck
node --import tsx --test tests/*.test.ts
npm run build
npm run start -- -p 3003      # local production preview
```

`npm test` also runs the tests through tsx; the direct Node command avoids tsx's IPC socket restriction in sandboxed environments. Development uses `.next-dev`, production uses `.next`. Stop the production server before rebuilding, then restart it. Do not run two production builds concurrently. This prevents stale CSS/JS asset references. No deployment is configured.

## Current experience

- Cream robot, lavender face, mustard beanie, removable headphones and beanie; cozy lamp, window, beanbag, laptop, books, shelf, plants, sticky note and sleeping cat.
- Ten procedural facial targets with interpolated lids, gaze, eyebrows, mouth and posture. Breathing, blinking, slouching, sleep/wake and tap reactions.
- Compact `eungg.` logo with `응. whatever.` underneath. The room occupies the main content area; desktop/mobile controls and language selector remain accessible.
- Mouth-anchored floating speech: Korean on the viewer's left, silent observation, localized response on the right, silent recovery. One DOM speech slot prevents overlapping languages; a live region provides accessible text.
- English by default; Simplified Chinese, Traditional Chinese, Japanese and Korean. Language is persisted locally. Interaction history is session-local.
- Still mode and OS reduced-motion preference share the same motion-suppression path; text and interaction state remain functional. Ambient motion and inactivity progression are suppressed in either mode.

## Interaction behavior

Taps escalate from curiosity to recognition/side-eye, mild annoyance, then unimpressed responses. Intensity decays one step per eight quiet seconds. Inputs within 650 ms update intensity without restarting speech. A new accepted interaction invalidates older timer callbacks.

Six recent lines are excluded for 60 seconds; ordinary lines have a 45-second cooldown. Selection is deterministic and happens on events, never per render. When a pool is exhausted, a neutral localized fallback is allowed once per minute. If that is also unavailable, silence is intentional: the active sequence can finish, and the character remains available after cooldown.

Sleep finishes its brief response before settling. Wake interrupts safely; tapping a sleeping character selects a wake reaction. Removal and replacement use different accessory pools. After 90 seconds of inactivity in idle, EUNG becomes silently drowsy, then sleeps after another 90 seconds. Silent interactions also reset this idle timer. Sparse ambient glances run in the frame loop, without dialogue or React frame updates.

Click EUNG, the beanie, headphones, cat, laptop or lamp directly. Removed accessories remain in the room and can be picked up again. The cat makes a tiny head movement, the laptop changes its keyboard light, and the lamp switches the room lighting. “Explore the room” provides keyboard equivalents. Settings contains persistent Still mode; Escape closes menus and returns focus. The hint is dismissible and persisted. The first visit in a tab greets after scene readiness; return visits remain quiet. Public developer buttons are removed; development builds retain a collapsed diagnostic section. A WebGL fallback preserves dialogue and controls (`?noWebGL=1` forces this branch in development only).

## Architecture and localization

- `character/personality.ts`: active reducer, event selection, intensity, history, cooldowns, sleep destination, cancellation revisions and localized speech selection.
- `character/library.ts`: **48 authored entries**, each with ID, event category, Korean reflex, EN/zh-CN/zh-TW/JA/KO follow-ups, expression and cooldown; optional cue/intensity metadata. Categories cover arrival, tap, repeat, excessive, wake, sleep, both accessory directions, inactivity and fallback, plus cat, laptop and lamp.
- `character/state.ts`: shared phase timings and earlier prototype controller retained for compatibility tests. The current UI uses `personalityReducer`.
- `character/expressions.ts`: ten pose targets and interruptible blending.
- `components/LivingRoom.tsx`: UI, event dispatch, timer cleanup, saved language and accessibility preferences.
- `character/ambient.ts`: bounded, sparse silent glances.
- `components/interaction.ts`, `Headphones.tsx`: stopped event propagation, object handlers and removable headphone geometry.
- `components/Eung.tsx`, `Face.tsx`, `Beanie.tsx`: existing geometry and frame-loop animation. Beanie stitch paths are batched into three draw groups.
- `components/SpatialSpeech.tsx`, `character/speech-layout.ts`: camera projection of mouth/face edges, safe bounds and cached text-height measurements.
- `components/Scene.tsx`, `Room.tsx`, `Shapes.tsx`: room and lighting, shared sphere geometry and static contact shadows.
- `components/PerformanceProbe.tsx`: optional `?profile=1` diagnostics in the canvas `data-profile` attribute; no visible panel or per-frame React state updates.

The original 45 entries were reviewed during Phase 0.5 finalization. Minor editorial fixes made the thought-pause lines more natural, softened a Korean repeated-click reflex, and replaced the inaccurate “same shoulder” response with “same robot.” Phase 1.0 adds three context-specific room-object entries with all five languages. Native-speaker editorial review remains advisable before public release.

## Phase 1.0 validation — 2026-11-13

Fresh lint, TypeScript checking, **25 tests** and production build pass. Tests cover all-language completeness, category selection, history/cooldowns, rapid input, stale callbacks, sleep/wake interruption, accessories, language switching, still blending, responsive speech bounds, silent drowsiness and bounded ambient glances.

Browser verification covered 390×844 mobile and 1280×900 desktop in development and a local production preview. Confirmed direct object reactions, removable/replaced headphones and beanie, keyboard equivalents, Escape/focus restoration, mutually exclusive menus, Still mode, saved language, no horizontal overflow, WebGL fallback dialogue and absence of production developer controls. Production sleep/wake and accessory interruptions recovered without stuck speech. Fixed a mouth LineLoop raycast that intercepted headphone clicks, overlapping menus, and exposed wall edges at wide aspect ratios.

The OS reduced-motion branch was reviewed; Still mode exercised the shared suppression path. An actual OS preference toggle and screen-reader speech output were not automated. Inactivity/cooldown boundaries use deterministic tests rather than a full multi-minute browser soak. A development hydration warning occurred when automation opened a native details menu before hydration; no matching production error was observed.

## Phase 1.0 performance evidence and limits

Previous-session reports (not reproduced from an old checkout): 201→88 calls, 231→81 geometries, 16.7 ms median, 17.5→17.7 ms p95, at DPR 1.5. Exact old portrait dimensions were not recorded; no strict comparison to that baseline is claimed. This folder is not a Git repository, so no historical build was available to rerun.

Local production samples, both accessories on, DPR 1 (short two-second sampling windows):

| Metric | Phase 0.5 reported mobile | Phase 1 mobile 390×844 | Phase 1 desktop 1280×900 |
| --- | ---: | ---: | ---: |
| Render calls | 97 | 97 | 120 |
| Geometries | 81 | 83 | 83 |
| Materials | 118 | 120 | 120 |
| Textures | 4 | 4 | 4 |
| Median interval | 16.6 ms | 16.6 ms | 16.7 ms |
| p95 interval | 19.8 ms | 19.5 ms | 17.7 ms |

Two transparent headphone hit proxies account for the extra geometries/materials. After an accessory removal/replacement cycle and sleep/wake interruptions, mobile counts returned to 97 calls / 83 geometries / 4 textures; median 16.6 ms, p95 17.3 ms. Desktop exposes more of the room, so frustum-culling draw counts differ. This is not a controlled old/new benchmark and no FPS improvement is claimed. Resource counts do not prove absence of heap leaks. Physical-phone GPU performance and JS heap allocation were not measured. Profiling is opt-in (`?profile=1`) and adds minor sampling overhead. Production initial route JS is 116 kB; the dynamically loaded 3D bundle is additional.

## Remaining limitations and readiness

Phase 1.1 is ready for visual approval, not a production-release certification. Geometry and facial display masks remain procedural. Reference-quality knit, cloth deformation and skeletal rigging require dedicated modeling. Extreme zoom, very narrow layouts, broad browser/device coverage, native-speaker copy review and physical-device profiling remain recommended. Room text uses Drei's default font loader, so offline font availability is not guaranteed. Follow-up display time is fixed at 3.2 seconds; long translations may warrant later reading-time tuning.

Future GLB replacement guidance remains in `public/models/README.md`. No deployment was performed. Phase 1.1 stops here for review; Phase 1.2 has not begun. Self-hosted Nunito Sans files and their license are in `public/fonts`; CJK uses locale-specific system fallback stacks. Dedicated reference-quality modeling remains outside this UX phase.

## Phase 1.1 — reference-directed visual refinement

Two browser-reviewed passes retained the existing state machine, all 48 dialogue entries (45 original plus the three Phase 1.0 room reactions), spatial speech, object handlers and accessibility controls.

- **Typography:** self-hosted Nunito 900 replaces Arial for the soft, rounded cream wordmark. Nunito Sans remains the UI face, with Korean/Chinese/Japanese fallback stacks. The slogan remains small beneath the logo. Font preloads reduce late font arrival; no exact identification of the artwork's font is claimed. Font licenses are included.
- **Character:** shared rounded-shell geometry broadens the head and lavender display; a lowered, tilted pose exposes larger rounded feet. Eyelid edges now follow eye openness. The hat has a thicker cuff, subtle crown folds and procedural knit relief; earcups are softer. Animation targets, blinking, gaze and accessory events remain intact.
- **Room:** wider upholstered seating, offset laptop with a rounded rectangular lid, a dimensional lamp arm with a visible luminous underside, softer cat ears and a back patch, irregular city lights, a small mug and merged trailing foliage.
- **Light/materials:** warm-right/cool-left light, matte cloth and knit bump textures, softened contact shadows and a curved wall/floor join. No bloom, depth-of-field pass, static scene image or new post-processing dependency.
- **Composition:** lower desktop camera, responsive camera distance to retain the cat/lamp on mobile, coordinated page colors and edge fades. This is a simplified real-time interpretation, not visual equivalence to the concept render.

### Final verification

On 2026-11-13, fresh `npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**25/25**) and `npm run build` passed. Initial route JS remains 116 kB; the lazy 3D bundle is additional.

Browser review used the local production build at 1280×900 and 390×844. Both showed no horizontal overflow or controls overlapping the room. Direct clicks selected EUNG and the correct beanie/headphone/cat/laptop/lamp reactions; removed accessories were picked up from their new positions. Korean speech was visible on the left and Traditional Chinese/Japanese follow-ups on the right, clear of the face. Sleep settled with empty speech, wake recovered, and silent ambient drowsiness was observed. Keyboard menu actions, Escape, Still mode and language switching worked. No warning/error logs were captured in the final production review.

The shared reduced-motion branch and WebGL fallback remain unchanged from Phase 1.0; Still mode was re-exercised. Actual OS reduced-motion emulation, screen-reader audio and a physical mobile device were not tested. Automated tests cover cancellation/cooldown/ambient timing; this is not an exhaustive browser matrix or long memory soak.

### Comparable performance samples

Same browser, local production builds, DPR 1, both accessories on, lamp on. Each profiler sample covers approximately two seconds. Phase 1.0 samples were captured before replacing its production build, not inferred from historical reports.

| Metric | Desktop before | Desktop after | Mobile before | Mobile after |
| --- | ---: | ---: | ---: | ---: |
| Viewport | 1280×900 | 1280×900 | 390×844 | 390×844 |
| Render calls | 120 | 126 | 97 | 112 |
| Rendered triangles | 157,950 | 170,050 | 128,040 | 146,116 |
| GPU geometries | 83 | 87 | 70 | 81 |
| Materials | 120 | 126 | 120 | 126 |
| Textures | 4 | 5 | 4 | 5 |
| Median frame interval | 16.6 ms | 16.7 ms | 16.7 ms | 16.7 ms |
| p95 frame interval | 20.2 ms | 17.8 ms | 17.4 ms | 17.7 ms |

The visual pass adds 6 desktop calls and 15 mobile calls; wider mobile framing draws more room geometry. GPU geometry counts depend on which objects have been rendered since loading. Timing differences are small, short-sample observations under uncontrolled machine load, **not evidence of an FPS improvement**. Memory totals are not a heap-leak assessment. Static contact shadows, shared sphere/shell geometry, batched hat lines, merged foliage and the DPR cap are retained.

### Files and evidence

Changed: `app/globals.css`, `app/layout.tsx`; `components/Eung.tsx`, `Face.tsx`, `Beanie.tsx`, `Headphones.tsx`, `Room.tsx`, `Scene.tsx`, `Shapes.tsx`. Added: `components/Backdrop.tsx`, `Fabric.tsx`, `Vines.tsx`; `public/fonts/nunito-900.ttf` and `Nunito-OFL.txt`. Documentation/evidence: this README and `docs/phase-1.1/`. The folder has no Git metadata; source comparison used the saved Phase 1.0 copy. No state/dialogue/controller files changed in this phase.

- [Visual gap analysis and plan](docs/phase-1.1/PLAN.md)
- [Desktop before](docs/phase-1.1/before-desktop.jpg) / [desktop after](docs/phase-1.1/after-desktop.jpg)
- [Mobile before](docs/phase-1.1/before-mobile.jpg) / [mobile after](docs/phase-1.1/after-mobile.jpg)
- [Mobile localized speech](docs/phase-1.1/mobile-speech.jpg)

### Remaining differences and approval recommendation

The artwork still has richer cloth folds, denser yarn, more organic plant and cat anatomy, deeper environmental detail and more sophisticated bounced light. EUNG is more centered and less deeply reclined; mobile framing deliberately shows more room at a smaller character scale. The procedural beanbag remains assembled from rounded forms, and static contact shadows do not follow every animated deformation. The edge-faded room remains distinguishable from the page background. Dedicated modeling/rigging and art direction would be required to close those gaps; no production-quality rigging or exact artwork match is claimed.

Recommend approval of Phase 1.1 as an incremental real-time visual refinement, with those differences acknowledged. No deployment and no Phase 1.2 work were performed.

## Phase 1.2 — character art, model architecture and animation

Started by a previous Codex session; continued, completed and validated by Claude Code on 2026-11-13. The folder still has no Git metadata, so the handoff audit used file timestamps and `docs/phase-1.2/PLAN.md`.

### Architecture decision: refined procedural geometry (Option A)

Retained. A GLB migration (B) or GLB character in the procedural room (C) was not adopted because no authored model exists and Blender is not installed. Serializing the current primitives to GLB would add an asset pipeline and a loader without improving the art. The procedural model keeps direct control of expressions through shader uniforms, the existing accessory pivots and hit targets, shared geometry, and zero binary assets. A future GLB must pass the gate in `public/models/README.md` before replacing it. Comparison table: [PLAN.md](docs/phase-1.2/PLAN.md).

### What Phase 1.2 contains

- **Model/motion separation:** `components/character/CharacterModel.tsx` (head, display, body surfaces), `ExpressiveFace.tsx` (curved shader eyelids, gaze and mouth driven by the existing ten expression targets), `character/motion.ts` (pure blink and reaction curves; no timers). `Eung.tsx` remains the transform and state adapter.
- **Face:** continuous, asymmetric blinking, with the right eye lagging by 35 ms. Sleepy blinks are slower and longer. Eyes lead the head after an interaction (eyes 45–160 ms, head 200–480 ms). Lids curve with openness and brow tilt. The resting default stays heavy-lidded. Waking opens one eye first.
- **Body (completed this session):** The four separate cream ellipsoids were reworked after the approved reference image. Two soft, deliberately asymmetric arms now fold across the belly, with the viewer-right arm larger and crossing lower. Smaller, toe-up feet splay outward beneath them. Limbs and feet use a lighter 32×20 surface. An intermediate slim-limb, separate-hand version was rejected because it looked lumpier and further from the reference ([rejected](docs/phase-1.2/final-rejected-slim-limbs.jpg)).
- **Composition:** continuous compact-room factor for narrow screens (`character/composition.ts`).
- **Accessories:** geometry and removal and replacement behaviour unchanged. A removed beanie rests on the book stack; removed headphones rest on the floor.
- **Fix:** added `app/icon.svg`. `/favicon.ico` previously returned a 404 console error.
- **Development-only study:** `/character-study` compares the Phase 1.1 baseline and the candidate. Production returns 404 (verified).

No state, dialogue, library, personality or LivingRoom files changed this session. All 48 dialogue entries are untouched.

### Validation — 2026-11-13

`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**30/30**) and `npm run build` all pass. Initial route JS remains 116 kB.

**Browser verification:** scripted Chrome (Playwright) runs against the local production build.
- **Arrival sequence:** Korean `왔어?` on the left, a silent `look` pause, `oh. you're here.` on the right, then recover and idle. Only one stage was visible at any sample.
- **Direct clicks:** face gives `tap`, a second tap gives `repeat`, then excessive and fallback. Beanie, earcup, cat, laptop and lamp each select their own category. Tapping a sleeping EUNG selects `wake` (one eye opens first).
- **Interruptions:** 14 rapid clicks, accessory removal and replacement interrupting each other, and a tap during sleep speech all settled back to `idle` without stuck speech.
- **Persistence and keyboard:** Japanese follow-ups appear on the right and the saved language persists across reload. The return visit stays quiet. Settings opens from the keyboard, Escape closes it and focus returns to the summary. Still mode persists.
- **Mobile and motion:** 360, 390 and 414 px mobile widths, plus 1280×900 desktop, show no horizontal overflow and no console errors. Emulated OS `prefers-reduced-motion` locks Still mode on while dialogue still runs.

**Not verified this session:** physical devices, screen-reader audio, the WebGL fallback branch (unchanged since Phase 1.0), multi-minute inactivity soaks (covered by deterministic tests) and heap-leak profiling.

### Performance (same machine, local production build, DPR 1, both accessories on, lamp on, 3 × 2 s samples, identical across samples)

| Metric | Desktop before | Desktop after | Mobile before | Mobile after |
| --- | ---: | ---: | ---: | ---: |
| Viewport | 1280×900 | 1280×900 | 390×844 | 390×844 |
| Render calls | 125 | 125 | 104 | 104 |
| Rendered triangles | 171,436 | 164,396 | 144,504 | 137,464 |
| GPU geometries | 88 | 89 | 88 | 89 |
| Materials / textures / programs | 119 / 5 / 18 | 119 / 5 / 18 | 119 / 5 / 18 | 119 / 5 / 18 |
| Median / p95 frame interval | 16.7 / 17.5 ms | 16.7 / 17.5 ms | 16.7 / 16.9 ms | 16.7 / 17.6 ms |
| React commits during sampling | 7 | 7 | 7 | 7 |

"Before" is the build inherited from the Codex session. The body change removes about 7,000 triangles and adds one geometry (the foot surface). Frame intervals are vsync-bound at about 60 Hz on this machine; no FPS change is claimed. The JS heap read 16–23 MB in single snapshots; these are not leak evidence.

### Remaining limitations

- Still procedural: no sculpted cloth, real knit or skeletal rig.
- The reference reclines EUNG deeper into the beanbag with a stronger head roll. That was not pursued because it would move the speech anchor and camera framing.
- Mobile framing leaves some empty floor below the room.
- The right foot is partly visible beneath the crossed arm.
- Native-speaker copy review and physical-device testing are still recommended.

Evidence: [before close-up](docs/phase-1.2/final-before-close.jpg), [after close-up](docs/phase-1.2/final-after-close.jpg), [desktop](docs/phase-1.2/final-after-desktop.jpg), [mobile 390](docs/phase-1.2/final-after-mobile.jpg), [mobile 360 without beanie](docs/phase-1.2/final-b-mobile-360.jpg), [wake one-eye](docs/phase-1.2/final-b-one-eye.jpg), [sleep](docs/phase-1.2/final-b-desk-sleep.jpg).

No deployment was performed. Phase 1.3 has not begun. Phase 1.2 stops here for approval.

## Phase 1.3: visual fidelity and immersive room

Reference: the approved concept artwork. Gemini's audit and Character Bible v0.2 were not available, so nothing was taken from them. Gap assessment: [docs/phase-1.3/PLAN.md](docs/phase-1.3/PLAN.md).

### Changes
- **Full viewport:** the room fills `100svh` with no masked edges, intro copy or footer. `eungg.` / `응. whatever.` float top-left. The language selector and settings float top-right as frosted controls. The dismissible hint and "Explore the room" (the keyboard equivalent for the room) float at the bottom. A screen-reader-only `h1` remains. The development-only diagnostics are positioned over the scene.
- **Responsive camera:** `roomFraming` in `character/composition.ts` replaces `roomDistance`, which is kept as a wrapper.
  - Landscape fits the room height.
  - Portrait fits a tighter width around EUNG and raises the camera.
  - A separate portrait factor keeps tablets wider than phones.
  - Narrow layouts move the cat, books and resting beanie inward.
- **Character:**
  - **Recline:** −0.27 rad (was −0.18), lower seat, slightly stronger head roll.
  - **Eyelids:** the upper lid is now a thick band (about 3× the old line) with tapered ends.
  - **Beanie:** warmed to `#F2B035` with a slight backward slouch.
  - Expression targets and blink curves are unchanged.
- **Beanbag:** `components/Beanbag.tsx`. One deformed, asymmetric surface (backrest higher on the lamp side, seat hollow, side arms, flattened base) replaces four cushions. The mug rests on its arm. The removed beanie rests on top of the book stack.
- **Lighting:** `components/Atmosphere.tsx` and `Scene.tsx`.
  - A `#FFB347` lamp spotlight onto EUNG, the cat and the floor, plus a weaker lamp point light.
  - A `#5E68C4` window point light, and a weak warm book-corner light.
  - Additive glow pools on the wall (warm by the lamp, cool by the window).
  - Lower flat ambient/hemisphere fill.
  - No new shadow-casting lights and no post-processing.
  - Turning the lamp off removes the warm spot and pool.
  - Plants moved to cooler greens to avoid an olive cast.
- **Window:** a single deterministic 256×320 canvas texture (sky, stars, two silhouette layers, lit windows, bokeh) replaces the dark pane and 24 light meshes.
- **Spatial dialogue:** stronger text shadow. When the space beside the face is under 120 px (phones), `speechLayout` places the line above the head on the same side (Korean upper-left, localized upper-right) at a usable width. The previous mobile result was a 63 px column. The dialogue engine and all 48 entries are unchanged.

### Validation (2026-11-13)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**, including new framing, beanbag and speech-stacking tests) and `npm run build` pass. Initial route JS is 116 kB.

**Browser verification** used scripted Chrome (Playwright) against the local production build:
- **Layout:** 1280×900, 1920×1080, 768×1024, 375×812, 390×844 and 430×932 show no horizontal overflow and no page scroll.
- **Korean-first sequence:** one stage at a time on desktop and mobile.
- **Escalation:** face tap, rapid taps escalating to the fallback line.
- **Direct clicks:** beanie, earcup, cat, laptop and lamp.
- **Interruptions:** menu removal and replacement with interruption settles back to idle; tap-to-wake runs one eye first.
- **Settings and keyboard:** Japanese follow-ups and persistence; Escape and focus restore; Still mode persistence.
- **Reduced motion:** emulated `prefers-reduced-motion` locks Still mode on.
- **WebGL fallback:** with Chrome's 3D APIs disabled, the fallback renders and its dialogue and Explore menu work.
- **Console:** no errors in any run.

Not tested: physical devices, screen readers, real touch hardware (only emulated `hasTouch`), multi-minute ambient soaks (covered by deterministic tests) and heap-leak profiling.

### Performance (local production, DPR 1, both accessories on, lamp on, 3 × 2 s samples)

| Metric | Desktop 1.2 | Desktop 1.3 | Mobile 1.2 | Mobile 1.3 |
| --- | ---: | ---: | ---: | ---: |
| Viewport | 1280×900 | 1280×900 | 390×844 | 390×844 |
| Render calls | 125 | 100 | 104 | 86 |
| Triangles | 164,396 | 156,150 | 137,464 | 129,132 |
| Geometries | 89 | 68 | 89 | 68 |
| Materials / textures / programs | 119 / 5 / 18 | 94 / 7 / 20 | 119 / 5 / 18 | 94 / 7 / 20 |
| Median / p95 frame | 16.7 / 17.6 ms | 16.7 / 17.5 ms | 16.7 / 16.9 ms | 16.7 / 17.5 ms |

Note that the 1.2 canvas was smaller than the viewport, while 1.3 renders the full viewport. Removing the window meshes and cushions more than offsets the new lights. The two extra programs are lighting variants, and the two extra textures are the 256×320 skyline and the 128² glow. Frames are vsync-bound at about 60 Hz on this Mac; no FPS claim is made for other devices. Single heap snapshots of 19–21 MB are not leak evidence.

### Remaining differences from the artwork
- **Materials:** the beanbag and beanie are smooth procedural surfaces; the artwork shows visible fabric pile and chunky knit.
- **Light:** no real soft shadows or bounce light.
- **Character:** EUNG is still less deeply sunk and less tilted than the illustration.
- **Mobile:** the book stack and resting beanie are partly cropped at 390 px.
- **Props:** the cat lacks the artwork's grey patches; the laptop's back has no cloud sticker.
- **Dialogue:** a floating text treatment rather than the artwork's card, as specified.

This is a real-time interpretation, not a pixel match.

### Suggested Phase 1.4 (not started)
- Art-directed fabric normal maps for the beanbag and beanie.
- Baked ambient occlusion or a lightmap for contact and bounce.
- Native-speaker copy review.
- Physical-device and screen-reader passes.
- Calico cat markings.
- Reading-time-based follow-up durations for long translations.

Evidence: [docs/phase-1.3/](docs/phase-1.3/). `base-*` are the Phase 1.2 baselines; `req-*` are the required states (default, beanie off, headphones off, Korean and localized dialogue on desktop and 390 px, Traditional Chinese wrap, no-WebGL); `final-*` are the other viewports.

No deployment was performed. Phase 1.4 has not begun. Phase 1.3 stops here for approval.

## Phase 1.3: final audit and release readiness (2026-11-13)

**Audited build:** production `.next`, BUILD_ID `YVJVHSxBhLNIRGNm8tv-_`, served at `localhost:3003`. The folder has no Git metadata, so version identity comes from timestamps. Before the audit, no source file was newer than the existing build.

**Ports:** port 3000 is `next dev` (output in `.next-dev`), compiled on demand from the current source. Port 3003 is `next start`, serving the last `npm run build`. They match only while that build is current. Neither server was left running.

### Fixes made during the audit
1. **Korean reflex over the mug (desktop).** The Phase 1.3 mug sat beside EUNG's left cheek, exactly where the Korean line appears; the mug's "e." showed through the text. The mug now rests on the book stack, in the books' responsive group. The resting beanie shifted slightly left to share the stack. Evidence: [before](docs/phase-1.3/audit/before-fix-korean-over-mug.jpg), [after](docs/phase-1.3/audit/fx-d-korean.jpg).
2. **Third-party font requests.** Drei `<Text>` labels (the "later." note and the "e." marks) fetched fonts from `cdn.jsdelivr.net` on every load. That disclosed visitor IPs to a third party and broke the labels offline. They now use the self-hosted `/fonts/nunito-sans-600.ttf`. External requests went to zero, and measured page transfer fell from 110 KB to 74 KB.

### Audit verification
Lint, typecheck, **33/33 tests** and the production build pass.

Scripted Chrome checks against the production build:
- **Layout:** 1280, 1440, 1920 desktop; 768×1024 tablet; 375, 390, 430 mobile. No horizontal overflow, no page scroll, no console errors.
- **Dialogue:** Korean-first sequence, with one stage at a time.
- **Interactions:** tap and repeat escalation; beanie and headphones by click and by menu, including interruptions; cat, laptop and lamp (on and off); sleep and tap-to-wake (one eye first).
- **Language:** Japanese and Traditional Chinese follow-ups; language persistence.
- **Accessibility:** keyboard menus with Escape and focus restore; Still mode persistence; emulated reduced motion; WebGL disabled (fallback dialogue and Explore menu work).
- **Mobile touch:** emulated touch taps on the face.
- **Idle stability:** 60 s idle at 1440×900 kept geometries (68), textures (7), draw calls (100) and React commits flat. Heap went 18.8 → 19.3 MB, which is within GC noise.

Not verified: physical phones and tablets, real touch hardware, screen-reader output, Safari/Firefox, long multi-hour sessions.

### Readiness: READY WITH MINOR ISSUES
No functional or accessibility blockers were found after the two fixes.

Minor, non-blocking issues:
- **Continuous rendering:** the canvas renders every frame while visible, including in Still mode. Browsers pause it in background tabs. This affects battery on phones; GPU cost on real phones is unmeasured.
- **Visual gaps:** smooth procedural fabrics and no real soft shadows, compared with the artwork.
- **Mobile cropping:** at 390 px, the book stack and resting beanie are partly cropped at the left edge.
- **Copy review:** native-speaker review of the localized copy is still advised.

No deployment was performed.

## Visual reconstruction: soft cinematic 3D (2026-11-14)

Target: the approved concept artwork. Checkpoint of the prior state (source only): `../eungg-checkpoint-phase1.3-final-20261114-0905`.

### Diagnosis
- **EUNG:** looked assembled. The flat lavender ellipsoid was stuck onto an egg-shaped head, the four limbs were separate ellipsoids, and the materials were flat plastic.
- **Cat:** two spheres with lines, no ears, tail or markings to speak of.
- **Fabrics:** the beanie's "knit" was drawn lines; the beanbag had a faint bump texture only.
- **Lighting:** no environment reflections and no real shadows.

### Approach: hybrid (baked GLB characters, everything else unchanged)
Blender wasn't installed, and installing it wasn't approved. Both characters are therefore sculpted in code as signed-distance fields, then baked offline into a quantized, compressed `public/models/characters.glb`. Details are in [public/models/README.md](public/models/README.md).

A runtime-meshing prototype was measured first and rejected: about 285 ms on the main thread, and 1.1 s at 4× CPU throttle. The bake moves that cost offline.

What stayed the same:
- the face shader, accessories, room and interactions;
- the head and body pivots and the motion adapter;
- all 48 dialogue entries.

If the GLB fails to load, the Phase 1.3 procedural parts render instead.

### Changes
- **EUNG.**
  - **Head and screen:** one continuous helmet. The screen opening is cut out, leaving a raised cream bezel, and the lavender screen is a separate glossy surface following the helmet's curvature.
  - **Face:** eyes and mouth sit on that curved screen (`FACE_LAYOUT`).
  - **Body:** the body is one surface. The folded arms and feet blend into the torso without joins, but the two arms stay distinct from each other.
  - **Materials:** satin "vinyl" shell (clearcoat and sheen); glossy screen.
- **Cat.**
  - **Shape:** one sculpted loaf with a head, cheeks, rounded ears with pink inner ears, two tucked paws, and a tail curled around the front with a grey tip.
  - **Markings:** a calico grey cap and saddle.
  - **Face:** closed curved eyes, a pink nose and a "ω" mouth placed on the face surface.
  - **Fur:** a sheen material.
  - **Interaction:** the click target, pulse animation and transform are unchanged.
- **Materials.** Generated normal maps (V-stitch knit on the beanie crown, ribbed cuff, fleece on the beanbag), all with a velvet-like sheen. The beanie's line overlays are removed.
- **Laptop:** lightly metallic lid with the reference's cloud sticker and round "e." badge.
- **Headphones:** warmer cream cushions.
- **Lighting.**
  - A small prefiltered "mood" environment (violet window side, amber lamp side) gives glossy surfaces room-coloured reflections. It rebuilds when the lamp toggles.
  - The lamp spotlight now casts soft 1024² shadows. It is the only shadow-casting light, and its shadow turns off with the lamp.
- **Text:** long English follow-ups no longer hyphenate mid-word ("at-mosphere").
- **Inspection cameras:** `?view=eung` and `?view=cat`, for art review.
- **Study page:** development-only `/character-study` gains a "Sculpted GLB / Phase 1.3 procedural" toggle.

### Validation
- **Static checks:** lint, typecheck, **37/37 tests** and the production build pass. The 4 new tests in `tests/characters.test.ts` cover mesh closure and winding, face placement on the screen, cat anatomy and markings, and the GLB structure and budget.
- **Interactions:** all pass, as before. The no-WebGL fallback works.
- **Layout:** 375, 390, 430, 768, 934×730, 1280, 1440 and 1920 px show no overflow or scroll.
- **Console and network:** no console errors and no external requests.
- **Idle stability:** 60 s idle kept resources flat.
- **Not verified:** physical phones, Safari, Firefox, screen readers.

| Metric (local production, DPR 1) | Phase 1.3 | Now |
| --- | ---: | ---: |
| Draw calls desktop / 390 mobile | 100 / 86 | 87 / 73 |
| Triangles desktop / mobile | 156k / 129k | 162k / 135k |
| Geometries / textures / programs | 68 / 7 / 20 | 65 / 10 / 20 |
| Median / p95 frame, desktop | 16.7 / 17.5 ms | 16.6 / 18.3 ms |
| Character asset | none | 267 KB (189 KB gzip) |
| Scene ready at 390 px, 1× / 4× CPU | not measured | 333 / 579 ms |

The higher p95 reflects the new shadow map and physical materials. Frame timing is vsync-bound on this Mac and is not a phone measurement.

### Remaining limitations
- **Knit and fur:** both are normal-map illusions. There is no modelled yarn or fur, and the reference's chunky knit is not reached.
- **Beanbag and cushions:** the beanbag is still a smooth mound with fleece texture, without the reference's deep folds. The earcups remain primitive shapes.
- **Shadows:** only the lamp casts real shadows. There is no baked global illumination.
- **Composition:** EUNG sits more upright and centred than in the artwork.
- **Testing:** no physical-device or Safari/Firefox testing.

Evidence: [docs/visual-reconstruction/](docs/visual-reconstruction/). `before-*` are the Phase 1.3 close-ups and `fin-*` are the final production renders.

## Character anatomy, silhouette and deadpan personality (2026-11-14)

Anatomy came first, then personality, then materials. Evidence (studio before/after, room, states) is in `docs/character-anatomy/`.

- **EUNG anatomy** (`character/eung.ts`, `EUNG_BODY` landmarks):
  - Arms: shoulder, upper arm, elbow, forearm and a mitten hand with a thumb. The forearms rest folded across the belly.
  - Legs: hip, thigh, knee, shin and a boot with a flat sole. Both feet stay visible over the beanbag's front lip.
  - Limbs blend into the torso only at the shoulders and hips, so they never melt into each other.
- **Beanbag** (`character/beanbag.ts`):
  - Sculpted and baked like the characters: a low seat, a back slope that supports the torso, a tall backrest, side wings and a front lip, sitting flat on the floor.
  - The seat is carved from EUNG's actual body shape with a small gap (compression without engulfing). Head clearance covers EUNG's head turns and its sleep nod.
  - Shallow radial folds; EUNG's contact occlusion is baked into the vertex colours.
  - Fleece UVs are computed at load. The Phase 1.3 procedural bag is the fallback.
  - EUNG's pose is shared through `EUNG_POSE` (body raised 0.1).
- **Cat anatomy** (`character/cat.ts`, `CAT_BODY`):
  - Chest, waist and hips, and a big chibi head with cheeks, a muzzle and small rounded ears.
  - Two forelegs with three-toed paws under the chin, and two folded hind legs (thigh bulge, lower leg, paw).
  - A smooth spline tail that grows from the rump and curls around the near side.
  - It still sleeps, as in the reference and the dialogue.
- **Personality:**
  - EUNG resting: lower, slightly drooping lids (bored, never angry), a smaller mouth with a faint downturn. Side-eye's lid angle is softened.
  - Cat: closed "-_-" lids drooping at the outer corners, and a downturned "ʌ" mouth in place of the content "ω".
- **Grounding:** the floor is at y = -0.2. The cat, laptop and book stack (with the mug and resting beanie) floated 0.12–0.23 above it and now rest on it. The resting headphones moved down too.
- **Inspection** (development only):
  - `?studio=eung|bag|cat|pair&cam=<preset>` gives neutral studio lighting on a plain background. Optional `&az=&el=&r=` set the camera, and `&hat=0&phones=0` remove the accessories.
  - `?view=floor` is a floor-level view of the room.
- **Validation (production build):**
  - Checks: lint 0, typecheck 0, tests 39/39 (new: EUNG limb anatomy, beanbag support, four-legged cat, GLB parts), build passes.
  - Behaviour: the full regression passes (Korean-first dialogue, taps, accessories, cat/laptop/lamp, sleep and wake, languages, keyboard, Still mode, reduced motion, 360/390/414 px), and so does the no-WebGL fallback.
  - Layout: no overflow from 375 px to 1920 px, including 934×730.
  - Performance: 87 / 73 draw calls (desktop / 390 px, unchanged), 175k / 148k triangles, median 16.7 ms, 95th percentile 18.0–18.2 ms.
  - Asset: `characters.glb` is 373 KB (≈259 KB gzip) with five parts.
- **Limitations:**
  - Knit and fur are still normal-map and sheen effects.
  - EUNG's hands are mittens without fingers.
  - At 390 px the cat's tail tip is cropped at the right edge.
  - Not tested on physical devices, in Safari or Firefox, or with screen readers.

## Phase 1.3.5: plush character and companion refinement (2026-11-14)

Target: soft, chubby, plush, fluffy, cute and deadpan. This refines the existing sculpts; it is not a rebuild. Interactions, dialogue, languages and expressions are unchanged.

- **EUNG body** (`character/eung.ts`):
  - Wide, deep, pear-shaped torso: chest, a low pot belly for a lower centre of gravity, and a soft collar under the head.
  - Shorter, padded limbs, about 30% thicker, joined with wide fillets so the joints read as soft seams, not segments.
  - Round mittens with stubby thumbs; fat flat-soled boots in a frog-sit so both feet stay visible.
  - Same-side forearm and thigh meet in a soft fold, not a crevice.
  - EUNG sits 0.06 higher so the beanbag visibly supports him.
- **EUNG surface:**
  - The body uses a matte plush material: fine pile normal map plus velvet sheen.
  - The head shell is a softer satin with less clearcoat. The lavender screen stays glossy.
  - The headphone cushions are plump fleece.
- **Cat sculpt** (`character/cat.ts`):
  - Plumper loaf: fuller chest, waist and hips, and a belly that rests flat on the floor.
  - Rounder head with full cheeks, fluffy side tufts, whisker pads and a chin.
  - Ears with carved inner cups.
  - Shorter, padded forelegs; four-toed paws; rounder folded hind legs.
  - Thicker, slightly bushy tail.
- **Cat coat:**
  - Calico patches have irregular, feathered edges with a faint cream fringe and a warm haunch wash.
  - Subtle tonal variation and a cooler underside; pink ear cups and a faint cheek blush.
  - Directional fur normal map (strands along the body) with a bright sheen rim.
- **Cat face** (`components/character/Cat.tsx`):
  - Heavier closed lids with a lash flick, and a faint flat upper-eye contour.
  - Rounded triangular nose, the downturned "ʌ" mouth, and three fine whiskers per side.
  - Still sleepy and unimpressed, never angry.
- **Beanbag:** the fleece normal map is stronger. Its seat is still carved from EUNG's body, so it follows the new shape.
- **Mobile:**
  - On compact screens the cat moves in and turns slightly (`catPlacement` in `character/composition.ts`), so its tail stays in frame at 390 and 375 px.
  - A test checks that the cat never intersects EUNG or the bag at any layout.
- **UVs:** load-time UVs for the baked meshes (`components/character/surfaceUV.ts`) dequantize the GLB positions first. This also corrects the beanbag's fleece mapping.
- **Evidence** (`docs/character-plush/`):
  - `before-*`: the previous state.
  - `after-*`: neutral studio shots.
  - `room-*`: room layouts from the production build.

Validation:
- Lint, typecheck and all 40 tests pass, and the production build passes.
- The full behaviour regression passes on the production build: Korean-first sequence, every object, accessories, sleep and wake, languages, keyboard, Still mode, reduced motion, and phones at 360, 390 and 414 px. The no-WebGL fallback works.

Performance:

| | Draw calls | Triangles | Median frame | p95 frame |
|---|---|---|---|---|
| Desktop | 89 | 179k | 16.7 ms | 17.5 ms |
| 390 px | 75 | 152k | 16.7 ms | 17.5 ms |

- `characters.glb` is 390 KB (272 KB gzip).
- The two new 128² normal maps use about 170 KB of GPU memory.

Not done or not verified:
- Fur and knit are surface effects (normal maps and sheen), not strands or yarn geometry.
- EUNG's hands are mittens without fingers.
- The cat's paw pads are not modelled, because its soles are not visible in this pose.
- Not tested on physical devices, Safari, Firefox or screen readers.

## Mascot reboot: MOMO and CAT (2026-11-14)

The humanoid robot EUNG is replaced by **MOMO**, a soft, cloud-like plush creature, and the cat is redesigned as a compact, curled plush calico. The room, dialogue, languages and every interaction are unchanged. The internal object id stays `'eung'`.

**MOMO** (`character/momo.ts`, `components/Momo.tsx`):
- **Body:** one gumdrop-shaped plush body. A wide lower mass blends into a rounder crown, with full cheeks and a broad, flat sitting bottom. No neck, waist, screen or humanoid limbs.
- **Paws:** two short round paws. They are separate baked meshes on their own pivot groups, ready for future tapping and resting.
- **Face:** drawn directly on the plush by shaders on patches that follow the body's curve (`components/character/PlushFace.tsx`). Half-moon eyes under heavy flat lids, a tiny mouth and a faint cheek blush. The existing expression table, blinking, one-eye wake and gaze still drive it.
- **Accessories:** both stay removable.
  - **Beanie:** the cuff and crown have real rib and stitch geometry.
  - **Headphones:** fleece cushions and an `e.` mark on each cup. The band tucks under the beanie, and shows when the beanie is off.
- **Motion:** the old robot head-turn becomes a gentle sway plus a breathing squash. The paws lift slightly for "surprised" and "excited".

**CAT** (`character/cat.ts`, `components/character/Cat.tsx`):
- **Pose:** a round loaf body with a big round head resting low on four-toed front paws, a plump haunch with the hind paw tucked forward, and a bushy tail wrapped around the front.
- **Head:** a separate mesh pivoting at `CAT_NECK`, so it can later lift or turn toward MOMO.
- **Face:** asleep, closed lids that droop at the outer corners. With `awake`, half-lidded shader eyes (a prototype for the future wake behaviour).
- **Coat:** calico vertex colours, directional fur normal map, pink ear cups, triangular nose, "ʌ" mouth and whiskers.

**Room:**
- The beanbag is taller, with wider wings so it cradles MOMO. It is still carved from MOMO's body, so it supports without swallowing.
- The resting headphones moved so they never cover the cat. The cat's compact placement is unchanged.
- English screen-reader and fallback text now names MOMO.

**Modelling strategy:**
- Blender is not installed, so nothing was installed. Both characters are sculpted in code and baked offline into `public/models/characters.glb` (`npm run bake:characters`).
- This keeps the meshes small and testable, and keeps faces and accessories procedural and animatable.

**Evidence:** `docs/momo-reboot/`:
- `before-*`: EUNG and the previous cat.
- `after-*`: neutral studio shots of every required view, expression and accessory state.
- `room-*`: desktop, 934×730 and 390 px.
- `state-*`: dialogue, beanie off and both accessories off.

**Validation:**
- Lint, typecheck, all 40 tests and the production build pass.
- The full behaviour regression passes on the production build.
- The no-WebGL fallback works, and nothing overflows at any of the eight test sizes.

**Performance:**
- `characters.glb` is 347 KB (247 KB gzip), about 60k triangles.
- Desktop: 92 draw calls, 182k triangles, median frame 16.7 ms (p95 18.3).
- 390 px: 78 draw calls, 155k triangles, median frame 16.7 ms.
- Scene ready in about 345 ms locally, or 660 ms with the CPU throttled 4×.

**Not done or not verified:**
- Fur and knit are surface effects plus light geometry, not strands.
- At 390 px the resting headphones sit partly behind the cat, but can still be restored from the menu.
- The legacy robot sources (`character/eung.ts`, `components/Eung.tsx`, `CharacterModel`) remain, unused by the room, until removal is approved.
- Not tested on physical devices, Safari, Firefox or screen readers.

## Mascot Reboot 1.0: reference-matched MOMO and CAT (2026-11-14)

The "New Mascot Concept: Momo" sheet is now the visual specification. MOMO was rebuilt around its actual silhouette, and both characters gained a real plush pile.

**MOMO** (`character/momo.ts`):
- **Silhouette:** a horizontal, cloud-like mochi about 1.4× wider than tall. A broad low body blends into a soft dome, with full lower cheeks and a flat resting base. The side view is round, about as deep as it is tall.
- **Paws:** two round paw lobes form the bottom-front silhouette, as in the concept's front view. They are still separate pivots for future motion.
- **Face:** eyes sit just under the beanie cuff, set wide apart: thin half-lidded eyes with a heavy lid line, and a tiny mouth.
- **Beanie:** taller, puffier, oversized crown with a chunky ribbed roll (`<Beanie cuff crown>`), slouched back a little.
- **Headphones:** the cups are flat padded discs hugging the sides at eye level (`<Headphones fit>`). Earlier they stuck out like knobs.
- **Colour:** warmer cream to match the sheet.

**CAT:**
- A larger, rounder head with fuller cheeks and bigger ears.
- Face details re-spaced to suit the bigger head.
- Same curled pose, four short legs and wrapped tail.

**Plush material:**
- **Technique** (`components/character/FurShells.tsx`): short shell fur, drawn as one instanced draw call per mesh. Each fibre thins toward its tip, so silhouettes go soft and fuzzy.
- **Coverage:** MOMO and CAT get a fine plush pile, and the beanie a light yarn fuzz.
- **Faces:** the pile clears around the faces, so eyes, nose and mouth stay crisp.
- **Cost control:** 4 layers on desktop, 3 on phones. Lighting and shadows match the rest of the scene.

**Why no Blender:** Blender and `bpy` are not installed, so nothing was installed. The code-sculpted, baked pipeline plus shell fur reached the concept's silhouette and softness while keeping the faces animatable. A Blender-made asset can still replace the GLB later under the same node names.

**Evidence** (`docs/momo-reboot-1.0/`):
- `reference-comparison.jpg`: concept-sheet crops above matching renders.
- `after-*`: studio views.
- `before-*`: the previous MOMO and cat.
- `room-*` and `state-*`: room layouts, dialogue and accessory states.

**Validation:**
- Lint, typecheck, all 40 tests and the production build pass.
- The full behaviour regression passes on the final production build.
- The no-WebGL fallback works, and nothing overflows at any of the eight test sizes.

**Performance:**
- `characters.glb` is 350 KB (249 KB gzip).
- Desktop 1280×900: 99 draw calls, 419k triangles (shells included), median frame 16.7 ms (p95 about 18 ms).
- 390 px: 85 draw calls, 345k triangles, median frame 16.7 ms.
- Scene ready in about 0.55 s locally, or about 1.6 s with the CPU throttled 4× (extra shader compiles for the fur).
- At 6 fur layers the desktop median frame was 20 ms, which is why desktop uses 4.

**Not done or not verified:**
- The beanie knit is a normal map plus rib geometry and fuzz, not true chunky cable stitches as in the concept.
- The cat's default stays asleep; the concept shows it half-awake, and the awake eyes are a prototype only.
- A faint light disc shows under MOMO in a low back view without the beanbag.
- No "annoyed" anger mark; that is a future effect.
- The legacy robot sources remain, unused.
- Not tested on physical devices, Safari, Firefox or screen readers. Mobile GPU fill cost of the fur has not been measured on real hardware.

## Mascot Refinement 1.1: silhouette, proportions and plush material (2026-11-14)

A targeted refinement of the 1.0 characters, not a redesign.

**MOMO:**
- **Body:** lower and wider, about 1.7× wider than tall (was 1.4×). Widest through the lower body, with the sides curving in to a soft low dome, so it no longer reads as a rounded box. A test enforces this.
- **Paws:** the paw bulges are now part of the body, so the paws grow out of it. The separate paw pieces are small movable tips, so future paw motion still works.
- **Beanie:** smaller and in proportion: lower crown, thinner roll, closer fit. The knit is less regular, with hand-knit wobble in columns and rows, softer cuff ribs and a gentler normal map.
- **Headphones:** larger, round cups with a warmer cream cap and taupe shell, sitting on the cheeks at eye level.
- **Face:** eyes re-placed just under the cuff, with a faint embroidered-depth shadow so they don't look like stickers.

**CAT:**
- **Body:** more compact and round: fuller chest and belly, bigger paws, thicker tail, fuller cheek tufts.
- **Fur:** grain reduced by lowering fibre-to-surface colour contrast and shortening the pile. It reads as fine, short plush, and the bare-patch rings around the face are gone.
- **Placement:** on phones the cat sits slightly further left so its tail stays in frame at 375 and 390 px.

**Tried and reverted:** soft fibre edges using MSAA alpha-to-coverage. They showed the fur layers as contour bands and made the face-clear areas look like grey rings.

**Evidence** (`docs/momo-refinement-1.1/`):
- `reference-comparison.jpg`, plus `before-reference-comparison.jpg` from 1.0.
- `sheet-momo.jpg` and `sheet-cat.jpg`, with `before-sheet-*`.
- `after-*`: studio views, including MOMO and the cat together.
- `room-*` and `state-*`: room layouts, dialogue and accessory states.

**Validation:**
- Lint, typecheck, all 40 tests and the production build pass.
- The full behaviour regression passes on the final production build.
- The no-WebGL fallback works, and nothing overflows at any of the eight test sizes.

**Performance:**
- `characters.glb` is 347 KB (247 KB gzip).
- Desktop 1280×900: 99 draw calls, 402k triangles, median frame 16.7 ms (p95 17.5).
- 390 px: 85 draw calls, 331k triangles, median frame 16.7 ms (p95 18.2).
- Scene ready in about 0.37 s locally, or 0.6 s with the CPU throttled 4×.

**Focused expression (added after audit):** the 1.0 brief listed six expression states, and "focused" was missing from the expression table even though the 1.0 report claimed it. It is now an entry: level, slightly more open lids, straight mouth, centred gaze. Nothing in the app selects it yet; preview it with `?studio=momo&cam=face&mood=focused`. See `docs/momo-refinement-1.1/expressions-default-focused-sleepy-annoyed.jpg`.

**Remaining limitations:**
- In a straight front view MOMO is slightly flatter than the concept.
- The beanie knit is finer and more regular than the concept's chunky cable stitch.
- A faint light disc shows under MOMO in low bagless views (studio only).
- The cat stays asleep by default.
- Not tested on physical devices, Safari, Firefox or screen readers. The fur's mobile GPU cost has not been measured on real hardware.

## Plush Material Refinement 1.2 (2026-11-14)

**Diagnosis of the grain:**
- **Main cause: unfiltered procedural fur.** The fur shells used hard alpha-tested fibre dots over the whole body. At room distance each fibre cell was about 1.2 device pixels (about 250 px per unit against 210 cells per unit), so the fibres aliased into sparkle. MSAA does not fix alpha-tested interiors.
- **Second: noisy normal maps.** The plush, fur and knit normal maps carried per-texel white noise (±0.1 to 0.5 height), sampled without anisotropic filtering.
- **Third: fur on the beanie.** The beanie wore the same fur shells, which made the knit look like animal fur.
- **Ruled out:** the geometry is a clean SDF sculpt; shadow acne was already fixed with a normal bias; resolution and antialiasing (1 to 1.5× pixel ratio, MSAA) are fine.

**Fixes:**
- **Fur** (`FurShells.tsx`): now soft, alpha-blended fuzz that appears mainly at grazing angles, so the silhouette is soft and faces seen head-on stay smooth velvet. Fibres fade to their average coverage once smaller than about 2 px, so there is no sparkle.
- **Normal maps:** the per-texel noise is gone from the plush and fur maps and reduced on the knit. All maps use anisotropic filtering.
- **Base material:** velvet sheen, roughness 0.9 and lower specular, so there is no plastic shine.
- **Beanie:** knit only. Stitch geometry and the knit normal map define it, with no fibre shells.
- **Headphone cushions:** smooth padded plush instead of fleece.

**Variant comparison:** three presets on identical geometry and lighting.
- **A, soft:** no fuzz. The cleanest, but slightly fondant-like.
- **B, balanced:** a fine silhouette fuzz.
- **C, fluffy:** a stronger rim that reads as glow.

B was chosen. It matches the concept's soft, fuzzy-edged plush and keeps faces and markings clean. Only B remains in code (`character/plush.ts`). Evidence is in `docs/material-1.2/` (`variants-ABC-studio.jpg`, `variants-ABC-room390.jpg`).

**Performance** (1.1 → 1.2):

| | Draw calls | Triangles | Median frame | p95 frame |
|---|---|---|---|---|
| Desktop | 99 → 97 | 402k → 312k | 16.7 ms | 17.4 ms |
| 390 px | 85 → 83 | 331k → 241k | 16.7 ms | 17.5 ms |

- Scene ready in about 0.34 s locally, or 0.6 s with the CPU throttled 4×.
- The model file is unchanged (347 KB).

**Validation:**
- Lint, typecheck, all 40 tests and the production build pass.
- The full behaviour regression passes on the final production build.
- The no-WebGL fallback works, and nothing overflows at any of the eight test sizes.

**Remaining limitations:**
- The silhouette fuzz is an approximation (blended shells), not real fibres.
- The beanie knit is still finer than the concept's chunky cable stitch.
- Not tested on physical devices, Safari, Firefox or screen readers. Mobile GPU cost is measured only in desktop Chrome at phone size.

## MOMO Character Refinement 1.3: four-limb, octopus-inspired mascot (2026-11-14)

**Structure** (`character/momo.ts`):
- **Head:** a large rounded head (the dominant shape: 2.2 wide, a soft dome rather than a sphere) carries the face, beanie and headphones.
- **Body:** a compact body beneath it (1.44 wide, 1.24 deep) narrows gently below the head, with no waist. A low sitting mass gives a stable base.
- **Limbs:** exactly four short, soft, slightly down-curling tentacle-like limbs, with rounded ends and no joints, fingers or suckers.
  - Front pair: from the lower-front sides, reaching forward.
  - Rear pair: from the lower-rear sides, spreading sideways and back; their tips reach past the head's silhouette so they read from the front.
- **How limbs are built:** each limb's root is grown out of the body (no seams). Its tip is one shared baked mesh (`MomoLimb`) on its own pivot group (`LimbFrontLeft`, `LimbRearRight` and so on), so simple future limb motion only rotates those groups. Today the front pair lifts slightly for "surprised" and "excited".
- **Tests:** a test counts the protrusions in a radial profile at limb height and requires exactly four (2 front, 2 rear). It also checks the head's dominance, the compact body and the face placement.

**Accessories and material:** the beanie, headphones and face were refitted to the new head. Accessory removal and restoration are unchanged. The 1.2 plush material (variant B) is unchanged.

**Room:**
- MOMO sits slightly higher on the beanbag.
- The beanbag's side wings are lower and set further back, so the rear limbs rest visibly on the seat rather than being buried.
- The cat is unchanged (four feline legs, same pose and material).

**Evidence** (`docs/momo-octopus-1.3/`):
- `sheet-limbs.jpg`: front, 3/4, side, back and top views, with and without accessories.
- `sheet-pair.jpg`: MOMO with the cat, and in the bag.
- `room-*` and `state-*`: room layouts, dialogue and accessory states.
- `before-*`: the previous MOMO.

**Validation:**
- Lint, typecheck, all 40 tests and the production build pass.
- The full behaviour regression passes on the final production build.
- The no-WebGL fallback works, and nothing overflows at any of the eight test sizes.

**Performance:**
- Desktop: 101 draw calls (+4, since there are four limbs instead of two paws), 365k triangles, median frame 16.6 ms (p95 18.3).
- 390 px: 87 draw calls, 280k triangles, median frame 16.7 ms (p95 17.3).
- `characters.glb` is 347 KB (247 KB gzip). Scene ready in about 0.35 s locally, or 0.67 s with the CPU throttled 4×.

**Limitations:**
- In the room, the laptop covers MOMO's left front limb at desktop size.
- The rear limbs show only as stubs beside MOMO, with a slightly dark fabric hollow where the bag is carved around them.
- The beanie knit remains finer than the concept's.
- Not tested on physical devices, Safari, Firefox or screen readers.


## Mascot redesign: half-submerged ("半埋") — 2026-11-15

A redesign of the mascot itself, not another refinement pass of MOMO. The eight MOMO iterations of
2026-11-14 all reworked anatomy and materials and never changed the silhouette: a centred,
symmetric, upright ball. This phase starts from the silhouette instead.

**Concept.** The creature is sunk into a mound of fabric so that only the crown of its head, two
eye slits and a lopsided fabric line are above the surface. It has no skeleton, no neck, no legs
and no articulated limbs — it is one continuous boneless surface, wider than it is tall. Its one
mechanic is reluctance: a visitor can drag it up out of the nest, and the moment they let go it
sinks back. The mouth lives below the fabric line, so it exists only while the creature is held up.

**Not carried over from MOMO**, deliberately: the blush, the headphones, the tidy new knit beanie
and the symmetric seated pose. Each of those reads as "keeping up appearances", which is the
opposite of what `응` means.

### Files
- `character/sunken.ts` — the sculpt: crown, mass and a lower lobe on the viewer's left, smoothly
  united, with a flat cut at `SUNKEN_BASE` below which nothing is ever visible. `SUNKEN_SURFACE` is
  the body-frame fabric line; `SUNKEN_LIFT` is how far a visitor can pull.
- `character/nest.ts` — the mound in room coordinates: asymmetric slumps, radial creases, a broad
  shallow dish, and a socket carved from the creature's own body with a 0.055 gap for its sway. A
  front ridge piles fabric *between* the visitor and the creature's belly; without it the mound
  falls away in front and nothing reads as buried.
- `components/Sunken.tsx` — the controller. Drag tracking lives on the window, because the pointer
  leaves the small visible crown almost immediately. Release runs an underdamped spring
  (k 22, c 5.4, about 1.5 s with one settle); lift stretches the mass and the spring's velocity
  squashes it on the way down. `pinnedLift` freezes the lift for art review.
- `components/Nest.tsx` — the mesh, with a deformed-sphere fallback if the GLB fails.
- Bake specs for `SunkenBody` and `Nest` in `scripts/bake-characters.mts`; `SunkenBody` takes its
  ambient occlusion from the nest and the nest takes its contact occlusion from the creature.

### Review
Development only, at `/character-study`:

```
/character-study?studio=sunken&cam=tq          # resting: only the crown and the eyes
/character-study?studio=sunken&cam=tq&lift=.22 # half drawn out, the mouth appears
/character-study?studio=sunken&cam=tq&lift=.42 # fully drawn out
```

`cam` accepts `tq`, `front`, `side`, `back`, `face`, `low` and `top`, plus `az` / `el` / `r`.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**43/43**) and
`npm run build` pass. Three new tests assert that the mass is boneless, lopsided, wider than tall
and flat-based; that the eyes clear the fabric at rest while the mouth is hidden and is revealed at
full lift (by ray-marching the nest from the room camera); and that the nest sits flat on the floor
and keeps its socket. Rendered and inspected in Chrome at the three lift states above.

`characters.glb` is 542 KB (380 KB gzip) because it now carries **both** the retiring MOMO set and
the new one; the GLB budget in `tests/characters.test.ts` was raised to match and should be lowered
again once MOMO is removed. The main route is unchanged at 116 kB — the redesign is not in the room
yet.

### Not done
- **The room still renders MOMO.** The new creature exists only on the development study page.
  Swapping it in means re-anchoring the spatial speech, deciding what happens to the beanie and
  headphone dialogue categories (8 of the 48 entries), and re-framing the responsive camera.
- The 48 dialogue entries, the personality reducer and the escalation ladder are untouched.
- No accessories, so no `hatOff` / `hatOn` / `phonesOff` / `phonesOn` reactions for this character.
- The nest is large relative to the room's other props and has not been composed against the lamp,
  cat, laptop or window.
- Not tested on physical devices, Safari, Firefox or screen readers. The drag is mouse/touch
  pointer events only; there is no keyboard equivalent yet.

## The half-submerged mascot moves into the room — 2026-11-15

The room now renders the new creature and its nest. MOMO, the beanbag and their accessories stay in
the codebase and in `/character-study` only.

### What changed
- **`components/Scene.tsx`** renders `<Sunken/>` instead of `<Momo/>`; **`components/Room.tsx`**
  renders `<Nest/>` instead of `<Beanbag/>` and no longer drops a beanie or headphones on the floor.
- **No accessories.** The beanie and headphones are gone from the room, so the `hatOff`, `hatOn`,
  `phonesOff` and `phonesOn` categories — **16 of the 48 dialogue entries** — are now unreachable.
  They are deliberately left in `character/library.ts` and still handled by `personalityReducer`, so
  nothing had to be rewritten in five languages and the decision is reversible. The two Explore
  menu entries for them are removed.
- **A keyboard equivalent for the drag.** The drag is pointer-only, so the Explore menu gained
  "Pull eungg out of the nest", which raises the creature through `pullPulse` and lets the same
  spring take it back down.
- **`components/SpatialSpeech.tsx`** no longer hard-codes MOMO's face box. `offset`, `half` and
  `top` describe the speaking face per character; MOMO's old values are the defaults.
- **Naming.** The UI said "MOMO" in the heading, the room's aria-label and three buttons. The new
  creature has no name, so those now say "eungg". **This is a placeholder**, not a naming decision.
- **Framing** (`character/composition.ts`): the room is tighter (half-width 3.32 landscape, 1.52
  portrait, half-height 2.2) because the new creature is lower and smaller above the fabric. The
  portrait camera lift dropped from `.22` to `.12` — the half-submerged shape flattens badly from
  above. The cat moved right and forward (`1.95-.95c`, `1.2+.5c`) to clear the nest.

### The constraint worth knowing about
The nest's **front ridge** — the fabric piled between the visitor and the creature's belly — is what
buries the mouth. It competes for space with the cat, which slides inward and forward as the room
narrows. Thinning the ridge to clear the cat un-buries the mouth; the only mouth heights that stayed
buried under a thin ridge were so low they ruined the face. The settled values are
`ridge [0,.3,.78] r [.92,.88,.42]` with the cat moved forward, and `tests/characters.test.ts` locks
both ends: the mouth must be hidden at rest and visible at full lift, and the cat, books, mug and
laptop must all stay out of the nest at compact 0, 0.5 and 1. Change one and the other will fail.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**44/44**) and
`npm run build` pass. Main route unchanged at 116 kB; `characters.glb` is 517 KB (364 KB gzip),
still carrying both character sets.

Browser-checked against the dev server at 1280×880 and 390×844: no horizontal overflow, the Korean
reflex appears on the left and the localized follow-up on the right, tapping escalates, and the
Explore menu's pull raises the creature and lets it sink back. The props all clear the nest at both
widths.

### Not done
- **Nothing was done to the dialogue.** The escalation ladder, the 48 entries and the three-stage
  Korean → silence → localized rhythm are exactly as they were, including the 16 entries that can no
  longer be reached. The "reply shrinks as you keep poking" idea is not implemented.
- The creature has no name.
- On mobile the crown reads as a flat crescent rather than a dome, because the portrait camera still
  looks down on a shape that is mostly below the fabric.
- No production-build browser pass, no physical devices, Safari, Firefox or screen readers. The
  reduced-motion and WebGL-fallback branches were not re-checked after the swap.
- `characters.glb` still carries MOMO, the MOMO limb and the beanbag. Removing them once the
  redesign is approved should take it back under 300 KB; the test budgets would come down with it.

## Withdrawal: the reply shrinks, then stops — 2026-11-15

Escalation used to mean swapping which pool a line came from: `tap` → `repeat` → `excessive`, each
one still a full Korean reflex plus a localized follow-up. Poking harder got you the same amount of
attention in a different wording. Now it gets you less, and eventually nothing.

### The ladder
Driven by the existing click intensity (`clickIntensity`, one rung of decay per eight quiet
seconds), so no new state was added:

| intensity | what the visitor gets |
| ---: | --- |
| 0–2 | the Korean reflex **and** the localized follow-up |
| 3–5 | the reflex only — there is no follow-up any more |
| 6–9 | `…` |
| 10+ | nothing at all, and the body withdraws into the nest |

`withdrawal(intensity)` in `character/personality.ts` is the whole rule. `speechFor` applies it,
`phaseDelay` cuts an empty stage to 420 ms so silence does not read as a stall, and
`personalityMood` drops the lids to `sleepy` at the top rung — not angry, just done.

### The body does it too
At the top rung the creature sinks `SUNKEN_SINK` (0.2) into the nest: the crown drops and the fabric
rises to meet the eye slits. This is the inverse of the drag — a visitor can pull it out, and
poking it too much makes it pull itself back in. `components/Sunken.tsx` reads the decayed intensity
**per frame** (`intensityAt(clicks, now - activity)`) rather than from React state, so it sinks and
resurfaces smoothly with no timer and no re-renders. Left alone it is back up within a minute.

### What it does not do
Only being poked makes it withdraw. The cat, the laptop, the lamp, arrival, sleep and wake always
get their full line, however hard the visitor has been poking — `speechWithdrawal` checks the
category. A withdrawn creature that still mutters about the cat is the point.

### Also changed
`phaseDelay` is now the single source of truth for stage timing. `LivingRoom` used to hard-code
3.2 s for the follow-up and pass a blank state for the other stages; it now calls `phaseDelay(state)`
for both the timer and the speech animation, which also delivers the reading-time-based follow-up
duration listed as a Phase 1.4 suggestion (2.2–4.8 s by line length).

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**46/46**) and
`npm run build` pass. Main route unchanged at 116 kB. Two new tests assert that the reply never
grows back while the poking continues, that each rung produces exactly the expected halves, that an
empty stage is cut short, that the lids drop at the top rung, that the intensity decays back to
zero, and that the room's own objects keep both halves of their lines throughout.

Browser-checked at 1280×880 against the dev server: four pokes left the Korean reflex alone with no
follow-up, eight produced `…`, twelve produced silence with a visible sink and narrowed lids, and
after about fifty quiet seconds it had risen back to its resting height.

### Still open
- The 16 accessory entries remain unreachable (see the previous section). They are untouched.
- The creature still has no name; the UI says "eungg" as a placeholder.
- Rungs and thresholds (3 / 6 / 10, and `SUNKEN_SINK` 0.2) are a first pass, tuned by eye in one
  session. They are all pure constants in `character/personality.ts` and `character/sunken.ts`.
- No production-build browser pass, no physical devices, Safari, Firefox or screen readers. The
  live region still announces whatever `speechFor` returns, so at the top rung a screen-reader user
  gets silence too — that is intended, but it has not been checked with an actual screen reader.

## The accessory lines become drag lines — 2026-11-15

The 16 beanie/headphone entries had nothing left to react to once the half-submerged mascot moved
into the room without accessories. Meanwhile the one interaction that is genuinely new — dragging
the creature up out of the nest — had no voice of its own and fell through to a generic `tap`.
So the dead entries were replaced rather than deleted.

### Two events, not one
- **`pull`** (6 lines) — released after a real drag. `놔.` / "put me back. please.",
  `어어.` / "whoa. gravity.", `춥다.` / "it’s colder up here.", and so on.
- **`hold`** (4 lines) — still holding it up after 1.6 s. `아직?` / "you’re still holding.",
  `무거워.` / "i am heavier than i look."

A hold stands in for the line on release, so one long drag produces one line, not two. A press that
never moves and never reaches 1.6 s is still a plain tap.

The library is now **42 entries** (was 48): the four accessory categories are gone from
`Category`, from `Interaction` and from the mood map.

### A drag is a poke
`pull` feeds the same click intensity a tap does, so dragging repeatedly climbs the withdrawal
ladder exactly like poking repeatedly — pull it out often enough and it stops answering and sinks.
`hold` belongs to the drag that was already counted, so it adds no rung. Both are in the `poked`
set, so both shrink as the ladder climbs.

### Wiring
`components/Sunken.tsx` gained `onPull(kind)`, separate from `onObject`: the release decides
between a drag (`moved > .05`) and a tap, and a timer inside the drag effect fires the hold once.
`LivingRoom` maps it straight to `interact('pull')` / `interact('hold')`, and the Explore menu's
"Pull eungg out of the nest" now dispatches `pull` instead of a generic tap.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**46/46**) and
`npm run build` pass. The accessory test became a pull/hold test asserting that the two events pick
their own categories, that a drag feeds the intensity while a hold does not, and that repeated
dragging withdraws.

Browser-checked at 1280×880: a drag selected `pull-26` (`어어.` then "whoa. gravity.", also
announced in the live region), and a 2.4 s press selected `hold-31` (`아직?`). The hold was driven
by dispatching pointer events with `offsetX`/`offsetY` set, since React Three Fiber raycasts from
those and a plain synthetic event lands at the canvas corner.

### Still open
- The creature has no name; the UI says "eungg" as a placeholder.
- The new lines have not had a native-speaker pass, same caveat as the original 48.
- The 1.6 s hold threshold and the `.05` drag threshold are first-pass constants in
  `components/Sunken.tsx`.
- No production-build browser pass, no physical devices or touch hardware, no Safari, Firefox or
  screen readers.

## The mascot is named — 2026-11-15

**Eungi** (`응이`): the site's own `응` plus the Korean nickname suffix `이`, the way `바둑이` or
`순이` are formed. It keeps every bit of the brand and only turns an interjection into something
you can call by name. Pronounced roughly *ung-ee*.

Three other candidates were considered and dropped: leaving it unnamed (tightest conceptually, but
it gives the creature nothing to be called outside this page), `무 / Mu` (無 — the shared character
reads *mu* in Korean and Japanese, *wú* in Chinese, and carries the Zen non-answer, but it makes a
tired creature read as a profound one), and `멍 / Meong` (from `멍때리다`, to space out — the most
accurate, but `멍멍` is a dog's bark in Korean and English speakers cannot pronounce it).

### What changed
Eight strings, all of them chrome:
- `app/layout.tsx` — the page description, which still said MOMO.
- `components/Scene.tsx` — the WebGL fallback copy.
- `components/LivingRoom.tsx` — the screen-reader `h1`, the room's `aria-label`, and the four
  Explore-menu buttons (`Greet Eungi`, `Pull Eungi out of the nest`, `Let Eungi rest` /
  `Wake Eungi gently`).

**Deliberately not changed:** the `eungg.` brand lockup and its `응. whatever.` slogan, the page
title, the `eungg SDF bake` glTF generator string, and every `eungg-*` storage key. Renaming the
storage keys would silently reset every existing visitor's saved language, Still mode and dismissed
hint; the keys are namespaced to the site, not to the character.

The name appears nowhere a sighted visitor sees it until they open "Explore the room" — the `h1`
carrying it is screen-reader only. That is left as is: finding out what it is called by poking
around suits it.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**46/46**) and
`npm run build` pass. Browser-checked at 1280×880: the Explore menu reads the new labels and the
fallback copy is updated. No dialogue, geometry or behaviour changed.

## MOMO is retired from the baked asset — 2026-11-15

`characters.glb` carried both the retired mascot and the new one. With Eungi in the room and named,
the side-by-side comparison in the studio had no job left, so MOMO, its limb and the beanbag came
out of the bake.

**`characters.glb`: 517 KB → 320 KB (364 → 231 KB gzip).** Baked parts are now `CatBody`,
`CatHead`, `SunkenBody` and `Nest`, totalling 57,230 triangles. The main route went
from 116 kB to 115 kB — `Momo.tsx` and `Beanbag.tsx` were only ever reachable through the
development-only studio, so almost none of this was shipping to visitors anyway.

### Removed
- `character/momo.ts`, `character/beanbag.ts`, `components/Momo.tsx`, `components/Beanbag.tsx`.
- The `MomoBody`, `MomoLimb` and `Beanbag` bake specs, and the limb-tip ambient-occlusion helper
  they shared.
- Those three names from `BakedName` in `components/character/SculptedModel.tsx`.
- The `momo`, `eung` and `bag` studio subjects. `sunken`, `cat` and `pair` remain, and `pair` now
  places the cat where `catPlacement(0)` actually puts it (it had drifted when the cat moved to
  clear the nest).
- Five tests: the two MOMO anatomy tests, the beanbag support test, the MOMO/beanbag/cat
  intersection test, and the procedural-beanbag fallback test. The GLB test's node list and its
  size and triangle budgets came down with the asset. **41 tests, down from 46.**
- `Scene`'s `candidate`, `sculpted`, `hat` and `headphones` props, and the study page's toggles for
  them. All four existed to A/B MOMO and the older robot against each other; `candidate` and
  `sculpted` were already declared and never read.

### The retirement is reversible
The four deleted files are kept verbatim in [`docs/retired-momo-20261115/`](docs/retired-momo-20261115/),
with a `.txt` suffix so `tsconfig`'s `**/*.ts` / `**/*.tsx` include does not type-check them. That
folder is the **only** copy — this project has no Git metadata, and the checkpoint directory this
README refers to elsewhere (`../eungg-checkpoint-phase1.3-final-20261114-0905`) is not on disk.

### Found while doing this, not fixed
`components/Eung.tsx` — the Phase 1.2 robot — **is imported by nothing**. It is the only consumer
of `components/character/ExpressiveFace.tsx`, of `SculptedHead` / `SculptedBody` in
`SculptedModel.tsx` (which reference `EungHead` / `EungVisor` / `EungBody`, names that have never
been in the bake), and, together with the now-deleted `Momo.tsx`, of `components/Beanie.tsx`,
`components/Headphones.tsx` and `components/character/CharacterModel.tsx`. It is a second dead
layer, older than this one, and retiring it is its own job. `Beanie.tsx` and `Headphones.tsx` were
left in place only because it still imports them.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**41/41**) and
`npm run build` pass. `.next-dev` was deleted and the dev server restarted before checking the
browser, because webpack had cached the module graph from the moment the files were deleted but
`Studio.tsx` had not yet been rewritten.

Browser-checked at 1280×880 in a fresh tab: the room is unchanged, the console is clean, and
`characters.glb` is fetched once with a 200. `?studio=pair&cam=room` renders the mascot, the nest
and the cat at their real spacing.

## The Phase 1.2 robot is retired too — 2026-11-15

Retiring MOMO exposed an older dead layer underneath it. `components/Eung.tsx` was imported by
nothing, and it was the last thing holding up a whole chain of files. Sweeping the tree for modules
nobody imports turned up two more that belonged to the same generation.

### Removed
| file | why |
| --- | --- |
| `components/Eung.tsx` | imported by nothing |
| `components/character/ExpressiveFace.tsx` | only `Eung.tsx` |
| `components/character/CharacterModel.tsx` | only `Eung.tsx`, plus two tests |
| `character/eung.ts` | only `Eung.tsx` and a re-export |
| `components/Beanie.tsx`, `components/Headphones.tsx` | only `Eung.tsx`, once `Momo.tsx` was gone |
| `character/animation.ts` | imported by nothing: `eyeOpening` superseded by `blinkClosure` in `character/motion.ts`, and `assetContract` described `/models/eung.glb`, which was never produced |
| `components/Face.tsx` | imported by nothing: the Phase 1.1 face, superseded by `PlushFace.tsx` |

Also removed: `SculptedHead`, `SculptedBody`, the `FACE_LAYOUT` re-export and the `shellMaterial`,
`screenMaterial` and `plushMaterial` presets from `components/character/SculptedModel.tsx` — all of
them Eung-only — along with the `EungHead`, `EungVisor` and `EungBody` baked names. **Those three
names were never produced by the bake**, so that code path could only ever have rendered its
procedural fallback. `SculptedModel.tsx` is now five working lines: the GLB URL, the loader,
`BakedName`, `useBakedPart` and `BakedBoundary`.

`blinkAt` in `character/expressions.ts` went with `Face.tsx`, its last caller.

Two tests went with `CharacterModel.tsx` (the authored-surface and limb-surface tests).
**39 tests, down from 41.**

### Swept up at the same time
`character/state.ts` still carried a `hat` and a `phones` phase, a `HAT` and a `PHONES` event, their
`sequence` entries and their `transition` and `moodFor` branches. Those were residue from removing
the accessories earlier today and nothing referenced them, `tests/state.test.ts` included.

### What is left
`character/` is 15 modules and `components/` is 12 plus 5 under `components/character/`. The main
route is 115 kB.

The six deleted files plus `animation.ts` and `Face.tsx` are kept verbatim in
[`docs/retired-eung-20261115/`](docs/retired-eung-20261115/) with `.txt` suffixes, the same
arrangement as the MOMO retirement, and for the same reason: this project has no Git metadata.
`Beanie.tsx` and `Headphones.tsx` are worth knowing about in there — they are the authored knit
beanie and headphone geometry with their V-stitch and ribbed-cuff normal maps, should Eungi ever be
given something to wear.

### Still dead, deliberately left
`character/state.ts` exports `controller`, `moodFor`, `transition`, `initialState`, `speechSide`,
`CharacterState` and `CharacterEvent`, and **the only thing that uses any of them is
`tests/state.test.ts`**. The live path has used `personalityReducer` since Phase 1.0 and needs just
`Phase`, `Mood` and `sequence` from this file. It is production code kept alive solely by its own
test suite. Removing it means deciding to delete that test file, which is a call about coverage
rather than about dead code, so it was left alone.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**39/39**) and
`npm run build` pass. Browser-checked at 1280×880 in a fresh tab: the room is unchanged and the
console is clean. As with the MOMO retirement, the dev server's console showed stale
`Failed to read source code` errors in the tab that was open while the files were being deleted;
they are buffered history, not live state, and a new tab shows none.

## The Phase 1.0 controller is retired, and so is its test file — 2026-11-15

`character/state.ts` exported a state machine — `Event`, `transition`, `CharacterState`,
`CharacterEvent`, `initialState`, `controller`, `moodFor`, `speechSide` — that the live path
stopped using at Phase 1.0, when `personalityReducer` replaced it. The only thing keeping it
compiling was `tests/state.test.ts`. It is gone, and so is that file.

### Three of its nine tests were covering live code, and moved rather than died
`tests/state.test.ts` had grown into a grab-bag. Four tests exercised the retired controller
(`greeting completes in order`, `sleep interrupts greeting and tap wakes`, `stale sequence
callbacks…`, `rapid interactions cancel all older callbacks…`) and one tested a dead data table.
The rest did not belong to `state.ts` at all and were moved:

| test | moved to |
| --- | --- |
| eleven distinct expression poses and interruptible blending | `tests/personality.test.ts` |
| speech stays beside mouth and within responsive bounds | `tests/motion.test.ts` |
| narrow screens stack speech above the head | `tests/motion.test.ts` |

**33 tests, down from 39.** The six that went were all assertions about code that no longer exists.

### The Phase 0 dialogue table went with it
`character/dialogue.ts` also held a `dialogue` table — six lines per language, the original Phase 0
script, superseded by the 42 authored entries in `character/library.ts`. `tests/state.test.ts` was
the only thing importing it, so deleting that file would have left it orphaned. It was removed in
the same pass. `languages` and `Language` are live — they drive the language selector and every
`followup` lookup — and stay; `character/dialogue.ts` is now two lines.

### What `state.ts` is now
`Phase`, `Mood` and `sequence`. That is all `character/personality.ts` ever imported from it.

### An orphan sweep now comes back empty
Every module under `character/` and `components/` is imported by something. That was not true this
morning: the sweep is what turned up `character/animation.ts` and `components/Face.tsx` in the
previous pass.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**) and
`npm run build` pass. The main route is unchanged at 115 kB.

Browser-checked at 1280×880 in a fresh tab: no console errors, the room renders, and — since
`character/dialogue.ts` was edited — the language selector still offers all five languages and a
tap in Traditional Chinese produced `tap-5`'s follow-up, `有事，還是看看我醒著沒？`, correctly.

The retired source is in [`docs/retired-eung-20261115/`](docs/retired-eung-20261115/) alongside the
rest of the day's retirements: `state.ts.before-trim.txt`, `state.test.ts.txt` and
`dialogue.ts.before-trim.txt`.

## Full verification against the production build — 2026-11-15

Everything above was checked against `next dev`. This is the first pass over `npm run build` +
`npm run start -p 3003` since the mascot was replaced. `.claude/launch.json` gained an
`eungg-prod` entry for it.

### Results

| area | result |
| --- | --- |
| Layout at 1920, 1440, 1280, 1024, 768, 430, 390, 375, 360 | no horizontal overflow, no page scroll, canvas present at every width |
| Arrival | `rest → one-eye → hello (왔어?, left) → look (silent) → followup (oh. you're here., right) → recover → idle`, one speech slot at a time |
| Withdrawal ladder | 13 taps: 1–2 both halves, 3–5 Korean only (`응, 응.`, `또 눌렀네.`, `알았어.`), 6–9 `…`, 10+ nothing with `data-visible="false"` and a visibly sunk body |
| Drag | `pull-25`: `놔.` then "put me back. please." |
| Hold (2.1 s press) | `hold-31`: `아직?` then "you're still holding." |
| Withdrawn + hold | `hold-31` is selected but renders no text — the ladder suppresses it, as designed |
| Room objects | `cat-46`, `laptop-47`, `lamp-48`; the lamp flips `living-room` between `lamplit` and `moonlit` and the button label follows |
| Sleep / wake | `sleep-21` then `wake-17`; the menu label becomes "Wake Eungi gently" |
| Keyboard | Enter opens Explore, Escape closes it, focus returns to the summary; the two menus stay mutually exclusive |
| Persistence | language (JA), Still mode and the dismissed hint all survive a reload; the hint is replaced by "stay a little." |
| Still mode | dialogue still runs; `is-still` applied; `lang="ko"` on the reflex and `lang="ja"` on the follow-up and the live region |
| WebGL fallback | no canvas, `role="status"`, Explore menu and dialogue both work (checked on the dev server: `?noWebGL=1` is development-only) |
| Touch | `maxTouchPoints 5`, `pointer: coarse`, a `pointerType: "touch"` tap selects `tap-5` |
| Network | **every request same-origin.** Self-hosted fonts, `characters.glb` fetched once, two meshopt `blob:` workers, no external hosts |
| Console | no errors and no warnings |

### Performance (production, 1280×880, DPR 1.5)
68 draw calls, 195,662 rendered triangles, 57 geometries, 79 materials, 10 textures, 17 programs;
median frame 16.6 ms, p95 17.8 ms, 1 React commit while sampling. Draw calls are down from the 87
measured before the redesign. Frames are vsync-bound at about 60 Hz on this Mac, so this is not an
FPS claim for other hardware.

**Idle, 40 s:** every resource count identical (68 / 57 / 79 / 10 / 17), heap 16.2 → 16.4 MB. That
is GC noise, not a leak assessment.

### One small finding
The console carries five `log`-level lines from the text renderer parsing the self-hosted TTFs
(`unsupported GPOS table LookupType 5 format 1`, `unsupported GSUB table LookupType 6 format 2`).
They are informational, they do not affect rendering, and they are not new — but they are noise in
a production console.

### Not verified, and why
- **OS `prefers-reduced-motion`** — the browser tooling here cannot emulate the media feature. Still
  mode shares the same suppression path and was verified; the OS branch was not exercised.
- **A real screen reader** — the live region's text and `lang` attributes were checked, the
  announcement itself was not.
- **Safari and Firefox** — only this Chromium pane was available.
- **Physical devices and real touch hardware** — touch was emulated.
- **Long soaks** — the idle check was 40 seconds.

## Mobile framing, and the room becomes an overcast afternoon — 2026-11-15

### Why the mascot looked flat on a phone, which was not what I assumed
The camera is not looking down. `roomFraming` produces an elevation of **7.7–8.0° at every width**,
phone included. What flattens the creature is arithmetic:

> how wide it reads against how tall  =  (its own 3.5 : 1 aspect) / (the viewport's aspect)

Desktop (1.45) gives 2.4×. A phone (0.46) gives **7.5×**. That ratio is independent of camera
distance — moving the camera scales width and height together — so no amount of framing fixes it.
The only lever is showing more of the creature.

- `SUNKEN_RISE` (0.15), scaled by `compactComposition`, lifts it further out of the nest on narrow
  screens. **Capped at 0.15:** at 0.20 the mouth clears the nest's front ridge from every framed
  camera, which would give away the reward for dragging it out.
- Portrait framing tightened (`halfWidth` 3.32 − 2.12·portrait, was −1.8), so the nest crops at the
  sides — which reads correctly as the pile continuing past the frame.

Phone result: the creature goes from 63% → 79% of the frame width and **8.4% → 13% of its height**,
and the ratio from 7.5× to 5.9×. Desktop is untouched.

The occlusion test was rewritten while fixing this, because it had a real flaw: it used the
Canvas's *initial* camera, which `Framing` immediately overrides. It now builds the camera from
`roomFraming` and runs over desktop, tablet and phone, asserting at each that the eyes clear the
fabric, the mouth does not, and a full drag reveals it — at that layout's rise.

### The room
The old room belonged to someone with a life: a shelf of arranged books, two plants, trailing ivy,
an open laptop, a task lamp burning at night. The only object that was ever on-concept was the
sticky note.

**Night with a warm lamp says "I chose to stay up." An overcast afternoon says "it is three
o'clock and I have done nothing."** The second one is what `응` means, so the time of day changed.

- **Light** (`Scene.tsx`): the amber/violet two-light rig is gone. One soft neutral key from the
  window side, a raised hemisphere, and the lamp reduced to a hint. `LampSpot` dropped from
  intensity 26 to 9 **and no longer casts a shadow** — flat light has none, and the `ContactShadows`
  plane already grounds everything. The lamp still toggles; it now reads as a light left on from
  the night before rather than one switched on to work by.
- **Window** (`Atmosphere.tsx`): the night skyline canvas — stars, two layers of silhouettes, lit
  windows, bokeh — is replaced by flat air, a haze band, rooftops only a few percent darker than
  the sky, and one bare branch. Nothing is in leaf and nobody is looking.
- **Environment map**: near-uniform grey instead of violet-to-amber, `environmentIntensity` .45 → .7.
- **Removed**: the shelf, its three books, the shelf plant, and `components/Vines.tsx`.
- **Desaturated**: foliage, window frame, books, lamp, mug interior. The note keeps its yellow and is
  now the most saturated thing in the room, which is correct — it is the only object that matters.

### Two things the swap forced, that are worth recording
**The UI went unreadable.** Every piece of chrome was white with a dark shadow, tuned for a dark
violet room. On a pale room it vanished. `app/globals.css` now uses dark ink (`#453f46`, `#564e57`)
with a light halo, and the floating speech went from white-on-dark to `#3b353d` with a white glow.
A page background and a `.moonlit` state came with it.

**The first version had no dark value anywhere.** Wall, floor, nest, creature and cat all landed in
one narrow band and the image read as milky. The laptop — the largest foreground mass — became the
anchor at `#6b666e`, and the nest and floor each dropped a step. Flat light still needs a value
range; it just cannot get one from a shadow.

### The note keeps score
`later.` → `still later.` → `tomorrow.`, driven by the same `withdrawal` level the mascot uses, and
**monotonic within a visit**: the body resurfaces when it is left alone, the note does not. You do
not un-write it.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**) and
`npm run build` pass; the main route is unchanged at 115 kB. Browser-checked at 1280×880 and
390×844: no horizontal overflow, the chrome is legible against the pale room, the mascot reads as a
dome rather than a crescent on the phone, and nine taps degraded the note to `tomorrow.` while the
creature sank.

### Not done, deliberately
The new props from the design discussion — a draggable curtain, a floor fan, a face-down phone —
are **not** in this pass. The light was the expensive assumption and it needed proving on its own
before any new geometry was built on top of it. Each new prop also costs six strings in five
languages, and the 42 existing entries still have no native-speaker review.

## Three new props — 2026-11-15

The design discussion named a curtain, a floor fan and a face-down phone. Two of those were built;
the curtain was replaced, for a reason worth recording.

### Why the curtain was dropped
The phone viewport frames about **2.4 world units of width**, and the window sits at x −3.8…−1.6.
It is not on screen at all on a phone, so a draggable curtain would have been a desktop-only verb.
Its effect — dimming the room — also duplicates the lamp, which is already a global light toggle.

**The mug took its place.** It was already in the room, it is visible on a phone, it needs no new
geometry, and "the cup that has been there too long" is exactly the kind of object this room is
supposed to be made of. Converting decoration into interaction was the stated principle; the
curtain would have been adding a noun instead.

### What the three do
| prop | verb | what it acts on |
| --- | --- | --- |
| floor fan | toggle | **Eungi** — it settles 0.05 lower while the fan is on, and the guard spins |
| phone | turn over | **itself, then undoes it** — the screen lights, and after 4.2 s it flips back face down |
| mug | pick up | a line only; it is the one that costs no geometry |

The phone's flip-back deliberately shares the grammar of the drag: a visitor changes something and
it returns to how it was on its own. The fan is the only prop whose effect lands on the character,
which was the test for whether a prop earns its place.

**Placement was the hard part, not the modelling.** The phone had to sit somewhere inside *both*
frustums; `(0.55, 1.1)` on the nest's front ridge is 4.1° off-axis horizontally on a phone against
a 9.0° limit, where the floor in front of the nest is below the bottom edge and the nest's right
slope is outside the side. The fan is desktop-visible only, like the lamp, and reachable from the
Explore menu everywhere.

### Dialogue
Six new entries, two per prop, so trying one twice does not repeat — `fan`, `phone` and `mug`
categories with `confused`, `side-eye` and `resting` moods. **The library is 48 entries again**
(it was 42), and the Explore menu now has nine items.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**) and
`npm run build` pass; the main route is 116 kB (from 115). Browser-checked at 1280×884 and 390×844:
each prop selects its own category (`mug-53` 식었어., `fan-49` 바람., `phone-51` 어.), the fan's
label flips, the phone lights and returns to face down on its own, and the phone is visible on the
narrow layout. No horizontal overflow at either width.

### Still open
The 48 entries — including these six and the ten drag lines — have had no native-speaker review.
The console still carries the five font-parser `log` lines. Safari, Firefox, physical devices and a
real screen reader remain unchecked.

## The laptop opens and shuts — 2026-11-15

The laptop was the weakest prop in the room: a tap pulsed its keyboard light and nothing else, an
effect contained entirely within the object. It is now a toggle with a visible state — the lid
swings down flat and the keyboard goes dark, and tapping again raises it.

### The two directions do not mean the same thing
Shutting a laptop is the correct thing to do with a laptop in this room, so it gets the closest
thing to approval this character has (`secretlyHappy`): `어, 잘했어.` / "good. that stays shut."
Opening one is a threat to do work, and is answered as such (`annoyed`): `왜 열어.` / "why would
you open that."

Both registers are still weary — that is the character — but giving the two directions opposite
values makes the toggle mean something instead of being a switch with one reaction. If the
intended reading was irritation in both directions, it is two string swaps in
`character/library.ts`.

### Changes
- `laptop` became **`laptopShut` and `laptopOpen`**, two entries each. The library is **51 entries**.
- `laptopPulse` (a counter) became `laptopOpen` (a boolean) through `LivingRoom` → `Scene` → `Room`.
  The lid damps between −0.2 rad and −1.42 rad; the keyboard strip is lit only while open.
- The Explore menu entry is now "Close the laptop" / "Open the laptop", with `aria-pressed`.
- `LivingRoom`'s gaze offset checked `category === 'laptop'`; it now matches both.

### Validation (2026-11-15)
`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**) and
`npm run build` pass. Browser-checked at 1280×882: closing selected `laptopShut-47`
(`어, 잘했어.` → 很好。就這麼關著。) and the lid lay flat with the keyboard dark; opening selected
`laptopOpen-56` (`왜 열어.` → 你幹嘛要打開它。); the menu label and `aria-pressed` follow the state.

### Decided: it starts open
The room does read more clearly with the lid down — it is a tall block in the foreground — and
starting closed would have made a visitor's first laptop tap the one that opens it, and gets the
annoyed line. **Starting open was chosen anyway**, so the default room is the one the feature was
described from and the first tap is the approving half. Not revisited; changing it later is
`useState(true)` → `useState(false)` in `LivingRoom`.

## Production verification after the room redesign — 2026-11-15

The previous production pass predated the overcast room, the pale-chrome CSS, the four new or
changed props and the narrow-screen rise, so none of its conclusions covered the current build.
This one does. `npm run build` + `npm run start -p 3003`, BUILD_ID `ea-srH64n7KAHH7zn_fHk`.

### Results
| area | result |
| --- | --- |
| Layout at 1920, 1440, 768, 390, 360 | no horizontal overflow, no page scroll at any width |
| Chrome contrast | the dark ink shipped: brand `#453f46`, slogan/hint/menu `#564e57`, speech `#3b353d` on page `#b9b1b2` — **4.87:1** for the brand and **5.67:1** for the speech, both over AA |
| Arrival | `rest → one-eye → hello (왔어?) → look → followup (oh. you're here.) → recover → idle` |
| Withdrawal ladder | 12 taps: 1–2 both halves, 3–5 Korean only, 6–9 `…`, 10+ nothing with `data-visible="false"` and a visibly sunk body |
| The note | `later.` → `still later.` (intensity 3) → `tomorrow.` (intensity 6), rendered on the sticky note |
| Seven props | `cat-46`, `laptopShut-47`, `laptopOpen-56`, `fan-49`/`fan-50`, `phone-51`, `mug-53`, `lamp-48`; the lamp flips `lamplit`/`moonlit` and the fan and laptop labels follow their state |
| Drag / hold | `pull-25` 놔. and `hold-31` 아직? |
| Keyboard | Enter opens Explore, Escape closes it, focus returns to the summary |
| Persistence | Korean, Still mode and the dismissed hint all survived a reload; in Korean both halves are Korean, with `lang="ko"` on the visible line and the live region |
| WebGL fallback | no canvas, `role="status"`, **all nine menu items present**, and the fan, phone and laptop toggle all work there with their labels updating |
| Network | **zero external resources** — checked programmatically from `performance.getEntriesByType('resource')`, not by reading the list. Self-hosted fonts, `characters.glb` fetched once, two meshopt `blob:` workers |
| Console | no errors, no warnings |

### Performance (production, 1280×880, DPR 1.5)
**54 draw calls**, 160,560 rendered triangles, 59 geometries, 68 materials, 9 textures, 16 programs;
median frame 16.7 ms, p95 17.6 ms.

Draw calls have come down twice over this redesign: **87 → 68 → 54**, from retiring MOMO, then from
removing the shelf, its books, the ivy and the shadow-casting lamp. Frames are vsync-bound at about
60 Hz on this Mac, so this is not an FPS claim for other hardware.

**Idle, 50 s:** every resource count identical (54 / 59 / 68 / 9 / 16), heap 18.4 → 21.4 MB, which is
GC noise rather than a leak assessment.

### One finding, and it is by design
Toggling the fan three times inside a minute gives `fan-49`, `fan-50`, then **the fallback, then
silence**. Each pool entry has a 60-second cooldown, so a two-entry category is exhausted after two
uses and the fallback (also on a 60-second cooldown) covers the third. This is the documented
"exhausted pools stay silent" behaviour and it is consistent with the withdrawal ladder — but
**toggles hit it fastest**, because flipping something on and off twice is a natural thing to do.
`fan`, `laptopShut`, `laptopOpen`, `phone` and `mug` all have two entries; `cat` and `lamp` have one.

### Not verified, and why
- **OS `prefers-reduced-motion`** — this browser tooling cannot emulate the media feature. Still
  mode shares the suppression path and was verified; the OS branch was not exercised.
- **A real screen reader** — the live region's text and `lang` attributes were checked, the
  announcement itself was not.
- **Safari and Firefox**, **physical devices and real touch hardware**, and **long soaks** — the
  idle check was 50 seconds.

## Deeper pools for the things you can flip — 2026-11-15

The production pass found that toggling the fan three times inside a minute ran its two-line pool
dry and fell through to the fallback, then to silence. Every entry carries a 60-second cooldown, so
a pool's depth *is* how many times a visitor can use it in a minute — and toggles reach the bottom
fastest, because turning something on and off twice is an ordinary thing to do.

**Eleven entries added. The library is 62.**

| category | was | now |
| --- | ---: | ---: |
| `lamp` | 1 | **4** |
| `fan` | 2 | **4** |
| `cat` | 1 | 3 |
| `laptopShut` / `laptopOpen` | 2 / 2 | 3 / 3 |
| `phone` | 2 | 3 |
| `mug` | 2 | 3 |

The two single-entry categories were the worst off: the lamp — the room's best prop, with a global
effect — fell back on its *second* flip. It now has four.

The laptop is the one category pair that alternates, so flipping it cycles `laptopShut` and
`laptopOpen` in turn: three each means **six lines across three full open/close cycles**.

### Verified on the production build
Rebuilt and re-served at :3003. Five consecutive fan flips: `또.` → `시끄러.` → `바람.` → `됐어.`
→ fallback — **four own lines, up from two**. Seven consecutive laptop flips: `어, 잘했어.` →
`왜 열어.` → `그래.` → `하지 마.` → `닫혔다.` → `또 열었어.` → fallback.

`npm run lint`, `npm run typecheck`, `node --import tsx --test tests/*.test.ts` (**33/33**) and
`npm run build` pass. The main route is 118 kB, up from 117 — eleven entries in six languages.

### The ceiling is still there, on purpose
Past the pool the fallback answers once, and after that the creature is silent until the cooldowns
expire. That is the same rule the withdrawal ladder runs on and it was not changed; the pools were
only made deep enough that ordinary use does not hit it. Going deeper is a content decision, not a
code one — the cooldown is `cooldownMs` per entry in `character/library.ts`.

### Still open
The 62 entries have had no native-speaker review. The console still carries the five font-parser
`log` lines. Safari, Firefox, physical devices and a real screen reader remain unchecked, and the
OS `prefers-reduced-motion` branch cannot be emulated by this tooling.

## Next 16, and the fonts are subset — 2026-11-15

### Next 15 → 16 was not intentional
An `npm audit fix` in the terminal upgraded `next` from `^15.3.0` to `^16.4.6` — a major version —
and Next 16 then rewrote `tsconfig.json`'s `jsx` from `preserve` to `react-jsx` during its first
build. **The upgrade was kept**, after verifying: production build, 33/33 tests, lint, typecheck,
and the full interaction battery below all pass, with no console errors.

Two consequences to know about:
- **`eslint-config-next` is still 15.5.29** against `next` 16. Lint passes today; the versions
  should be brought in line.
- **Next 16's build output no longer prints the bundle-size table.** The "main route 118 kB" figure
  tracked through this README has no equivalent in the new output.

The audit finding that started it is minor and dev-only: exactly one vulnerable copy,
`minimatch@10.2.6` under `@typescript-eslint/typescript-estree` via `eslint-config-next`. Every
other copy is `minimatch@3.1.5`, outside the affected 7.0.0–11.0.0 range. It is a ReDoS in glob
matching that runs only during `npm run lint`, over this repository's own source, and it is a
devDependency — the shipped `dependencies` are drei, fiber, next, react, react-dom and three.
`npm audit fix` loops because the patched minimatch is outside the range `typescript-estree`
allows, so npm cannot swap it without a major bump of the ESLint toolchain.

### Fonts: 331 kB → 18.5 kB
The three self-hosted faces carried ~1050 glyphs each. Measured against the live page — walking the
DOM, skipping `<script>` and the dev panel, and adding the strings troika renders in 3D — the site
actually draws **44 distinct Latin characters**. The remaining 14 on-screen characters (`☷` and the
CJK/Hangul in the language selector and the slogan) already fall through to system faces.

A third of every file was a `GPOS` table (33 kB each, 99 kB in total) that a page with no kerning
needs, and it was also the source of troika's `unsupported GPOS/GSUB table LookupType` log lines.

| file | before | after |
| --- | ---: | ---: |
| `nunito-900.ttf` | 122.4 kB, 1050 glyphs | **4.3 kB, 28 glyphs** |
| `nunito-sans-400.ttf` | 104.2 kB, 1052 glyphs | **9.4 kB, 106 glyphs** |
| `nunito-sans-600.ttf` | 104.3 kB, 1052 glyphs | **4.8 kB, 41 glyphs** |
| total | 331.0 kB | **18.5 kB — 94 % smaller** |

`scripts/subset-fonts.mts` (`npm run subset:fonts`) uses `subset-font`, a WASM build of HarfBuzz,
as an offline devDependency alongside `meshoptimizer`. It passes `keepFeatures: []` and
`dropTables: ['GPOS','GSUB']` to strip layout entirely, and `noHinting`; glyph names go with the
default `post` handling. **The originals live in `fonts-src/`**, outside `public/` so they are never
served, and that folder is the only copy — see its README for when to regenerate.

**The console log lines are gone.** Verified in a fresh tab, which matters: a tab that has been
through several navigations keeps the old lines in its buffer and will show them even after they
stop being produced. That mistake cost time twice in this session.

### Full production verification on Next 16 + subset fonts
`npm run build` + `npm run start -p 3003`, BUILD_ID `VmsDn5CSw7nmD446cjc7b`.

| area | result |
| --- | --- |
| Layout at 1920, 1280, 768, 390, 360 | no horizontal overflow, no page scroll |
| Arrival | `rest → one-eye → hello (왔어?) → look → followup (oh. you're here.) → recover → idle` |
| Withdrawal ladder | 12 taps: 1–2 both halves, 3–5 Korean only, 6–9 `…`, 10+ nothing |
| The note | reached `tomorrow.` at intensity 6, rendered through the subset 600 face |
| Drag / hold | `pull-25` 놔. → "put me back. please."; `hold-31` 아직? |
| Seven props | `cat-46`, `laptopShut-47`, `laptopOpen-56`, `fan-63`, `phone-67`, `mug-68`, `lamp-60` — the four new pool entries among them; the lamp flipped the room to `moonlit` |
| Keyboard | Enter opens Explore, Escape closes, focus returns, menus stay mutually exclusive |
| Persistence | Japanese, Still mode and the dismissed hint survived a reload; the Japanese follow-up rendered with `lang="ja"` **through the system fallback**, confirming subsetting did not break the other languages |
| WebGL fallback | no canvas, `role="status"`, all nine menu items, dialogue and the laptop label all work |
| Network | zero external resources, checked programmatically |
| Console | no errors, no warnings, **and no font-parser logs** |
| Idle, 40 s | resource counts identical (70 calls / 59 geometries / 68 materials / 9 textures / 16 programs) |

**Frame timing could not be measured.** The browser pane is backgrounded between tool calls in this
environment, so rAF throttles to about 1 fps and the profiler only ever sampled 2–7 frames. The
resource counts above are valid; the millisecond figures from this pass are not, and are therefore
not quoted. The draw-call count also differs from the previous pass (70 vs 54) with no geometry
change to explain it — most likely a different canvas backing size between the two samples, but it
was not run down.

### Still open
- `eslint-config-next` 15 against `next` 16.
- The 62 dialogue entries have had no native-speaker review.
- Safari, Firefox, physical devices and a real screen reader remain unchecked, and OS
  `prefers-reduced-motion` cannot be emulated by this tooling.

## Memory and time — 2026-11-19

Eungi felt like "just a lump of dough": every visit started from zero. It now remembers, and the
room keeps the visitor's own clock. Two axes run in opposite directions: **annoyance** (minutes; the
existing withdrawal ladder, goes cold the more you poke) and **familiarity** (days; only warms, and
only from coming back on different days and staying quiet — clicks never count).

### What it remembers (`character/memory.ts`)
Stored in `localStorage` (`eungg-memory`) on the visitor's device only. A visit is a new browser
session; a reload is not a visit.

| Since last visit | What happens |
|---|---|
| first ever / next day | normal `arrival` greeting |
| same day | `again` line (rotates by visit count) |
| one day skipped | `missed` line |
| three days or more | no greeting — it has its back turned until touched, then `forgive` |

Familiarity (never shown as a number): 0 stranger → 1 two days → 2 four days + 10 quiet min → 3 a
week + 30 quiet min. Quiet time counts only while the tab is visible and nothing was touched for 15 s.
At level 1 it says one `inactive` line per visit if you stay; at 2–3 a gentler `fond` line, sooner
(60 s / 45 s), and it falls asleep sooner (sleep after 70 / 50 / 30 s of drowsiness).

### Local time (`character/clock.ts`)
Day 07–16, evening 17–20 and 05–06, night 21–04. Every part stays flat and overcast — only the amount
of light changes; at night the lamp becomes the main light, lit windows appear across the street and
the page chrome flips to light ink (`.night`). From 00:00 to 04:59 it is already asleep on arrival;
waking it then gives `nightWake` ("...지금?" / "still up? yeah. same."). In development `?hour=` overrides
the hour; the dev controls have "Forget me".

Deliberately not added: streaks, achievements, guilt for missed days, AI chat.

### Verified (dev server, 2026-11-19)
First visit → arrival; same-session clear → `again`; two-day gap → `missed` and familiarity 1;
five-day gap → turned away, tap → `forgive` and turns back; `?hour=3` → asleep on arrival, dark room,
tap → `nightWake`; `?hour=18` / `?hour=12` render evening / unchanged day; familiarity 3 → `fond` line
~45 s after the last input. 42/42 tests, production build and `tsc` clean; library is 77 entries.

### Still open
- The 15 new lines (77 total) have had no native-speaker review.
- Familiarity thresholds are first guesses; worth tuning after real visits.
- Memory is per browser: a new device or cleared storage is a stranger again (by design for now).
- `eslint-config-next` 15 against `next` 16; `npx eslint .` also lints `.cloudflare/output`.
