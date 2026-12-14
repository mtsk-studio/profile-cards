# Dimensional Cards

<a href="https://github.com/mtsk-studio">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/dimensional-cards.webp" width="100%" alt="Dimensional Cards - animated Gyro Bloom project preview">
</picture>
</a>

Animated 3D cards for profiles, portfolios and websites. Each card is a standalone HTML file with a 16-second loop. The perspective moves automatically, with no webcam or external libraries.

**[Preview the cards](https://mtsk-studio.github.io/dimensional-cards/)** · [Create your own scene](AI-PROMPT.md) · [How the projection works](TECHNIQUES.md)

## Demo 1 · Mechanical cards

| Source | Inside the chamber |
| --- | --- |
| [Monolith Relay](Demo%201/monolith-relay.html) | Chrome blades surround a luminous glass core. |
| [Gyro Bloom](Demo%201/gyro-bloom.html) | A mechanical lotus opens around a sapphire crystal. |
| [Astra Axis](Demo%201/astra-axis.html) | Nested metal rings turn around a central gyroscope. |
| [Tesseract Forge · Blue Grid](Demo%201/tesseract-forge-blue.html) | Machined cube frames rotate around a faceted core. |
| [Helix Drive](Demo%201/helix-drive.html) | Twin helical blades spin inside a braced housing. |

## Demo 2 · Illustrated cards

| Source | Through the window |
| --- | --- |
| [Meridian Drift](Demo%202/meridian-drift.html) | Two airships pass above distant mountain ridges. |
| [Bathyal Echo](Demo%202/bathyal-echo.html) | A research submersible explores an ocean trench. |
| [Copper Transit](Demo%202/copper-transit.html) | A streamlined locomotive crosses a canyon. |
| [Aster Archive](Demo%202/aster-archive.html) | An orbital observatory passes a ringed planet. |
| [Tidal Courier](Demo%202/tidal-courier.html) | A sailing vessel passes a lighthouse on a rocky coast. |

## Use a card

- **Locally** — Download a card’s HTML file and open it in a browser. Demo 1 requires WebGL 2. Demo 2 includes a software fallback and a [comparison page](Demo%202/index.html).
- **On a website** — Embed the HTML in an iframe with a 1440 × 370 aspect ratio. Embedded cards target 30 FPS and pause when hidden or off screen.
- **In a GitHub README** — [Export an animated image](TECHNIQUES.md#5-animated-portfolio-cards). The preview above uses AVIF with a WebP fallback.

## Credits and attribution

Demo 1 was inspired by [MindDock’s Off-Axis Projection Demo](https://github.com/MindDock/off-axis-demo).

MTSK Studio developed these scenes with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

The [MIT License](LICENSE) covers MTSK Studio’s original code. This collection includes no upstream models or textures.
