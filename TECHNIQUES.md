# How Off-Axis Studio works

This guide describes the approach used in the independent Off-Axis Studio demos, with suggestions for building and optimizing new scenes. Credit for the original virtual-window concept and off-axis camera reference goes to [MindDock / off-axis-demo](https://github.com/MindDock/off-axis-demo).

## 1. Scene and projection

The scenes use HTML and JavaScript to create and animate procedural 3D geometry, with GLSL shaders running through WebGL. The main advanced demos implement an asymmetric perspective matrix directly. Unlike a conventional centered camera orbit, the aperture stays fixed while the virtual eye moves.

For a screen centered on the world origin at z = 0, half-width W, half-height H, eye position (ex, ey, d) with d > 0, and near plane n, the off-center frustum bounds are:

- left = n * (-W - ex) / d
- right = n * (W - ex) / d
- bottom = n * (-H - ey) / d
- top = n * (H - ey) / d

Use these bounds with a standard asymmetric perspective matrix and a view translation of (-ex, -ey, -d). The projected screen corners remain fixed. The geometry behind the screen moves with depth-dependent parallax.

See the windowCamera and eyeAt functions in [Gyro Bloom](Demo%201/gyro-bloom.html). MindDock's original demo uses real webcam-based head tracking and Three.js camera projection; these examples use a predetermined virtual-eye path instead.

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

### Implemented optimizations (all ten demos)

The optimized versions of [Monolith Relay](Demo%201/monolith-relay.html) and [Gyro Bloom](Demo%201/gyro-bloom.html) use a 30 FPS live playback target, a bounded drawing buffer (maximum live width 1440 pixels), adaptive resolution with sustained frame-pressure detection and hysteresis, and visibility-based suspension. The deterministic renderAt(seconds) path remains available for full-quality capture. Context loss and restoration are handled.

Monolith Relay replaces the original 49-tap full-resolution bloom with separable 7-tap blur passes at half resolution and reduces the mirror target to 70% linear resolution. The original metallic and glass materials remain. Gyro Bloom caps subdivisions on small collar details, reduces the mirror target and avoids selected decorative shadow submissions.

In the controlled Brave high-DPI test (DPR 2, Quadro P520), estimated render-target allocations decreased from 75.1 to 20.7 MiB for Monolith Relay and from 24.0 to 11.8 MiB for Gyro Bloom. Both sustained approximately 30 FPS in the sampled test, with no sampled intervals above 50 ms. These are allocation estimates, not total GPU memory; the earlier stutter was not reproduced in this test. Real-world performance varies.

Astra Axis, Helix Drive and Tesseract Forge now use the same bounded, visibility-aware live scheduler. Tesseract uses 1.5x supersampling during live playback and retains its original 2x supersampling for deterministic exports. The five illustrated banners retain their fixed-resolution cached artwork and geometry while pausing off-screen and targeting 30 FPS. Their deterministic artwork is unchanged.

The live gallery mounts only nearby scenes and releases distant frames and their rendering contexts. All ten demos retain their original composition and 16-second loops. Test on the target hardware; adaptive live resolution may reduce pixel density on slower devices. Full-quality capture remains available.

## 5. Animated portfolio cards

GitHub READMEs cannot run custom WebGL scenes. Capture deterministic frames and encode them as animated images instead. Off-Axis Studio's published previews use 30 FPS, 16-second sequences, responsive AVIF sources and WebP fallback. Keep full-quality masters separately, compare encoded frames visually, and test real browser playback at desktop and mobile sizes. Preserve rounded-corner alpha in every frame (AVIF auxiliary alpha track or WebP alpha); verify the decoded alpha channel rather than assuming an RGB encode retains transparency. Avoid loading oversized images or rendering live WebGL for noninteractive previews.

For ordinary websites, live WebGL is possible, but a pre-rendered image or video may be more efficient when no interaction is needed. Choose based on actual profiling and browser compatibility.

### Capture a repeatable loop

Open one standalone scene and call `window.renderAt(4)` in the browser console to hold the four-second frame. Reload to resume live playback. For a 30 FPS export, capture frames 0 through 479 at `frame / 30` seconds. The frame at 16 seconds repeats the opening pose, so omit it from the export. Compare 0 and 16 for repeatability and inspect the transition from frame 479 to frame 0 for jumps.

## Attribution

See the repository [credits and license](README.md#credits-and-attribution). Do not assume the license for these original demos also applies to upstream code or third-party assets.
