# Profile Cards

<a href="https://mtsk-studio.github.io/profile-cards/">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.webp" width="100%" alt="05 / MTSK Studio - Profile Cards. Mercury Typography, Gyro Bloom and Meridian Drift rotate through the stack.">
</picture>
</a>

25 animated cards for profiles, portfolios and websites. Each card runs offline from a single HTML file and needs no camera access. Demos 1 and 2 loop every 16 seconds. Demos 3, 4 and 5 respond to mouse and touch.

**[Browse the gallery](https://mtsk-studio.github.io/profile-cards/)** · [Create an off-axis scene](AI-PROMPT.md) · [Rendering techniques](TECHNIQUES.md)

## [Demo 1 · Mechanical](https://mtsk-studio.github.io/profile-cards/#demo1)

| Source | Inside the chamber |
| --- | --- |
| [Monolith Relay](Demo%201/monolith-relay.html) | Chrome blades surround a luminous glass core. |
| [Gyro Bloom](Demo%201/gyro-bloom.html) | A mechanical lotus opens around a sapphire crystal. |
| [Astra Axis](Demo%201/astra-axis.html) | Nested metal rings turn around a central gyroscope. |
| [Tesseract Forge · Blue Grid](Demo%201/tesseract-forge-blue.html) | Machined cube frames rotate around a faceted core. |
| [Helix Drive](Demo%201/helix-drive.html) | Twin helical blades spin inside a braced housing. |

## [Demo 2 · Illustrated](https://mtsk-studio.github.io/profile-cards/#demo2)

| Source | Through the window |
| --- | --- |
| [Meridian Drift](Demo%202/meridian-drift.html) | Two airships pass above distant mountain ridges. |
| [Bathyal Echo](Demo%202/bathyal-echo.html) | A research submersible explores an ocean trench. |
| [Copper Transit](Demo%202/copper-transit.html) | A streamlined locomotive crosses a canyon. |
| [Aster Archive](Demo%202/aster-archive.html) | An orbital observatory passes a ringed planet. |
| [Tidal Courier](Demo%202/tidal-courier.html) | A sailing vessel passes a lighthouse on a rocky coast. |

## [Demo 3 · Mercury](https://mtsk-studio.github.io/profile-cards/#demo3)

Tap the corner dot to cycle between silver, gold and rose copper.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Mercury Typography](Demo%203/01-mercury-typography.html) | Type a name, paste a logo or try an emoji. Drag through the letters or double-tap to scatter and reform the word. |
| 02 | [Liquid Memory](Demo%203/02-liquid-memory.html) | Pull a drop apart, move the pieces and join them again. Pinch or scroll to resize the metal. |
| 03 | [Living Mirror](Demo%203/03-living-mirror.html) | Tap for a ripple or hold to raise the surface. |
| 04 | [Ferrofluid](Demo%203/04-ferrofluid.html) | Guide the magnetic peaks. Hold to lift them and pinch or scroll to change their spacing. |
| 05 | [Mercury Rain](Demo%203/05-mercury-rain.html) | Drag one drop through the rain until it grows heavy enough to fall. |

## [Demo 4 · Paper Kyoto](https://mtsk-studio.github.io/profile-cards/#demo4)

Move your pointer or drag to look between the paper layers. Pinch or scroll to change the depth.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Kyoto After Rain](Demo%204/01-kyoto-after-rain.html) | Tap a lantern to switch it on or off. Brush the shop curtains and tap the wet stones to send out ripples. |
| 02 | [The Thousand Gates](Demo%204/02-the-thousand-gates.html) | Scroll, pinch or drag vertically to travel through the gates. Hold still to bring on dusk. Swipe to scatter maple leaves. |
| 03 | [Sakura in the Wind](Demo%204/03-sakura-in-the-wind.html) | Sweep through the branches to shake petals loose. Stir the fallen petals or tap the pond to call the koi. |
| 04 | [The Origami Sky](Demo%204/04-the-origami-sky.html) | Drag the sun to change the light. Tap a crane to unfold it, then tap again to refold. Pinch or scroll to spread the layers. |
| 05 | [Lanterns of the Floating City](Demo%204/05-lanterns-of-the-floating-city.html) | Tap the sky for fireworks or the water for a boat. Drag a lantern, or hold in the sky to grow and release one. |

