# Profile Cards techniques

Use this guide to build an original animated card. The [catalog](README.md#card-catalog) lists all 25 examples and their controls. Start with the [copyable prompt](README.md#create-with-ai) to work with a coding assistant.

## Choose the rendering approach

| If the idea depends on… | Start here | First test |
| --- | --- | --- |
| A machine seen through a fixed opening | [1 · Mechanical](#1-mechanical) | The frame stays fixed while different depths move. |
| A scene beside typeset copy | [2 · Illustrated](#2-illustrated) | Moving scenery never paints over the title. |
| A surface that visitors can touch | [3 · Mercury](#3-mercury) | The effect follows a finger, then recovers cleanly. |
| Looking between layers or handling objects | [4 · Paper Kyoto](#4-paper-kyoto) | A near object reveals a farther one as the eye moves. |
| Lensing, a planet, glowing gas or a portal | [5 · Cosmic Rift](#5-cosmic-rift) | The silhouette and depth still read with glow disabled. |
| A different idea or a hybrid | [Combine techniques](#combine-techniques) | One camera and one input model explain the scene. |

**For a coding assistant.** Read the brief, compare the five families and ask the user to choose before building. Open the closest linked HTML file. Search for the function names below, then trace one frame from initialization through input, update and drawing. For Paper Kyoto, start at the final application script after the bundled library. If a file is unavailable, name the gap and ask for that file. Distinguish what you inspected from what you ran.

Decide what must remain legible in a still, what moves on its own, what a gesture changes and where the result will run. Sketch the resting pose and the most extreme pose at the smallest display size. Use the card's actual display rectangle for projection and picking.

[Input and embedding](#input-and-embedding) · [Performance](#performance-and-recovery) · [Export](#capture-and-publish) · [Repository layout](#repository-layout) · [Verification](#verification)

## 1. Mechanical

[Open the chamber](https://mtsk-studio.github.io/profile-cards/#demo1). The mechanical cards use WebGL 2, procedural geometry and a scripted eye path. A fixed aperture anchors the room while the assembly moves independently. No camera permission is needed.

| Source | Read first | Technique to transfer |
| --- | --- | --- |
| [Monolith Relay](Demo%201/monolith-relay.html) | `blade`, `vanePack`, `core` | Build opposing banks around a central opening. Keep the brightest part of the core visible between successive blades. |
| [Gyro Bloom](Demo%201/gyro-bloom.html) | `petal`, `yoke`, `pose`, `assembly` | Sweep a curved profile along each blade. Put its hinge at the mounting point and stagger the two tiers so the crystal stays visible. |
| [Astra Axis](Demo%201/astra-axis.html) | `makeMachine`, `bearings`, `windowCamera` | Compose the spindle transform inside the gimbal transform. Use visible bearings to explain each axis. |
| [Tesseract Forge](Demo%201/tesseract-forge-blue.html) | `beam`, `cubeFrame`, `gem` | Give the rails bright bevels and recessed channels. Check the swept radius of each nested frame before choosing its size. |
| [Helix Drive](Demo%201/helix-drive.html) | `makeMachine`, `ring`, `draw` | Reuse the carrier transform for the inner assembly and spindle. Their opposite rotations complete two and three turns per cycle. |

### Fixed-window projection

Place the aperture at `z = 0`, centered on the origin. Its half-extents are `W, H`. The eye is `(ex, ey, d)` with `d > 0`. Place the subject behind the aperture at negative z. Given near distance `n > 0`, construct an asymmetric frustum with these planes.

```text
left   = n * (-W - ex) / d       right = n * (W - ex) / d
bottom = n * (-H - ey) / d       top   = n * (H - ey) / d
view   = translate(-ex, -ey, -d)
```

Keep the camera axes parallel to the window. Choose a far plane beyond the back wall. For a point P, intersect the line from eye to point with the aperture using `s = d / (d - P.z)` and `hit = eye.xy + s * (P.xy - eye.xy)`. Divide by `(W,H)` to obtain normalized device coordinates. Map y upward in the projection and invert it once for a top-left canvas origin.

**Debug the camera before materials.** Project all four corners at several eye positions. They must stay at `(±1, ±1)`. Place two markers at different depths and move the eye sideways. If the frame drifts, check the sign of the view translation and remove any extra look-at rotation. See `eyeAt` and `windowCamera` in Gyro Bloom.

### Assembly, lighting and loops

- Build meshes once in local space. Compose parent, pivot, local rotation and inverse pivot in that order for a part authored away from its hinge. Preserve distinct normals and finishes when indexing adjacent faces. Reuse matrices and vertex arrays.
- Use thin filtered grid lines and reflected light panels to separate polished edges. Compare Gyro Bloom's `blocked`, `contact` and `haze` with Monolith Relay's `reflectedGrid`. Inspect contact shadows before increasing bloom.
- Use elapsed seconds and `phase = 2π × ((seconds mod T) / T)`. Integer harmonics make position and velocity continuous. Give the eye and the mechanism different amplitudes and phases. The ten Mechanical and Illustrated examples use `T = 16`.
- Bound the entire moving assembly, including screws and blade tips. A rigid part stays inside its pivot-centered bounding sphere. Articulated parts also need clearance for the travel of the pivot. Inspect extreme poses, the front plane and projected image edges.

## 2. Illustrated

[Open the illustrated collection](https://mtsk-studio.github.io/profile-cards/#demo2). The 1440 × 370 composition combines fixed Canvas 2D lettering with a clipped moving world. Start at `primeCard` and `paint`. Follow the list passed to `geometry` to distinguish scenery, subject and foreground. The variable `ship` can hold a train or observatory.

| Source | Construction | Detail worth reusing |
| --- | --- | --- |
| [Meridian Drift](Demo%202/meridian-drift.html) | `hull`, `fin`, `ridge`, `propMatrix` | Render a distant escort from the same model. Change its scale, contrast and depth. Attach the spinning screws to the moving hull. |
| [Bathyal Echo](Demo%202/bathyal-echo.html) | `lathe`, `ell`, `branch` | Set a glazed observation dome and a bright pressure hull against layered cool water. Use branches close to the eye for parallax. |
| [Copper Transit](Demo%202/copper-transit.html) | `panel`, `truss`, `paint` | Let the bridge establish scale. Keep the locomotive aligned to the rail while the landscape shifts in depth. |
| [Aster Archive](Demo%202/aster-archive.html) | `rod`, `panel`, `geometry` | Separate the dish, feed supports and thin solar panels in silhouette. Leave space between the satellite and its planetary backdrop. |
| [Tidal Courier](Demo%202/tidal-courier.html) | `tri`, `rod`, `paint` | Use separate sail faces, spars and fine rigging. A lighthouse gives the vessel a stable reference on shore. |

1. Draw the border, title, imprint and stationary paper once. Measure the title with the intended font and reserve its width before allocating the scene.
2. Save the 2D context, translate to the window, clip to its rectangle and draw an oversized sky. Allow enough overscan for the full eye path.
3. Project the world using the [fixed-window model](#fixed-window-projection). Use the same triangles, transforms and palette for WebGL and `drawSoftware`. Test the software path with WebGL disabled.
4. Restore the context and apply subtle grain. Keep grain stable between frames to avoid flicker and excessive encoded size. Compare the title area at opposite eye positions.

[Demo 2/index.html](Demo%202/index.html) is a local comparison page. Keep its five neighboring files together when using it.

## 3. Mercury

[Open the metal editor](https://mtsk-studio.github.io/profile-cards/#demo3). The consistent finish comes from the simulated studio in `studio` with broad bright panels, dark flags and warm and cool reflections. The surface representation changes with the interaction. Choose it before tuning silver, gold or rose copper.

| Source | Surface | Implementation path |
| --- | --- | --- |
| [Mercury Typography](Demo%203/01-mercury-typography.html) | Particles with a resting silhouette | `paintLabel` or `setLogo` → `makeText` → `typography` → `renderDrops`. Store home positions. Combine droplet density with the original relief map as particles settle so fine details return. |
| [Liquid Memory](Demo%203/02-liquid-memory.html) | Editable 3D volumes | `pick`, `updateDrag`, `release`, `rebuild`. Evaluate compact density kernels near the active lobes and build a surface-net mesh. Keep volume proportional to radius cubed. Fuse at the release site so a passing drag is reversible. |
| [Living Mirror](Demo%203/03-living-mirror.html) | Reflective wave field | `ripple` stores center, age and strength in a ring buffer of 14 waves. `waveStep` ages waves and damps the raised surface. Use the local slope to distort the reflection. |
| [Ferrofluid](Demo%203/04-ferrofluid.html) | Displaced triangle grid | `grid` creates indexed strips. The vertex shader uses `pitch` for spacing and the pointer for the peak cluster. Keep enough samples per peak at the tightest spacing. |
| [Mercury Rain](Demo%203/05-mercury-rain.html) | Moving beads and a collector | `takeDrop`, `collect`, `rainStep`, `letGo`. Sweep the whole drag segment for collisions. Stretch the loaded drop as it falls and shed small beads after release. |

**For text and logos.** Measure grapheme clusters and glyph bounds. Use the mask's visible bounds to center the artwork. Typography accumulates overlapping splats in a texture with additive blending, then shades a common surface. A spring pulls each displaced particle toward its home. Check the holes in O and B, a long name, a transparent silhouette and small internal details.

The [gallery editor](docs/gallery.js) limits text to 24 characters and accepts PNG, JPEG or WebP up to 10 MB. `importLogo` rasterizes the image locally and can remove a flat background. The component receives PNG data. The customized download stores the artwork, material, type and motion settings in the HTML. PNG draws the assembled shape on transparency. JPEG captures the scene within the card. See the [attribute reference](README.md#customize-mercury-typography).

**Check the host page.** A working standalone canvas can lose hover inside a covered frame. Inspect the element under the pointer. Keep the iframe interactive, its background transparent in bare mode and navigation separate from drag handling. The gallery's `mountBrand` and `bindLogoLink` preserve Mercury's 330 ms double-tap gesture while a single logo click returns home. A plain copy of the embed needs no gallery navigation code.

## 4. Paper Kyoto

[Open the paper dioramas](https://mtsk-studio.github.io/profile-cards/#demo4). Each file bundles Three.js r179 and its license. Search the final script for `atmosphere`, the scene builder, `aim`, `pickAt` and `renderFrame`. This camera changes position and look target. Use perspective, overlap and cast shadows to show the space between layers.

| Source | Scene builder | How to construct the response |
| --- | --- | --- |
| [Kyoto After Rain](Demo%204/01-kyoto-after-rain.html) | `rainStreet`, `makeRain`, `makeWater` | Keep roofs, curtains, lanterns and wet stone at distinct depths. Pick the lantern first. Send an unclaimed tap to the road plane for a ripple. |
| [The Thousand Gates](Demo%204/02-the-thousand-gates.html) | `gates`, `leafGeometry`, `breeze` | Build a seven-gate tile. Wrap travel by its full length and offset adjacent copies together. Couple a swipe to leaves and stillness to dusk. Inspect reverse travel at the wrap. |
| [Sakura in the Wind](Demo%204/03-sakura-in-the-wind.html) | `cherry`, `flowerPaper`, `sakura` | Keep attached blossoms on the branches. Use separate moving petals so a sweep can disturb the canopy and the ground. Project pond taps into the water plane to guide the koi. |
| [The Origami Sky](Demo%204/04-the-origami-sky.html) | `foldedBird`, `face`, `origami` | Keep a consistent vertex correspondence between flat paper and folded triangles. Vary the tint per face. Preserve the crane's position while it opens and closes. Let the sun move independently. |
| [Lanterns of the Floating City](Demo%204/05-lanterns-of-the-floating-city.html) | `river`, `floatLight`, `boat`, `burst` | Resolve a hit on a lantern before interpreting empty space. Distinguish sky taps, water taps and holds. Once a hold creates a lantern, consume that gesture to avoid a second action on release. |

### Building depth without losing the paper look

- **Block out the view.** Put a partly occluding shape near the camera, the interactive object in the middle and a landmark behind it. Move between both camera extremes. Make sure there is real scenery behind the foreground cutout. Reframe portrait views in `aim` and `resize`.
- **Batch by behavior.** Use `item` and `flush` for repeated shapes. For moving pieces, update the world matrices before packing instance transforms. In the busy scenes, inspect `batchMotion` and `gather`. Update instance counts and dirty flags together so hidden objects disappear.
- **Place the pointer in the right space.** `pickAt` projects candidates to the screen and accounts for aspect ratio. `ground` casts a ray through the camera into a horizontal plane. Use `locate` in the crane scene to drag along a chosen depth plane. Resize and zoom before testing a small target.
- **Reflect selectively.** `makeWater` uses a second camera and a 768 × 384 reflection target. Exclude the reflective surface from its own pass, project the texture onto the road or pond and perturb the sample with timed rings. A stale reflection after an input change is a reason to refresh the pass.

## 5. Cosmic Rift

[Open Event Horizon](https://mtsk-studio.github.io/profile-cards/#demo5). Start at `src.common`, the named scene shader and `render`. Then read `step` and the pointer handlers to see how the interaction changes the shader inputs. The cards use WebGL 2 with a built-in still for unavailable graphics.

| Source | Primary representation | Critical detail |
| --- | --- | --- |
| [Event Horizon](Demo%205/01-event-horizon.html) | `orbitTable`, `src.hole`, `plasma` | Precompute light paths, bend the background and composite repeated disk crossings. Keep the narrow ring distinct from the broad glow. |
| [Planetfall](Demo%205/02-planetfall.html) | `shards`, `crust`, `tear`, `drawRocks` | The gap between the two nearest cell distances defines cracks. Keep the crust pattern in planet coordinates. Match a missing patch to an independently moving rock. |
| [Stellar Nursery](Demo%205/03-stellar-nursery.html) | `src.dust`, `VOLUMETRIC`, `cloudMap` | March 32 jittered samples through layered 3D noise. Carry remaining light transmission in alpha. Composite smaller stars and foreground dust separately. Sweep to stir, hold to gather and release to ignite. |
| [The Rift](Demo%205/04-the-rift.html) | `drawTear`, `inkData`, `galaxy` | Store opening width in a 256-sample profile along the tear. Widen rows near the pointer. Require a stationary hold inside the opening before crossing so drawing cannot accidentally trigger travel. |
| [Orbital Silence](Demo%205/05-orbital-silence.html) | `band`, `populate`, `pickRock`, `projectRock` | Evaluate opacity by ring radius, including narrow gaps. Reuse that structure for shadows on the planet. Use instanced fragments close to the camera and project them for picking. |

### Event Horizon, pass by pass

1. **Build the lens once.** `orbitTable` tabulates inverse radius `u = Rs / r` across impact parameter and angle. The integration uses two half updates of the derivative around one position update, with four substeps per angular row. The 2048 × 256 two-channel table stores the orbit and a deflection value for escaping rays. Rebuild it when the graphics context returns.
2. **Construct the view.** Center coordinates in units of viewport height. Rotate the image plane, account for disk inclination and derive the impact parameter from distance to the center divided by scale. Guard normalization at the center and grazing angles. Verify a circular shadow in both wide and narrow frames.
3. **Separate light sources.** In the shader's units, the critical impact parameter is about 2.598. Outside it, deflect the star field using the table. Inside it, start with a dark background. Evaluate up to three disk crossings back to front, separated by π in orbit angle. Composite each sampled plasma color with its opacity. This creates the secondary arc.
4. **Animate the material.** `plasma` varies angular speed with radius, layers coarse and fine noise and biases apparent brightness across the disk. Drag changes orientation. A stationary hold raises pressure and accumulated energy. These are artistic controls over a rendering approximation.
5. **Keep the edge readable.** Scale the thin ring's minimum width with pixel size. Inspect the unblurred render, the bright regions and each glow buffer independently. If the center washes out, reduce the broad contribution before sharpening the ring.

### Shared light and detail passes

The main pass packs positive radiance with `c / (1 + c)`. The composition shader reconstructs it with a guarded denominator. The blur shader thresholds the first pass and samples along one axis at a time. The targets at one third and one tenth of the main dimensions separate near and far glow. Combine them before the final display mapping.

For a cloud scene, first render the expensive volume into a smaller target. Accumulate light front to back, attenuating later samples by the remaining transmission. Keep fine stars sharp in the final pass. For a planet scene, compare screen-space rock centers against the shader's projected planet after orbit, tilt and zoom. A discrepancy there makes a visually correct fragment impossible to grab.

## Combine techniques

Start with one scene, one camera and one owner for each gesture. Add a second technique only when it supports the subject. These are design examples for new work.

| Brief | Start with | Add | Failure to check |
| --- | --- | --- | --- |
| A clockwork eclipse | Mechanical window and moving iris | Event Horizon rendered into a texture behind the aperture | The iris must occlude the sky. Composite the sky glow before the foreground blades. |
| An illustrated harbor with lanterns | Illustrated title and clipped viewport | Paper Kyoto's hit testing and water rings | Subtract the viewport offset before casting rays. Clicking the printed title must leave the water still. |
| A liquid studio mark above a nebula | Mercury's glyph mask and spring motion | Stellar Nursery's cloud field at lower resolution | Keep the glyph coordinates independent of background drift. Check the smallest letter at the brightest point in the cloud. |

For a new direction, describe the effect in terms of **shape, material, movement and response**. For example, a frosted window needs a sharp underlying scene, a blurred version and a fading mask painted by touch. Test the mask on a simple pattern before adding scenery. Reuse the input and export checks below even if the renderer changes.

## Input and embedding

### Map the pointer to the displayed scene

Use the actual canvas bounds after layout. If the scene occupies only part of a canvas, use the visible subrectangle for that scene. CSS coordinates stay independent of device pixel ratio.

```js
function pointerPosition(event, canvas) {
  const r = canvas.getBoundingClientRect()
  if (!r.width || !r.height) return null
  const x = (event.clientX - r.left) / r.width
  const y = (event.clientY - r.top) / r.height
  return {
    uv: [x, 1 - y],
    ndc: [2 * x - 1, 1 - 2 * y],
    cosmic: [(x - 0.5) * r.width / r.height, 0.5 - y]
  }
}
```

Use normalized device coordinates for a Three.js ray. Cosmic Rift centers the origin and measures distances in viewport heights. Mercury Typography uses **half** the height as its unit, so multiply both `cosmic` coordinates by two for that convention. At the center, both `ndc` and `cosmic` should be (0, 0), and `uv` should be (0.5, 0.5). A circular brush should stay circular near either end of a wide card.

### Distinguish intent

1. On pointer down, remember the pointer ID, start time, position and target. Capture the pointer for a drag. Provide immediate local feedback even if a hold threshold has yet to pass.
2. Track the largest excursion from the starting point. Cancel a pending tap or hold when the gesture becomes a drag. A second finger changes the gesture to a pinch. Anchor zoom to the initial gap and guard against division by zero.
3. On release, apply one action. A cancelled pointer, lost capture or window blur must clear held objects and pending timers without committing a tap. Make cleanup safe to call twice.
4. Keep page scrolling available outside the interaction surface. Support touch without hover. Provide a keyboard route to important controls, a visible focus indicator, an accessible description and a meaningful still for reduced motion.

### Deliver the right artifact

| Destination | Deliver | Verify |
| --- | --- | --- |
| Offline | One HTML file with its resources inline | Open using `file://` with networking disabled. Test any fonts or image decodes before the first capture. |
| Website | A hosted HTML file in a titled iframe, or the [Mercury embed](README.md#customize-mercury-typography) | Use the [gallery ratios](README.md#use-a-card). Test on the receiving page with its real styles and embedding permissions. |
| GitHub README | A preview image linked to the live scene | Test the image, destination link and fallback separately. GitHub does not execute the card script in Markdown. |

### Mercury distribution

The [component source](tools/mercury-component.js) and [standalone scene](Demo%203/01-mercury-typography.html) build into [mercury.js](mercury.js). Each element owns one lazy iframe. Its `srcdoc` includes styles, shaders, particle simulation, input and a Canvas 2D fallback. Text is escaped as attribute data. Artwork is a locally prepared PNG. No gallery URL or follow-up scene request is needed. Transparent mode caches the settled density field, caps idle refresh and wakes on pointer input. The renderer suspends work offscreen.

The gallery loads [a copy of the bundle](docs/mercury.bundle.js) for the preview, header and downloads. It creates the Typography scene in memory. **Copy embed** uses the [public component](mercury.js) or a portable document, independently of the preview. The default CDN snippet pins a full commit and checks its SHA-384 digest. A local copy or a self-contained iframe removes the external delivery dependency.

**Responsive layout**

The iframe takes the component's width. A definite CSS height overrides its default `--mercury-ratio` of 3.5. Inside the frame the canvas covers the viewport. A resize observer updates its resolution, limits repeated glyph measurements during continuous resizing and refits the artwork at the final size. Pointer input uses the canvas bounds in CSS pixels.

The component and `MercuryCard.documentFor()` accept `layout`, `align`, `valign` and `padding`. The gallery uses the same options for all four embed formats. Automatic layout balances rows in narrow spaces. Vertical layout stacks grapheme clusters and skips spaces. For connected scripts, choose horizontal lettering to preserve joins. Padding uses a percentage of the shorter side, capped at 40% with a small minimum edge margin. The relief texture and the particle origins share a scale and offset. Logos stay upright and retain their aspect ratio.

Test width-only sizing, a parent with a fixed height, a live aspect ratio change, touch after resizing and two independently configured cards on the same page. See the [responsive examples](README.md#customize-mercury-typography).

**Scatter outside the card**

With `box="no"`, the Web Component draws escaped particles on a temporary canvas in the host document. The layer follows the visible bounds of `data-mercury-scope` or a surrounding section. With `box="viewport"` it uses the whole visible page. Input remains local to the Mercury surface. The outer layer ignores pointer input and disappears on return, dismissal or removal. Plain iframe exports stay within their own bounds.

Hover and drag share the spring positions with the outer layer, which clips out the card to avoid drawing particles twice. Bursts radiate from the input position. Both axes use the same units so the spray stays round in portrait and landscape layouts. Neighbouring droplets share a launch direction, with variations in mass, depth and drag. Gravity bends the paths and a staggered return draws the droplets back into place. Repeated bursts redirect droplets from their current positions. The layer caps its pixel count and reuses the reflective bead artwork.

On a card with a destination, the first tap ripples or scatters according to `trigger`. A nearby second tap scatters and starts `link-delay` (350 ms by default). A nearby third tap before the timer expires cancels navigation and starts a new tap sequence. Setting `link-delay="0"` keeps immediate second-tap navigation. The timer attempts a new tab; if the browser blocks it, Mercury pulses the separate ↗ link and announces that it can be selected. Pressing Enter on that link opens immediately. A drag, cancelled pointer or second finger cancels a pending link.

**Tuning the interaction**

The scene converts `radius` from CSS pixels to simulation units with `2 * radius / canvasHeight`. This keeps the brush circular at different display densities. `strength` multiplies the local push. `scatter-strength` sets the burst energy. The `scatter-start`, `scatter-steps` and `scatter-reset` settings control a repeated-tap ramp: tap power starts at the configured fraction and reaches full power after the selected number of taps; the count restarts after the idle interval. Power scales local burst impulse, gravity and the host-page layer reach, including a replay of droplets that are still flying. Both taps in a double-tap sequence count. Ripple and hover forces are unchanged. `scroll="yes"` sets `touch-action: pan-y`, leaving vertical page scrolling available while horizontal drags manipulate the card; the default `no` captures both axes for Mercury. The renderer advances stiff springs in bounded steps and shades once per frame. The `recovery` setting retimes particle motion independently of the lighting, while `speed` changes both. The `quality` setting limits the longest render dimension to 960, 1800 or 2880 pixels for low, auto and high respectively.

The numeric controls clamp to `scatter-start` 0.1–1 (default 1), `scatter-steps` 1–12 (default 5), `scatter-reset` 300–5000 ms (default 1800), and `link-delay` 0–1500 ms (default 350). `scroll` accepts `yes` or `no` and defaults to `no`.

`finish="rose-gold"` uses the same metal tint as `color="#d9777f"`. Custom metal `color` accepts short `#rgb` and full `#rrggbb` hex notation. Invalid values warn in the console and fall back to the selected finish. Strong custom colors preserve the metal hue; pale values look nearly silver.

The preview and gallery use the same component as the public embed. For a hosted HTML export, `MercuryCard.documentFor()` serializes validated artwork and escaped attributes into the standalone scene. Normal attribute changes on a live component are grouped before updating the frame. A mode change recreates the document. A call to `card.replay()` travels with pending edits, waits for the artwork and reuses the existing mask. Use it on explicit user input. Automatic playback respects reduced motion.

At rest the renderer reuses the letter positions and updates just the moving side beads. With no decorative beads it can also reuse the entire density field. During editing, the gallery suspends the obscured card and header. On High, the shader reads the antialiased glyph mask for coverage and bevels where particles have settled. Loose drops keep their own shapes. Canvas 2D clips settled metal to the same outline and caches the painted layer.

For transparent text and PNG captures, a WebGL scissor rectangle excludes empty pixels outside the moving particle bounds. Its margin covers filtering and shader derivatives. The renderer clears the full surface before each clipped draw. After a slow frame, it checks completion with a nonblocking WebGL fence and gives input events time to run. Resolution limits, particle counts and material shaders stay the same.

Tap recognition uses input timestamps. After a slow WebGL frame, touch bursts without a destination can use a 500 ms double-tap window. Links retain the 330 ms window. The separate cancellation delay starts when the pending navigation is scheduled.

For **Open standalone** and customized **Download card** files, the gallery adds sizing rules to the document. For iframe embeds, the host element owns the dimensions and the document fills that frame.

**Host requirements**

- Allow the script source and scripted frames. The component uses inline styles and script inside `srcdoc` and propagates a nonce supplied on its script tag. For strict policies, serve the exported HTML from an allowed origin with an appropriate policy. Logo data needs permission for PNG data URLs.
- Use a container with real width. Avoid overlays, `inert` and `pointer-events: none` above the frame. A transparent card still needs hit testing.
- A self-contained iframe uses `sandbox="allow-scripts"`. The editor adds popup permissions only for a valid HTTP or HTTPS link. The host browser can still restrict new tabs. An editor that strips `srcdoc` needs the self-hosted iframe option. For several hosted designs, give each HTML file a distinct path.
- Update text, mode, finish or logo with attributes or the matching properties. `mode="text"` removes the background for logos too. Press Space with the frame focused to pause or resume, or R to reset.

**Publishing a new build**

1. Edit the source files above. Run `node tools/build-mercury.mjs` from the repository root. The build writes the root file and the gallery bundle. Run `node tools/build-mercury.mjs --check` to verify them and print the integrity digest.
2. Commit the bundle and keep that commit reachable. Use its full Git commit ID for the jsDelivr URL. Confirm the served bytes match the bundle before updating the URL and integrity hash together in the README and gallery. Existing pinned snippets must stay unchanged.
3. Run local browser checks for direct `file://` and `localhost` use, WebGL 2 and Canvas 2D fallback, independent cards, special text and logos, transparency, pointer and touch input, link timing, resizing and reduced motion. Repeat in Chromium, Firefox or WebKit when available, and record any browser-specific skips.
4. Verify settings, input limits, logo imports, intro playback, scatter boundaries and the editor on desktop and mobile layouts. Switch motion presets with custom link and tap timing. Reopen a downloaded square at wide and narrow viewport sizes and compare it with the embed. Treat emulated mobile checks separately from physical-device checks.
5. Verify the generated snippets in a second origin with Pages blocked. Test two independent cards, special characters, a logo, transparency, touch, pointer movement, double-tap, resize, and WebGL disabled. For self-hosted options, block all remote requests.
6. Before publishing, inspect browser console and network errors, then confirm the deployed CDN bytes and SHA-384 digest match the generated component.

## Performance and recovery

These are implementation choices in this repository. Measure the new scene on its target hardware before promising a frame rate.

| Example | Budget strategy | What to measure first |
| --- | --- | --- |
| Mechanical | The live width cap is 1440 px. Sustained pressure can reduce resolution to 70% per dimension. Export uses a separate path. | Shadow, reflection, multisampling and blur passes separately. |
| Illustrated | Cache stationery, index meshes and redraw the window. The first two families target 60 FPS standalone with WebGL and 30 FPS embedded or in software. | Compare software fill cost with WebGL drawing time at the same display size. |
| Mercury | The droplet renderer can switch from 60 to 30 FPS and retry while preserving the render target. | Particle count, active density volume, mesh rebuilding and texture mipmaps. |
| Paper Kyoto | The renderer caps pixel ratio at 1.66 and uses a pixel budget near 1.28 million. Several scenes batch repeated objects and throttle reflection updates. | Instance uploads, shadow refresh, reflection pass and transparent overdraw. |
| Cosmic Rift | The main scale starts from the minimum of device ratio, 2 and the scale for 1.56 million pixels. Adaptive quality scales that result. | Volume sampling, full-screen passes and the two glow sizes. Test orientation changes. |

- Use elapsed time with bounded steps. For damped tracking, use a blend weight such as `1 - exp(-rate * dt)` with seconds as the unit. Suspend hidden tabs and offscreen work. Reset elapsed-time bookkeeping on resume.
- Reuse buffers and targets until size changes. Dispose superseded textures, framebuffers and scene resources. Keep synchronous pixel reads out of the normal frame path. Adjust quality after sustained pressure and allow recovery.
- A lost graphics context invalidates GPU resources. Stop drawing, show a useful still or recovery message and rebuild on restoration. Demo 2 has a software renderer. Demo 5 includes a WebP fallback. For a new card, decide what users without WebGL will see before launch.

## Capture and publish

### Looping cards

Mechanical and Illustrated expose `window.renderAt(seconds)`. Open the standalone file, call `window.renderAt(4)` to hold a frame and reload to resume normal playback. For a 16-second loop at 30 FPS capture 480 frames at `i / 30` seconds for `i = 0…479`. Compare 0 and 16 separately. Including both endpoints in the export introduces a pause.

Check 0, 4, 8 and 12 seconds for clipping and composition. Inspect frame 479 → 0 → 1 at playback speed for a velocity jump. Confirm a fixed title stays fixed. Lock viewport, pixel ratio, fonts and any random seeds before comparing captures.

### Interactive cards

Mercury, Paper Kyoto and Cosmic Rift respond to input and have no common fixed-loop capture API. Reset the scene, wait for assets and record a timed sequence of normalized gestures. Allow the scene to settle or build a deliberate return to the opening state. If the interaction changes the scene permanently, a short demonstration with a deliberate cut or a still may be clearer.

For an animated README preview, encode an animated WebP or use AVIF with a WebP fallback. Inspect decoded frames, duration, file size, colors and corner alpha. Test real playback on desktop and mobile. A light rectangle around a rounded card usually means the export lost transparency. The shared [project cover](README.md) has its own timeline, separate from individual scene loops.

## Repository layout

| Source folder | Published mirror | Gallery route |
| --- | --- | --- |
| [Demo 1](Demo%201) | [docs/demos](docs/demos) | `#demo1` |
| [Demo 2](Demo%202) | [docs/demo2](docs/demo2) | `#demo2` |
| [Demo 3](Demo%203) | [docs/demo3](docs/demo3) | `#demo3` |
| [Demo 4](Demo%204) | [docs/demo4](docs/demo4) | `#demo4` |
| [Demo 5](Demo%205) | [docs/demo5](docs/demo5) | `#demo5` |

- Mirror each standalone card into its published folder except Mercury Typography. For that card, [build the bundle](#mercury-distribution) instead. Preserve existing paths, especially `docs/demos/`. Exclude Demo 2's local comparison index from the card count.
- [index.html](docs/index.html) supplies collection links, cover images and `data-path` values. [gallery.js](docs/gallery.js) supplies ordered slugs, titles and control hints. [gallery.css](docs/gallery.css) sets the stage ratios, breakpoints and fullscreen rules.
- For a new card, add its matching `docs/covers/<slug>.webp`, register it in the collection and test `#demoN/<slug>`, open, download and navigation. The collection route opens its first item. When extending the collection, update the catalog and source guide together.
- The gallery replaces the selected demo iframe on navigation. The header has its own persistent Mercury frame. Route pause, restart, finish and capture messages to the selected frame. Check sender, expected origin and message shape before accepting cross-window data. A header gesture must leave the open demo unchanged unless the user activates Home.

## Verification

| Check | Pass condition |
| --- | --- |
| Fresh load | A complete first frame appears at desktop and phone sizes. The offline file has no missing dependencies or script errors. |
| Motion | A loop wraps smoothly, or an interactive gesture changes the intended target and recovers. Resize, pause, reset and tab switching leave a stable state. |
| Input | Test mouse, touch, keyboard, a cancelled drag and a second pointer. Verify direct opening and embedded playback. Distinguish emulated input from physical-device testing. |
| Accessibility | Check reduced motion, a meaningful accessible name, visible keyboard focus and an understandable unsupported-graphics state. |
| Delivery | Verify the downloaded file, published mirror, README preview, links and any requested transparent export. Report measured results and untested cases separately. |

### Attribution

Mechanical takes inspiration from [MindDock's off-axis demo](https://github.com/MindDock/off-axis-demo). Retain the bundled Three.js license when reusing Paper Kyoto code. Check [credits](README.md#credits-and-attribution) and the [repository license](LICENSE) before redistributing. Track third-party code and assets separately.
