# Phase 1.3: visual gap assessment and plan

References: the approved concept artwork (primary) and the Phase 1.2 production build (engineering baseline). Gemini's audit and Character Bible v0.2 were not provided in this session, so no details were taken from them.

## Already correct before 1.3
- Room layout: window and books left, laptop front, EUNG centre, shelf and plant, "later." note, lamp, cat in the foreground.
- Palette: cream, lavender and mustard.
- Character: heavy-lidded default eyes; Phase 1.2 folded arms.
- Interaction: removable accessories; Korean-first spatial dialogue.

## Differences, ranked
1. **Framing.** The scene was a masked strip between header, intro copy and footer; the artwork is full-bleed.
2. **Lighting.** Uniform pink-purple; the artwork has a warm amber lamp pool against cool violet window light.
3. **Beanbag and posture.** Four separate cushions and a fairly upright EUNG; the artwork has one large soft mound with a tall backrest, and EUNG sinks back into it.
4. **Window.** Flat blue with 24 light meshes; the artwork shows silhouettes and bokeh.
5. **Details.** The beanie is warmer and slouchier in the artwork, and the upper lids are heavier.

## Engineering risks
- **Full-viewport aspect ratios:** they change camera framing and the speech-bubble layout.
- **Posture:** low risk; the speech anchor and accessory hit targets are children of the head pivot.
- **Extra lights:** they raise cost, so all new lights are non-shadow-casting.

## Passes
A. Full viewport, floating UI, responsive camera. B. Eyelids, recline, beanbag, beanie. C. Lamp spot, window light, glow pools, skyline texture, plant greens. D. Speech stacking on narrow screens, regression, performance, documentation.