## [Demo 5 · Cosmic Rift](https://mtsk-studio.github.io/profile-cards/#demo5)

Pinch or scroll to zoom. In a standalone card, press **Space** to pause or resume and **R** to reset the scene.

| No. | Standalone HTML | Interaction |
| --- | --- | --- |
| 01 | [Event Horizon](Demo%205/01-event-horizon.html) | Drag to orbit the black hole. Press and hold to intensify its gravity. |
| 02 | [Planetfall](Demo%205/02-planetfall.html) | Drag the planet to turn it. Hold the crust to break off a piece, then drag it into space. |
| 03 | [Stellar Nursery](Demo%205/03-stellar-nursery.html) | Sweep through the dust. Hold to gather gas, then release to ignite a star. |
| 04 | [The Rift](Demo%205/04-the-rift.html) | Pull the edges apart or draw a tear. Hold inside the opening to cross into the other universe. |
| 05 | [Orbital Silence](Demo%205/05-orbital-silence.html) | Drag to orbit and tilt the rings. Catch a fragment and fling it, or zoom in to skim the ice. |

## Use a card

- **Offline** — Choose a card in the gallery and select **Download card**. Open the file directly in a browser. Demos 1, 3, 4 and 5 require WebGL 2 for animation. Cosmic Rift shows a still image when WebGL 2 is unavailable. Demo 2 has a software fallback and a [local comparison page](Demo%202/index.html).
- **Website** — Embed the standalone HTML file in an iframe. Use the aspect ratios below to match the gallery.
- **GitHub README** — Link an image to the live card. GitHub displays [exported previews](TECHNIQUES.md#5-animated-portfolio-cards) and does not run the embedded JavaScript.

| Collection | Over 820 px | 561–820 px | Up to 560 px |
| --- | --- | --- | --- |
| Mechanical and Illustrated | 1440:370 | 1440:370 | 1440:370 |
| Mercury | 3.5:1 | 2.3:1 up to 730 px, then 3.5:1 | 2.3:1 |
| Paper Kyoto | 2.56:1 | 1.8:1 | 1.19:1 |
| Cosmic Rift | 2.38:1 | 1.8:1 | 1.16:1 |

### Customize Mercury Typography

Open [Mercury Typography](https://mtsk-studio.github.io/profile-cards/#demo3). Enter up to 24 characters or paste a logo, then choose **Silver**, **Gold** or **Rose copper**. Long names wrap to fit the card. Emoji details depend on the fonts on your device.

| Choose | What you get |
| --- | --- |
| **Download card** | An interactive HTML file with your design and finish. Open it offline or host it yourself. |
| **PNG** | The assembled lettering or logo on a transparent background, without the side droplets. |
| **JPEG** | A snapshot of the current scene with the background and droplets. |
| **Copy embed** | A live card or just the interactive metal on a transparent background. |

Use **Copy embed** to choose the appearance, then **Copy code**. Paste it wherever the card should appear. Load the script once per page.

```html
<script src="https://mtsk-studio.github.io/profile-cards/mercury.js" defer></script>
<mercury-card text="Hello world" finish="gold" mode="card"></mercury-card>
```

Change `text` directly. For the metal, use `silver`, `gold` or `copper`. Set `mode="text"` for transparent lettering without the surrounding card or controls. If your site only allows iframes, select **Plain iframe** for a text design. Both options require WebGL 2 and permission to load a scripted frame from `mtsk-studio.github.io`.

**Logos** work best as transparent PNGs. The editor also accepts JPEG and WebP files up to 10 MB and removes a matching flat background. Processing stays in the browser. Copied logo embeds include the image data, so the code can be long. Anyone who can view the page can access embedded text or images.

## Credits and attribution

Demo 1 was inspired by [MindDock’s Off-Axis Projection Demo](https://github.com/MindDock/off-axis-demo).

MTSK Studio developed these scenes with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

The [MIT License](LICENSE) covers MTSK Studio’s original code. Each Paper Kyoto file includes [Three.js](https://github.com/mrdoob/three.js) and its MIT license. This collection includes no upstream models or textures.
