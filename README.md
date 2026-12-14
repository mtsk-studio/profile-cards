# Profile Cards

<a href="https://mtsk-studio.github.io/profile-cards/">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards.webp" width="100%" alt="Profile Cards - animated Gyro Bloom project preview">
</picture>
</a>

A collection of animated illustrations, 3D scenes and interactive liquid metal for profiles, portfolios and websites. Each card runs from one HTML file, with no external libraries or camera access. Demos 1 and 2 loop every 16 seconds. Demo 3 responds to your mouse or touch.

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
| 01 | [Mercury Typography](Demo%203/01-mercury-typography.html) | Enter your own text below the card. Drag through the letters or double-tap to scatter and reform the word. |
| 02 | [Liquid Memory](Demo%203/02-liquid-memory.html) | Pull a drop apart, move the pieces and join them again. Pinch or scroll to resize the metal. |
| 03 | [Living Mirror](Demo%203/03-living-mirror.html) | Tap for a ripple or hold to raise the surface. |
| 04 | [Ferrofluid](Demo%203/04-ferrofluid.html) | Guide the magnetic peaks. Hold to lift them and pinch or scroll to change their spacing. |
| 05 | [Mercury Rain](Demo%203/05-mercury-rain.html) | Drag one drop through the rain until it grows heavy enough to fall. |

## Use a card

- **Offline** — Choose a card in the gallery and select **Download HTML**. Open the file directly in a browser. Demos 1 and 3 require WebGL 2. Demo 2 has a software fallback and a [local comparison page](Demo%202/index.html).
- **Website** — Embed the standalone file in an iframe. Use a 1440 × 370 ratio for Demos 1 and 2. Mercury uses a 3.5:1 frame on desktop and a 2.3:1 frame on small screens.
- **GitHub README** — Link an image to the live card. GitHub displays [exported previews](TECHNIQUES.md#5-animated-portfolio-cards) and does not run the embedded JavaScript.

### Embed your own text

In [Mercury Typography](https://mtsk-studio.github.io/profile-cards/#demo3), enter a name or short phrase in **Card text**, choose a metal with the corner dot, then select **Copy embed**. Paste the HTML into a site that allows iframes from `mtsk-studio.github.io` and JavaScript inside them. The card stays interactive. Visitors see the text without an editor.

This example displays **HELLO WORLD**. Replace `HELLO%20WORLD` with your URL-encoded text. Add `&amp;finish=gold` or `&amp;finish=copper` to start with a different finish.

```html
<iframe
  title="Mercury Typography"
  src="https://mtsk-studio.github.io/profile-cards/demo3/01-mercury-typography.html?text=HELLO%20WORLD"
  loading="lazy"
  style="display:block;width:100%;aspect-ratio:3.5;border:0"
></iframe>
```

Short names give the clearest results. The card takes up to 24 characters and uses the visitor’s fonts, so scripts and emoji can vary by device. An empty value defaults to MTSK. Text travels in the public URL.

## Credits and attribution

Demo 1 was inspired by [MindDock’s Off-Axis Projection Demo](https://github.com/MindDock/off-axis-demo).

MTSK Studio developed these scenes with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

The [MIT License](LICENSE) covers MTSK Studio’s original code. This collection includes no upstream models or textures.
