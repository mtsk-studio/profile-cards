# Off-Axis Studio

<a href="https://github.com/mtsk-studio">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/off-axis-studio-mobile-rounded.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/off-axis-studio-standard-rounded.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/off-axis-studio-standard.webp" width="100%" alt="Off-Axis Studio - animated Gyro Bloom project preview">
</picture>
</a>

Ten standalone scenes turn a fixed frame into a window. A moving virtual eye reveals depth as the animation loops. No webcam, installation or external libraries required.

**[Open the gallery](https://mtsk-studio.github.io/off-axis-studio/)** · [Create your own scene](AI-PROMPT.md) · [How the projection works](TECHNIQUES.md)

## Demo 1 · Mechanical scenes

[Play Demo 1](https://mtsk-studio.github.io/off-axis-studio/#demo1) or select a source file below. These scenes require WebGL 2.

| Source | Inside the chamber |
| --- | --- |
| [Monolith Relay](Demo%201/monolith-relay.html) | Chrome blades surround a luminous glass core. |
| [Gyro Bloom](Demo%201/gyro-bloom.html) | A mechanical lotus opens around a sapphire crystal. |
| [Astra Axis](Demo%201/astra-axis.html) | Nested metal rings turn around a central gyroscope. |
| [Tesseract Forge · Blue Grid](Demo%201/tesseract-forge-blue.html) | Machined cube frames rotate around a faceted core. |
| [Helix Drive](Demo%201/helix-drive.html) | Twin helical blades spin inside a braced housing. |

## Demo 2 · Meridian banners

[Play Demo 2](https://mtsk-studio.github.io/off-axis-studio/#demo2) to see illustrated landscapes move behind a fixed title panel. Each banner includes a software renderer for browsers without WebGL.

| Source | Through the window |
| --- | --- |
| [Meridian Drift](Demo%202/meridian-drift.html) | Two airships pass above distant mountain ridges. |
| [Bathyal Echo](Demo%202/bathyal-echo.html) | A research submersible explores an ocean trench. |
| [Copper Transit](Demo%202/copper-transit.html) | A streamlined locomotive crosses a canyon. |
| [Aster Archive](Demo%202/aster-archive.html) | An orbital observatory passes a ringed planet. |
| [Tidal Courier](Demo%202/tidal-courier.html) | A sailing vessel passes a lighthouse on a rocky coast. |

## Use a scene

- **Locally** — Download a scene’s HTML file and open it in a browser. To compare all five banners, download the [Demo 2 folder](Demo%202) with the repository and open [index.html](Demo%202/index.html).
- **On a website** — Embed the HTML in an iframe with a 1440 × 370 aspect ratio. Each scene targets 30 FPS and pauses when hidden or off screen.
- **In a GitHub README** — [Export an animated image](TECHNIQUES.md#5-animated-portfolio-cards). The preview above uses AVIF with a WebP fallback.

## Credits and attribution

[MindDock’s Off-Axis Projection Demo](https://github.com/MindDock/off-axis-demo) inspired the fixed window and asymmetric projection. MindDock tracks the viewer with a webcam. This independent implementation follows a scripted 16-second path.

MTSK Studio developed these scenes with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

The [MIT License](LICENSE) covers MTSK Studio’s original code. No MindDock source, models or textures are bundled here. Check the upstream terms separately, including the [Bronze Horse credit](https://github.com/MindDock/off-axis-demo/blob/main/license.txt) and [Harbinger credit](https://github.com/MindDock/off-axis-demo/blob/main/models/d.s.s._harbinger_battle_cruiser/license.txt).
