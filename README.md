# Profile Cards

<a href="https://mtsk-studio.github.io/profile-cards/">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.webp" width="100%" alt="05 / MTSK Studio - Profile Cards. Mercury Typography, Gyro Bloom and Meridian Drift rotate through the stack.">
</picture>
</a>

25 animated cards for profiles, portfolios and websites. Each card runs offline from a single HTML file and needs no camera access. Demos 1 and 2 loop every 16 seconds. Demos 3, 4 and 5 respond to mouse and touch.

**[Browse the gallery](https://mtsk-studio.github.io/profile-cards/)** · [Create with AI](#create-with-ai) · [Card catalog](#card-catalog) · [Use a card](#use-a-card) · [Embed Mercury](#customize-mercury-typography) · [Techniques](TECHNIQUES.md)

[![Gyro Bloom](docs/covers/gyro-bloom.webp)](https://mtsk-studio.github.io/profile-cards/#demo1/gyro-bloom) | [![Meridian Drift](docs/covers/meridian-drift.webp)](https://mtsk-studio.github.io/profile-cards/#demo2/meridian-drift) | [![Mercury Typography](docs/covers/01-mercury-typography.webp)](https://mtsk-studio.github.io/profile-cards/#demo3) | [![Kyoto After Rain](docs/covers/01-kyoto-after-rain.webp)](https://mtsk-studio.github.io/profile-cards/#demo4) | [![Event Horizon](docs/covers/01-event-horizon.webp)](https://mtsk-studio.github.io/profile-cards/#demo5)
:---: | :---: | :---: | :---: | :---:
Mechanical | Illustrated | Mercury | Paper Kyoto | Cosmic Rift

## Create with AI

Use the **copy button** at the top right of the block and paste it into your coding assistant. The prompt asks the assistant to review the project and wait for your choice of a demo or custom idea. [See example replies and offline instructions](AI-PROMPT.md#after-the-assistant-asks).

```text
Help me design and build an original animated profile card.

1. Research before designing. Inspect https://github.com/mtsk-studio/profile-cards
or the attached checkout. Read README.md and TECHNIQUES.md, survey all five
Demo folders and compare one HTML example per family. The guide is at
https://github.com/mtsk-studio/profile-cards/blob/main/TECHNIQUES.md
Preview https://mtsk-studio.github.io/profile-cards/ if you can.
If you cannot access the source, say so and ask for the guide and a sample
with my choice. Never claim to have inspected or run files you cannot access.

2. In your first reply, briefly explain what you found and ask me
“Which direction would you like for your card?”
1 — Mechanical. A moving 3D machine inside a fixed window, like Gyro Bloom.
2 — Illustrated. A printed title beside a moving world, like Meridian Drift.
3 — Mercury. Liquid metal that reacts to touch, text or a logo.
4 — Paper Kyoto. Layered paper scenery with objects you can interact with.
5 — Cosmic Rift. Space, light and gravity, like Event Horizon.
6 — Something else. A new direction or a mix of demos.

Invite me to answer with a number or my own idea. Ask for any missing
subject, exact wording or logo, intended use and desired interaction.
Accept a short answer. Reuse details I already gave you. STOP and wait
for my choice before writing code or choosing a style for me.

3. After I answer, inspect the closest card in detail if available.
Explain which technique you will reuse and what will be original.
For a hybrid, choose one main scene and explain how the second effect fits.
Use sensible defaults for unspecified details. Build the complete card.

Compose a clear focal point, supporting depth and a readable first frame.
Give each movement a purpose. Keep text crisp and preserve my exact wording.
Use the source to choose a rendering approach. Mechanical uses a fixed
aperture. Illustrated clips motion beside fixed copy. Mercury uses a
responsive surface. Paper Kyoto uses layered geometry and object picking.
Cosmic Rift combines procedural shaders with light and depth effects.
For loops, keep the seam continuous and expose renderAt(seconds). For
interactive scenes, give immediate feedback, support mouse and touch,
handle cancellation and provide pause and reset. Do not force a loop.

Default to one offline HTML file with inline CSS, JavaScript and assets.
Use original or authorized material and retain required credits. Respect
reduced motion, provide an accessible description and a useful fallback,
and pause offscreen work. Avoid camera access and network dependencies.
For a website, also give embed instructions. For a GitHub README, provide
a linked image preview since inline scripts will not run there.

Test desktop and phone layouts, resizing, readability, motion and the
chosen controls. Check the loop seam or the full gesture and recovery.
Fix failures and retest. Deliver the file or complete runnable source,
usage instructions and actual test results. If tools are unavailable,
give precise reproduction or export steps and identify unverified checks.
```

## Card catalog

Select a demo heading to try it live. Each card name links to its standalone HTML source. The [techniques guide](TECHNIQUES.md) maps every card to the functions behind it.

### [Demo 1 · Mechanical](https://mtsk-studio.github.io/profile-cards/#demo1)

| No. | Standalone HTML | Inside the chamber |
| --- | --- | --- |
| 01 | [Monolith Relay](Demo%201/monolith-relay.html) | Chrome blades surround a luminous glass core. |
| 02 | [Gyro Bloom](Demo%201/gyro-bloom.html) | A mechanical lotus opens around a sapphire crystal. |
| 03 | [Astra Axis](Demo%201/astra-axis.html) | Nested metal rings turn around a central gyroscope. |
| 04 | [Tesseract Forge · Blue Grid](Demo%201/tesseract-forge-blue.html) | Machined cube frames rotate around a faceted core. |
| 05 | [Helix Drive](Demo%201/helix-drive.html) | Twin helical blades spin inside a braced housing. |

### [Demo 2 · Illustrated](https://mtsk-studio.github.io/profile-cards/#demo2)

| No. | Standalone HTML | Through the window |
| --- | --- | --- |
| 01 | [Meridian Drift](Demo%202/meridian-drift.html) | Two airships pass above distant mountain ridges. |
| 02 | [Bathyal Echo](Demo%202/bathyal-echo.html) | A research submersible explores an ocean trench. |
| 03 | [Copper Transit](Demo%202/copper-transit.html) | A streamlined locomotive crosses a canyon. |
| 04 | [Aster Archive](Demo%202/aster-archive.html) | An orbital observatory passes a ringed planet. |
| 05 | [Tidal Courier](Demo%202/tidal-courier.html) | A sailing vessel passes a lighthouse on a rocky coast. |

### [Demo 3 · Mercury](https://mtsk-studio.github.io/profile-cards/#demo3)

Tap the corner dot to cycle between silver, gold and rose copper.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Mercury Typography](Demo%203/01-mercury-typography.html) | Type a name, paste a logo or try an emoji. Hover or drag through the letters or double-tap to scatter and reform the word. |
| 02 | [Liquid Memory](Demo%203/02-liquid-memory.html) | Pull a drop apart, move the pieces and join them again. Pinch or scroll to resize the metal. |
| 03 | [Living Mirror](Demo%203/03-living-mirror.html) | Tap for a ripple or hold to raise the surface. |
| 04 | [Ferrofluid](Demo%203/04-ferrofluid.html) | Guide the magnetic peaks. Hold to lift them and pinch or scroll to change their spacing. |
| 05 | [Mercury Rain](Demo%203/05-mercury-rain.html) | Drag one drop through the rain until it grows heavy enough to fall. |

### [Demo 4 · Paper Kyoto](https://mtsk-studio.github.io/profile-cards/#demo4)

Move your pointer or drag to look between the paper layers. Pinch or scroll to change the depth.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Kyoto After Rain](Demo%204/01-kyoto-after-rain.html) | Tap a lantern to switch it on or off. Brush the shop curtains and tap the wet stones to send out ripples. |
| 02 | [The Thousand Gates](Demo%204/02-the-thousand-gates.html) | Scroll, pinch or drag vertically to travel through the gates. Hold still to bring on dusk. Swipe to scatter maple leaves. |
| 03 | [Sakura in the Wind](Demo%204/03-sakura-in-the-wind.html) | Sweep through the branches to shake petals loose. Stir the fallen petals or tap the pond to call the koi. |
| 04 | [The Origami Sky](Demo%204/04-the-origami-sky.html) | Drag the sun to change the light. Tap a crane to unfold it, then tap again to refold. Pinch or scroll to spread the layers. |
| 05 | [Lanterns of the Floating City](Demo%204/05-lanterns-of-the-floating-city.html) | Tap the sky for fireworks or the water for a boat. Drag a lantern, or hold in the sky to grow and release one. |

### [Demo 5 · Cosmic Rift](https://mtsk-studio.github.io/profile-cards/#demo5)

Pinch or scroll to zoom. In a standalone card, press **Space** to pause or resume and **R** to reset the scene.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Event Horizon](Demo%205/01-event-horizon.html) | Drag to orbit the black hole. Press and hold to intensify its gravity. |
| 02 | [Planetfall](Demo%205/02-planetfall.html) | Drag the planet to turn it. Hold the crust to break off a piece, then drag it into space. |
| 03 | [Stellar Nursery](Demo%205/03-stellar-nursery.html) | Sweep through the dust. Hold to gather gas, then release to ignite a star. |
| 04 | [The Rift](Demo%205/04-the-rift.html) | Pull the edges apart or draw a tear. Hold inside the opening to cross into the other universe. |
| 05 | [Orbital Silence](Demo%205/05-orbital-silence.html) | Drag to orbit and tilt the rings. Catch a fragment and fling it, or zoom in to skim the ice. |

