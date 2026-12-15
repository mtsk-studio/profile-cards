# Profile Cards

<a href="https://mtsk-studio.github.io/profile-cards/">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.webp" width="100%" alt="05 / MTSK Studio - Profile Cards. Mercury Typography, Gyro Bloom and Meridian Drift rotate through the stack.">
</picture>
</a>

**25 animated cards for profiles, portfolios and websites.** Each card is a single HTML file you can open offline or embed on your site. No build step or camera access is required.

**[Browse the gallery](https://mtsk-studio.github.io/profile-cards/)** · [Use a card](#use-a-card) · [Embed Mercury](#customize-mercury-typography) · [Card catalog](#card-catalog) · [Create with AI](#create-with-ai) · [Technical guide](TECHNIQUES.md)

[![Gyro Bloom](docs/covers/gyro-bloom.webp)](https://mtsk-studio.github.io/profile-cards/#demo1/gyro-bloom) | [![Meridian Drift](docs/covers/meridian-drift.webp)](https://mtsk-studio.github.io/profile-cards/#demo2/meridian-drift) | [![Mercury Typography](docs/covers/01-mercury-typography.webp)](https://mtsk-studio.github.io/profile-cards/#demo3) | [![Kyoto After Rain](docs/covers/01-kyoto-after-rain.webp)](https://mtsk-studio.github.io/profile-cards/#demo4) | [![Event Horizon](docs/covers/01-event-horizon.webp)](https://mtsk-studio.github.io/profile-cards/#demo5)
:---: | :---: | :---: | :---: | :---:
[Mechanical](https://mtsk-studio.github.io/profile-cards/#demo1) | [Illustrated](https://mtsk-studio.github.io/profile-cards/#demo2) | [Mercury](https://mtsk-studio.github.io/profile-cards/#demo3) | [Paper Kyoto](https://mtsk-studio.github.io/profile-cards/#demo4) | [Cosmic Rift](https://mtsk-studio.github.io/profile-cards/#demo5)

## Use a card

Choose a card in the [gallery](https://mtsk-studio.github.io/profile-cards/) and select **Download card**. Open the file in your browser to try it offline.

**On a website**, upload the file alongside your page and use an iframe. This example uses [Gyro Bloom](https://mtsk-studio.github.io/profile-cards/#demo1/gyro-bloom).

```html
<iframe src="./gyro-bloom.html" title="Gyro Bloom" loading="lazy"
  style="display:block;width:100%;aspect-ratio:1440/370;border:0"></iframe>
```

**In a GitHub README**, use a linked image. GitHub shows the preview and opens the interactive card when someone follows the link. Choose a [cover image](docs/covers) or [export your own animation](TECHNIQUES.md#capture-and-publish).

<details>
<summary>Copy a GitHub README example</summary>

```md
[![Gyro Bloom](https://raw.githubusercontent.com/mtsk-studio/profile-cards/main/docs/covers/gyro-bloom-wide.webp)](https://mtsk-studio.github.io/profile-cards/#demo1/gyro-bloom)
```

</details>

<details>
<summary>Card sizes and browser support</summary>

The gallery uses these width-to-height ratios. For an iframe, set CSS `aspect-ratio` to the corresponding fraction, such as `2.56 / 1`.

| Collection | Default ratio | Smaller screens |
| --- | --- | --- |
| Mechanical and Illustrated | 1440 / 370 | Same at all widths |
| Mercury | 3.5 / 1 | 2.3 / 1 at 730 px or less |
| Paper Kyoto | 2.56 / 1 | 1.8 / 1 at 561–820 px, 1.19 / 1 at 560 px or less |
| Cosmic Rift | 2.38 / 1 | 1.8 / 1 at 561–820 px, 1.16 / 1 at 560 px or less |

Use a browser with WebGL 2 for the full collection. Illustrated has a software fallback, Mercury Typography can switch to Canvas 2D, and Cosmic Rift shows a still image when WebGL 2 is unavailable. To compare all five Illustrated cards offline, keep the [comparison page](Demo%202/index.html) alongside its five HTML files.

</details>

## Customize Mercury Typography

[Open the editor](https://mtsk-studio.github.io/profile-cards/#demo3), enter up to 24 characters or paste a logo, then choose a metal and select **Copy embed**. Choose **With card** for the full scene. For a transparent background, select **Text only** or **Logo only**.

Try **Copy embed → Interaction and motion → Wide push**. Move through the gap between the T and S in MTSK. Increase **Radius** to reach more of each letter or **Push strength** to move the same particles farther. **Scatter strength** controls the tap burst separately. Preview the result, then choose **Copy code**.

Choose **Assemble** to gather the droplets or **Fade in** to reveal the metal gradually over 1.9 seconds at normal speed. Press **Replay intro** to watch again. From **None**, **Play intro** selects Assemble. Choose **None** again to start with the finished artwork.

Under **Typography**, start typing a font name. Prefix matches appear first. Select a result with a tap or use the arrow keys and Enter. You can also enter a custom installed family. Mercury never downloads fonts. **Font weight** controls stroke thickness. Try 400 for regular or 700 for bold.

To make the card a link, enter a full address under **Link**. A double-click or double-tap opens the destination in a new tab. Choose **Ripple** or **Scatter** for the single tap. You can still hover and drag without leaving the page.

### Add Mercury to a website

Load the script once per page. Add a `<mercury-card>` wherever you want a design.

```html
<script defer src="https://cdn.jsdelivr.net/gh/mtsk-studio/profile-cards@4be17cf5808634d5694e7cc46a4d141884ba02da/mercury.js"
  integrity="sha384-M+ML/eP6nFzSUS7qPKEqOIfLjHPEhBbq8x+WaxH4Xw0o7itXtVLMhyMAi3CESN1Z"
  crossorigin="anonymous"></script>
<mercury-card text="MTSK" finish="gold" mode="text"
  radius="90" strength="4" box="viewport" trigger="double"></mercury-card>
```

Set `finish` to `silver`, `gold` or `copper`. Use `mode="card"` to add the background, droplets and metal switch. By default the card follows the available width and uses a 3.5 : 1 banner. In **Copy embed → Size and layout**, try a square, portrait or custom container before copying the code.

This snippet loads [a fixed version of mercury.js](https://github.com/mtsk-studio/profile-cards/blob/4be17cf5808634d5694e7cc46a4d141884ba02da/mercury.js) through jsDelivr. The browser checks the file against the integrity hash. The embed makes no requests to GitHub Pages.

<details>
<summary>All 27 Mercury attributes</summary>

Use these attributes on `<mercury-card>`. Omit any you want Mercury to choose. To change a value on a live card, use `card.setAttribute('radius', '90')`. Use `card.removeAttribute('radius')` to restore automatic sizing.

| Artwork and finish | Values and behavior |
| --- | --- |
| `text` | Up to 24 grapheme clusters, including emoji. Defaults to `MTSK`. |
| `logo` | PNG data URL generated by the editor. Takes precedence over text. Remove it to show text again. |
| `mode` | `card` (default) shows the full scene. `text` leaves just the lettering or logo on transparency. |
| `finish` | `silver` (default), `gold` or `copper`. |
| `color` | Six-digit hex such as `#8a60ed`. Overrides the metal finish and hides the switch. |
| `background` | Six-digit hex such as `#101827`. Omit for studio lighting. Applies to card mode. |
| `reflection` | `low`, `normal` (default) or `high` for softer or stronger highlights. |
| `droplets` | `yes` (default) or `no` for decorative side droplets in card mode. |
| `switch` | `yes` (default) or `no` for the corner metal selector on interactive cards. |

| Type and layout | Values and behavior |
| --- | --- |
| `font` | One installed family, e.g. `Georgia` or `monospace`. The browser supplies fallback glyphs. |
| `weight` | 100–1000. Available weights depend on the font. |
| `spacing` | −20 to 100 in the 210 px source lettering before fitting. Right-to-left text keeps its natural spacing. |
| `layout` | `auto` (default), `horizontal` or `vertical`. Logos retain their proportions. |
| `align` | `left`, `center` (default) or `right` inside the card. |
| `valign` | `top`, `middle` (default) or `bottom`. |
| `padding` | 0–40 as a percentage of the shorter side. The renderer keeps a small safety margin. |

| Motion and input | Values and behavior |
| --- | --- |
| `interactive` | `yes` (default) or `no`. Disabling interaction leaves the intro and ambient motion available. |
| `radius` | 1–2000 CSS pixels around a pointer or touch. Omit for a radius that scales with the card. |
| `strength` | 0–20, default 1. Controls local displacement. Zero keeps tap scatter available. |
| `scatter-strength` | 0.1–5, default 1. Controls the burst independently of the cursor. Larger values send more droplets toward the perimeter. |
| `box` | `yes` (default) keeps motion inside the card. `no` uses the surrounding section. `viewport` uses the entire visible page. Both wider options require the JavaScript component. |
| `trigger` | Without a link, `double` (default) or `tap` selects the scatter gesture. With a link, `double` gives a single-tap ripple and `tap` gives a single-tap scatter. Enter scatters when the interactive canvas has focus. |
| `recovery` | 0.4–12 seconds at normal speed, default 2.26. Sets the return timing. Local spring motion settles gradually. |
| `speed` | 0.1–4, default 1. Multiplies playback speed, including recovery. |
| `intro` | `none` (embed default), `assemble` or `fade`. Reduced motion skips automatic intros. Use `card.replay()` for an explicit replay, such as a button press. |
| `quality` | `auto` (default) keeps a little liquid texture. `high` follows the smooth text or logo outline as it settles. Use `low` to reduce graphics work. |
| `href` | Full HTTP or HTTPS address. Double-tap or double-click to open a new tab, even with `interactive="no"`. A single tap never navigates. Keyboard users can focus the link and press Enter. |

</details>

<details>
<summary>Scatter across a header, section or the full viewport</summary>

In **Copy embed**, choose **Simple HTML** or **Self-hosted JavaScript**, then set **Scatter** to **Across the section** and **Trigger** to **Double tap**. With the script above loaded, this example works like the [interactive 404 heading](https://mtsk-studio.github.io/404/).

```html
<header data-mercury-scope style="padding:48px 0">
  <mercury-card text="404" mode="text" finish="silver"
    box="no" trigger="double" style="max-width:420px"></mercury-card>
</header>
```

- `box="yes"` keeps the metal inside the card. This is the default.
- `box="no"` lets droplets travel across the visible area of the nearest ancestor marked `data-mercury-scope`. Without a marker, Mercury uses the closest header, section, article or dialog, then the viewport. Choose an area larger than the card.
- `box="viewport"` lets particles move across the visible page even inside a small header. It applies to hover, drag and bursts. Links underneath remain clickable.
- Without a destination, `trigger="double"` scatters on a double-tap or double-click. With `box="no"`, a single tap or click pushes the nearby metal outward in a wider ripple.
- `trigger="tap"` scatters on a single tap or click. Both trigger options work in all four embed formats. Press Enter while the canvas has focus to scatter from the keyboard.

Input starts inside the card. Use `mode="text"` for a transparent background. A plain iframe can only paint inside its own bounds.

</details>

<details>
<summary>Size, position and wrap your lettering</summary>

For a small header logo, select **Text only**, set **Max width** to 180 px and choose **Right** under **Card position**. Mercury fits the artwork inside the card and keeps the letters or logo in proportion. With the script above loaded once, these examples work independently.

```html
<!-- Small logo at the right edge of a header -->
<mercury-card text="NOVA" mode="text" layout="horizontal"
  style="display:block;width:min(100%,180px);margin-left:auto"></mercury-card>

<!-- Square that scales with its column -->
<mercury-card text="NOVA" style="--mercury-ratio:1"></mercury-card>

<!-- Stacked letters inside a portrait panel -->
<div style="width:min(100%,240px);height:480px">
  <mercury-card text="NOVA" layout="vertical" padding="10"
    style="display:block;width:100%;height:100%"></mercury-card>
</div>
```

- **Shape** — Set `--mercury-ratio` to width divided by height, such as `0.5` for a portrait. For **Fill container**, give the parent a height. A plain iframe uses CSS `aspect-ratio` directly.
- **Lettering** — `layout="auto"` wraps to fit. Use `horizontal` to keep one line or `vertical` to stack upright characters. Short names work best in a single column. Logos always keep their proportions.
- **Alignment** — Set `align` to `left`, `center` or `right`, and `valign` to `top`, `middle` or `bottom`. The default is centered on both axes.
- **Padding** — `padding="10"` leaves 10% of the shorter side around the artwork. Omit it for automatic spacing.

Already using Mercury? Copy a fresh snippet to get these controls. Older pinned scripts and downloaded files keep their original behavior.

</details>

### Choose a delivery method

| Copy embed option | Best fit |
| --- | --- |
| **Simple HTML** | Load the pinned script above once and reuse it across cards. |
| **Self-contained iframe** | Paste one complete snippet with the artwork and code included. The editor must allow `srcdoc` and scripts. |
| **Self-hosted JavaScript** | Download `mercury.js` and serve it alongside your page. One local copy supports multiple cards. |
| **Self-hosted iframe** | Download the customized HTML and use its URL as the iframe `src`. |

<details>
<summary>Self-hosting, artwork and export options</summary>

Save [mercury.js](mercury.js) next to your HTML file to run the component without a CDN.

```html
<script defer src="./mercury.js"></script>
<mercury-card text="MTSK" finish="silver" mode="card"></mercury-card>
```

Your site must allow the script and its frame. See [Mercury distribution](TECHNIQUES.md#mercury-distribution) for hosting requirements and version updates.

- **Artwork** — The editor accepts PNG, JPEG and WebP files up to 10 MB. A transparent PNG works best. The editor processes images locally and can remove a flat background. Embedded logos are visible in the code.
- **Text** — Long names wrap to fit. Emoji details depend on the device's fonts.
- **Download card** — Save the interactive design as standalone HTML.
- **PNG** — Export the assembled text or logo on transparency.
- **JPEG** — Capture the current scene, including its background and droplets.

</details>

## Card catalog

Expand a collection and select a card name to try it live. The **HTML** links open the standalone source files.

<details>
<summary><strong>Demo 1 · Mechanical</strong> — 16-second loops</summary>

| Live card | Scene | Source |
| --- | --- | --- |
| 01 [Monolith Relay](https://mtsk-studio.github.io/profile-cards/#demo1/monolith-relay) | Chrome blades orbit a glass core. | [HTML](Demo%201/monolith-relay.html) |
| 02 [Gyro Bloom](https://mtsk-studio.github.io/profile-cards/#demo1/gyro-bloom) | A mechanical lotus opens around a sapphire crystal. | [HTML](Demo%201/gyro-bloom.html) |
| 03 [Astra Axis](https://mtsk-studio.github.io/profile-cards/#demo1/astra-axis) | Nested rings turn around a gyroscope. | [HTML](Demo%201/astra-axis.html) |
| 04 [Tesseract Forge](https://mtsk-studio.github.io/profile-cards/#demo1/tesseract-forge-blue) | A rotating cube reveals a second frame inside it. | [HTML](Demo%201/tesseract-forge-blue.html) |
| 05 [Helix Drive](https://mtsk-studio.github.io/profile-cards/#demo1/helix-drive) | Two helical blades spin inside a braced housing. | [HTML](Demo%201/helix-drive.html) |

</details>

<details>
<summary><strong>Demo 2 · Illustrated</strong> — 16-second loops</summary>

| Live card | Scene | Source |
| --- | --- | --- |
| 01 [Meridian Drift](https://mtsk-studio.github.io/profile-cards/#demo2/meridian-drift) | Airships cross a mountain valley. | [HTML](Demo%202/meridian-drift.html) |
| 02 [Bathyal Echo](https://mtsk-studio.github.io/profile-cards/#demo2/bathyal-echo) | A research submersible descends into a trench. | [HTML](Demo%202/bathyal-echo.html) |
| 03 [Copper Transit](https://mtsk-studio.github.io/profile-cards/#demo2/copper-transit) | A locomotive threads its way through a canyon. | [HTML](Demo%202/copper-transit.html) |
| 04 [Aster Archive](https://mtsk-studio.github.io/profile-cards/#demo2/aster-archive) | An observatory passes a ringed planet. | [HTML](Demo%202/aster-archive.html) |
| 05 [Tidal Courier](https://mtsk-studio.github.io/profile-cards/#demo2/tidal-courier) | A sailing vessel approaches a lighthouse. | [HTML](Demo%202/tidal-courier.html) |

</details>

<details>
<summary><strong>Demo 3 · Mercury</strong> — Interactive liquid metal</summary>

Tap the corner dot to cycle between silver, gold and rose copper.

| Live card | Try it | Source |
| --- | --- | --- |
| 01 [Mercury Typography](https://mtsk-studio.github.io/profile-cards/#demo3/01-mercury-typography) | Drag through the letters or double-tap to scatter them. | [HTML](Demo%203/01-mercury-typography.html) |
| 02 [Liquid Memory](https://mtsk-studio.github.io/profile-cards/#demo3/02-liquid-memory) | Split and merge drops. Pinch or scroll to resize them. | [HTML](Demo%203/02-liquid-memory.html) |
| 03 [Living Mirror](https://mtsk-studio.github.io/profile-cards/#demo3/03-living-mirror) | Tap for a ripple or hold to raise the surface. | [HTML](Demo%203/03-living-mirror.html) |
| 04 [Ferrofluid](https://mtsk-studio.github.io/profile-cards/#demo3/04-ferrofluid) | Guide the magnetic peaks and pinch to change their spacing. | [HTML](Demo%203/04-ferrofluid.html) |
| 05 [Mercury Rain](https://mtsk-studio.github.io/profile-cards/#demo3/05-mercury-rain) | Drag a drop to collect falling rain until it gets too heavy. | [HTML](Demo%203/05-mercury-rain.html) |

</details>

<details>
<summary><strong>Demo 4 · Paper Kyoto</strong> — Layered paper scenes</summary>

Move your pointer or drag to look between the paper layers. Pinch or scroll to adjust the depth.

| Live card | Try it | Source |
| --- | --- | --- |
| 01 [Kyoto After Rain](https://mtsk-studio.github.io/profile-cards/#demo4/01-kyoto-after-rain) | Light a lantern or tap wet stones to send out ripples. | [HTML](Demo%204/01-kyoto-after-rain.html) |
| 02 [The Thousand Gates](https://mtsk-studio.github.io/profile-cards/#demo4/02-the-thousand-gates) | Travel through the gates and swipe to scatter maple leaves. | [HTML](Demo%204/02-the-thousand-gates.html) |
| 03 [Sakura in the Wind](https://mtsk-studio.github.io/profile-cards/#demo4/03-sakura-in-the-wind) | Shake petals loose or tap the pond to call the koi. | [HTML](Demo%204/03-sakura-in-the-wind.html) |
| 04 [The Origami Sky](https://mtsk-studio.github.io/profile-cards/#demo4/04-the-origami-sky) | Drag the sun or tap a crane to unfold it. | [HTML](Demo%204/04-the-origami-sky.html) |
| 05 [Lanterns of the Floating City](https://mtsk-studio.github.io/profile-cards/#demo4/05-lanterns-of-the-floating-city) | Grow a lantern and release it, or tap the sky for fireworks. | [HTML](Demo%204/05-lanterns-of-the-floating-city.html) |

</details>

<details>
<summary><strong>Demo 5 · Cosmic Rift</strong> — Interactive space scenes</summary>

Pinch or scroll to zoom. In a standalone card, press **Space** to pause or resume and **R** to reset the scene.

| Live card | Try it | Source |
| --- | --- | --- |
| 01 [Event Horizon](https://mtsk-studio.github.io/profile-cards/#demo5/01-event-horizon) | Orbit the black hole and hold to intensify its gravity. | [HTML](Demo%205/01-event-horizon.html) |
| 02 [Planetfall](https://mtsk-studio.github.io/profile-cards/#demo5/02-planetfall) | Spin the planet and pull a fragment from its crust. | [HTML](Demo%205/02-planetfall.html) |
| 03 [Stellar Nursery](https://mtsk-studio.github.io/profile-cards/#demo5/03-stellar-nursery) | Gather gas, then release it to ignite a star. | [HTML](Demo%205/03-stellar-nursery.html) |
| 04 [The Rift](https://mtsk-studio.github.io/profile-cards/#demo5/04-the-rift) | Pull the edges apart and hold to cross the portal. | [HTML](Demo%205/04-the-rift.html) |
| 05 [Orbital Silence](https://mtsk-studio.github.io/profile-cards/#demo5/05-orbital-silence) | Tilt the rings and fling a piece of ice into space. | [HTML](Demo%205/05-orbital-silence.html) |

</details>

## Create with AI

Use the [design prompt and example replies](AI-PROMPT.md) to build a new card. The prompt asks your coding assistant to review the examples and wait for your choice before writing code.

<details>
<summary>Copy the full prompt</summary>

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

</details>

The [technical guide](TECHNIQUES.md) covers rendering, interaction, performance, exports and testing for all five collections.

## Credits and attribution

MTSK Studio developed the cards with OpenAI ChatGPT and Codex CLI. Astra generated Astra Axis, Meridian Drift and the first version of Gyro Bloom.

- **Demo 1 · Mechanical** was inspired by [MindDock’s off-axis projection demo](https://github.com/MindDock/off-axis-demo).
- **Demo 4 · Paper Kyoto** bundles [Three.js](https://github.com/mrdoob/three.js) and its MIT license.

See the [repository license](LICENSE) and [attribution notes](TECHNIQUES.md#attribution) before redistributing the code.
