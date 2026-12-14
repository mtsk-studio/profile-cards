# Create an off-axis scene

Copy the block into a coding assistant and fill in the first line. A sketch or photo is optional. For a mechanical scene, attach [Gyro Bloom](Demo%201/gyro-bloom.html). For an illustrated banner, try [Meridian Drift](Demo%202/meridian-drift.html).

```text
My idea — [subject, setting, colors, motion, text and intended use]

Build an original, self-contained HTML scene that feels like a window
into a world behind the screen. Use my brief and any attached references.
If I have given no subject, offer three specific ideas and ask me to pick.
Otherwise choose sensible defaults and proceed through implementation.

Study the closest example and its projection code when accessible.
https://github.com/mtsk-studio/dimensional-cards
https://github.com/mtsk-studio/dimensional-cards/blob/main/TECHNIQUES.md
For Demo 1 inspiration only — https://github.com/MindDock/off-axis-demo

Choose the approach that fits my idea.
- Mechanical scene. Use WebGL 2 and GLSL. Model the silhouette and the
  moving parts as real meshes. Show how parts connect and move around
  their pivots. Use bevels, contact shadows and distinct surface finishes
  so the object reads clearly at card size.
- Illustrated banner. Reserve a fixed area for the title. Compose a
  foreground landmark, an original 3D subject and distant scenery in a
  clipped window. Cache the lettering and static artwork. Use depth,
  atmospheric color and restrained texture to separate the layers.
- If my idea combines both, explain the choice in one sentence and build it.
  Use original assets. Credit references and respect their licenses.

Keep the screen still while the eye moves.
- Default to a responsive 1440 x 370 composition and a 16-second loop.
  Adapt both to my brief. Use a scripted eye path without camera access.
- Put the aperture at z = 0, the eye at (x,y,d) with d positive and
  the scene behind the aperture. For half-width W, half-height H and
  near distance n, use these off-center projection bounds
  left = (-W-x)*n/d, right = (W-x)*n/d
  bottom = (-H-y)*n/d, top = (H-y)*n/d.
  Translate the view by (-x,-y,-d). Keep the view axes parallel to the
  screen. A software renderer may use equivalent ray-plane projection.
- Verify that the four aperture corners stay fixed throughout the loop.
  Near and far landmarks should shift by different amounts. Keep the
  subject clear of the border and lettering at every extreme.
- Give the subject its own motion, distinct from the eye path. Drive
  both from elapsed time with periodic functions. Expose renderAt(seconds)
  for reproducible captures. Make the pose and velocity continuous at wrap.

Deliver and verify.
- Return a complete HTML file with inline CSS, JavaScript and assets.
  It must open locally without a server or external downloads. Include
  an accessible description, a reduced-motion still and a useful fallback
  if the graphics context is unavailable or lost.
- Target 60 FPS standalone and 30 FPS embedded. Cache geometry and artwork, reuse render targets, cap
  device pixel ratio and pause when hidden or off screen. Reduce internal
  resolution only after sustained load. Keep capture quality independent.
- Render at desktop and phone widths. Compare 0, 4, 8, 12 and 16 seconds
  for the default loop. Check the last-to-first transition, clipping,
  legibility, resize, pause and resume. Fix defects and repeat the tests.
- For a GitHub profile, also export an animated WebP or AVIF with WebP
  fallback. Preserve any requested transparent corners. Check the decoded
  frames, duration and file size. Keep the standalone HTML as the master.
- Supply the files and actual previews when possible. State which checks
  ran and what remains untested. Never fabricate performance figures.
```