## Use a card

- **Offline** — Choose a card in the gallery and select **Download card**. Open the file directly in a browser. Demos 1, 3, 4 and 5 use WebGL 2. Mercury Typography also works with Canvas 2D. Cosmic Rift shows a still image when WebGL 2 is unavailable. Demo 2 has a software fallback and a [local comparison page](Demo%202/index.html).
- **Website** — Embed the standalone HTML file in an iframe. Use the aspect ratios below to match the gallery.
- **GitHub README** — Link an image to the live card. GitHub displays [exported previews](TECHNIQUES.md#capture-and-publish) and does not run the embedded JavaScript.

| Collection | Over 820 px | 561–820 px | Up to 560 px |
| --- | --- | --- | --- |
| Mechanical and Illustrated | 1440:370 | 1440:370 | 1440:370 |
| Mercury | 3.5:1 | 2.3:1 up to 730 px, then 3.5:1 | 2.3:1 |
| Paper Kyoto | 2.56:1 | 1.8:1 | 1.19:1 |
| Cosmic Rift | 2.38:1 | 1.8:1 | 1.16:1 |

### Customize Mercury Typography

[Open Mercury Typography](https://mtsk-studio.github.io/profile-cards/#demo3), enter up to 24 characters or paste a logo, and choose a metal. **Copy embed** lets you keep the card or show only your text or logo on a transparent background. The editor runs locally in your browser.

**Hover, drag and double-click or double-tap work automatically.** Move through the metal to push it aside. Double-tap to scatter the whole design and watch it reform. No extra cursor script or extension is needed on a website that supports the embed.

#### Add Mercury to a website

Paste this into your HTML. Include the script once per page, even if you add several cards.

```html
<script defer src="https://cdn.jsdelivr.net/gh/mtsk-studio/profile-cards@058dc3b52bcff04c6d389eb1fe7d12af98a9eaee/mercury.js"
  integrity="sha384-hHw7Lo0Eqms6tKGHWebHzgOCManZvgIvNok2A8tjlcV/O76lcBRmXe+TdvX5AV9J"
  crossorigin="anonymous"></script>
<mercury-card text="Hello world" finish="gold" mode="card"></mercury-card>
```

Edit `text`, choose `silver`, `gold` or `copper` for `finish`, and use `mode="text"` for the transparent version. The element fills its container. Set `--mercury-ratio` on the element to change the default aspect ratio of 3.5. Long names wrap. Emoji details depend on the device's fonts.

This example loads [one file from a fixed GitHub commit](https://github.com/mtsk-studio/profile-cards/blob/058dc3b52bcff04c6d389eb1fe7d12af98a9eaee/mercury.js) through jsDelivr. It includes the renderer and builds the frame locally. It makes no requests to GitHub Pages. Gallery changes do not update a pinned embed. The integrity check verifies the script before it runs.

#### Choose a delivery method

| Copy embed option | When to use it |
| --- | --- |
| **Simple HTML** | Use the pinned script above. Your site must allow the CDN, the component and its scripted frame. |
| **Self-contained iframe** | Paste the whole snippet into a custom HTML block. The frame carries the code and artwork in `srcdoc`. It needs no external host. Some editors strip inline scripts or limit snippet length. |
| **Self-hosted JavaScript** | Select **Download mercury.js**, place it next to your page and copy the local script tag. One file serves all your cards. |
| **Self-hosted iframe** | Select **Download HTML**, upload it to your own site and point `src` at that file. Useful when an editor requires an iframe URL. |

For a site you want to keep independent of this repository and any CDN, **keep a local copy** of [mercury.js](mercury.js) and serve it with your site.

```html
<script defer src="./mercury.js"></script>
<mercury-card text="MTSK" finish="silver" mode="text"></mercury-card>
```

**Upgrading an existing embed** — Replace the old Pages script tag with the entire new script tag above. Keep your existing `<mercury-card>` elements. For an old iframe that links to the gallery, replace the whole iframe using **Copy embed**. Older URLs still need the Pages site until you change them.

The animation uses WebGL 2 when available and falls back to a simpler interactive Canvas renderer. Site policies can block scripts, inline frame content or embeds. GitHub READMEs support an exported image instead. [Embedding and maintenance notes](TECHNIQUES.md#mercury-distribution) cover hosting requirements and version updates.

#### Artwork and export

- **Logos** — Paste or upload a PNG, JPEG or WebP up to 10 MB. Transparent PNGs work best. The editor can remove a matching flat background. Copied logo snippets contain the image data, which is visible to anyone with the code.
- **Download card** — Save the interactive card as a standalone HTML file.
- **PNG** — Export assembled lettering or artwork on transparency without side droplets.
- **JPEG** — Save a snapshot of the scene with the background and droplets.

## Credits and attribution

Demo 1 was inspired by [MindDock’s Off-Axis Projection Demo](https://github.com/MindDock/off-axis-demo).

MTSK Studio developed these scenes with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

The [MIT License](LICENSE) covers MTSK Studio’s original code. Each Paper Kyoto file includes [Three.js](https://github.com/mrdoob/three.js) and its MIT license. This collection includes no upstream models or textures.
