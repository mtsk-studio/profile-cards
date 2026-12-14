# How Dimensional Cards works

This guide describes the approach used in the independent Dimensional Cards demos, with suggestions for building and optimizing new scenes. Demo 1 was inspired by [MindDock / off-axis-demo](https://github.com/MindDock/off-axis-demo).

## 1. Scene and projection

The first two collections use HTML and JavaScript to create and animate procedural 3D geometry, with GLSL shaders running through WebGL. The main advanced demos implement an asymmetric perspective matrix directly. Unlike a conventional centered camera orbit, the aperture stays fixed while the virtual eye moves.

For a screen centered on the world origin at z = 0, half-width W, half-height H, eye position (ex, ey, d) with d > 0, and near plane n, the off-center frustum bounds are:

- left = n * (-W - ex) / d
- right = n * (W - ex) / d
- bottom = n * (-H - ey) / d
- top = n * (H - ey) / d

Use these bounds with a standard asymmetric perspective matrix and a view translation of (-ex, -ey, -d). The projected screen corners remain fixed. The geometry behind the screen moves with depth-dependent parallax.

See the windowCamera and eyeAt functions in [Gyro Bloom](Demo%201/gyro-bloom.html). MindDock's original demo uses real webcam-based head tracking and Three.js camera projection; the mechanical cards use a predetermined virtual-eye path instead.

### Two ways to draw the window

[Demo 1](Demo%201) uses WebGL 2 for the full chamber. [Demo 2](Demo%202) clips a 3D viewport into a 1440 × 370 Canvas 2D composition. In [Meridian Drift](Demo%202/meridian-drift.html), follow `paint` from the cached stationery through the sky, projected meshes and grain. The title stays fixed. The scene uses WebGL when available and `drawSoftware` otherwise.

## 2. Geometry and appearance

Create original meshes with distinct local transforms for independently moving components. Generate vertices, normals and material parameters once, upload them to GPU buffers, and use model matrices for motion. Beveled edges, layered metal components, contrasting roughness, and controlled light sources improve perceived depth.

Use a fixed chamber, floor and wall grid, and distance-dependent fading into darkness. Advanced demos use depth testing, shadow maps, procedural reflections, approximate glass refraction and post-processing. These optical effects are real-time approximations, not full ray tracing.

## 3. Animation and bounds

Use elapsed time rather than incrementing rotation per frame. For a loop of length T, use phase = 2 * PI * (time modulo T) / T. Periodic transforms with integer phase frequencies return to their initial pose. Most advanced demos expose window.renderAt(seconds) for deterministic exports.

Compute conservative transformed bounds for every moving assembly, including articulated parts and the outermost vertex. Check top, bottom, sides and front-aperture clearance throughout the cycle. A finite frame sample helps detect clipping, but analytical bounds are preferable when possible.

## 4. Website performance

These experimental scenes are not fully optimized for production use. The existing pre-rendered profile cards have received separate delivery optimizations, but live WebGL scenes may still stutter, especially when several are active on a page.

For new implementations:

- Profile CPU and GPU frame times; target a stable frame budget for the chosen refresh rate.
- Render only visible scenes. Pause hidden tabs and off-screen canvases using visibility and intersection observers.
- Reuse buffers, textures, framebuffer objects and typed arrays. Avoid per-frame geometry reconstruction and synchronous GPU readback.
- Measure costly shadow, reflection and bloom passes independently. Choose suitable render-target sizes, use batching or instancing where appropriate, and adapt internal resolution to the displayed size and device capability.
- Preserve geometry and material detail wherever possible. Validate visual output before changing quality settings.
- Release WebGL resources on teardown, handle context loss, and provide a static fallback for unsupported devices.

### Playback and capture

The ten cards in Demos 1 and 2 use elapsed time and a 16-second loop. Standalone WebGL cards aim for 60 FPS. Embedded cards and software rendering aim for 30 FPS. The scheduler carries its next deadline across refreshes and skips missed slots. Sustained pressure lowers the target to 30 FPS. After 300 stable frames it can try a higher setting again.

- **Mechanical cards** reuse temporary matrices and index vertices by position, normal and finish to preserve hard edges. Live width is capped at 1440 pixels. Under sustained load the drawing buffer can shrink to 70% in each dimension. Capture bypasses this downscaling.
- **Illustrated cards** draw the title and paper border once, then update only the moving window. WebGL caches vertex layouts when the browser supports them. A software rasterizer handles unavailable WebGL.
- **Mercury cards** use WebGL 2 with procedural studio lighting. Typography and Rain accumulate droplet density in a texture. Liquid Memory builds a surface mesh around volumes of metal. Living Mirror shades a changing field of surface normals, and Ferrofluid displaces a triangular mesh. Each file initializes just its own scene. Under sustained frame pressure it switches from a 60 FPS target to 30 FPS and periodically retries 60 FPS without shrinking the render target.
- **Gallery** uses WebP covers on the homepage. Each demo mounts one live iframe, replaces it when another card is selected and removes it on return to Home. Hidden documents and off-screen cards suspend rendering.

### Add a collection

Keep standalone sources in a numbered folder such as `Demo 4/`. Copy the same HTML files to `docs/demo4/` and place their WebP thumbnails in `docs/covers/`, matching the HTML basenames. Add a collection link in `docs/index.html` with its cover, label, title and `data-path`, then add an ordered entry in `docs/gallery.js`. The navigation, totals, individual card URLs and download links use those entries. Preserve `docs/demos/` for existing Demo 1 links.

For Mercury, use a 3.5:1 iframe, or switch to 2.3:1 when the available width is 680 pixels or less. Test pointer capture and touch on the embedded card as well as the standalone page.

Frame targets are budgets. Measure actual playback on the intended device, especially with several cards in view.

## 5. Animated portfolio cards

GitHub READMEs cannot run custom WebGL scenes. Capture deterministic frames and encode them as animated images instead. Dimensional Cards's published previews use 30 FPS, 16-second sequences, responsive AVIF sources and WebP fallback. Keep full-quality masters separately, compare encoded frames visually, and test real browser playback at desktop and mobile sizes. Preserve rounded-corner alpha in every frame (AVIF auxiliary alpha track or WebP alpha); verify the decoded alpha channel rather than assuming an RGB encode retains transparency. Avoid loading oversized images or rendering live WebGL for noninteractive previews.

For ordinary websites, live WebGL is possible, but a pre-rendered image or video may be more efficient when no interaction is needed. Choose based on actual profiling and browser compatibility.

### Capture a repeatable loop

For Demo 1 or Demo 2, open a standalone scene and call `window.renderAt(4)` in the browser console to hold the four-second frame. Reload to resume live playback. For a 30 FPS export, capture frames 0 through 479 at `frame / 30` seconds. The frame at 16 seconds repeats the opening pose, so omit it from the export. Compare 0 and 16 for repeatability and inspect the transition from frame 479 to frame 0 for jumps.

Mercury is interactive and has no fixed loop. Record a gesture sequence or capture a still after the letters settle.

## Attribution

See the repository [credits and license](README.md#credits-and-attribution). Do not assume the license for these original demos also applies to upstream code or third-party assets.
