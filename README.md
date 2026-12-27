# Profile Cards

<a href="https://mtsk-studio.github.io/profile-cards/">
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2-mobile.avif">
  <source type="image/avif" srcset="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.avif">
  <img src="https://raw.githubusercontent.com/mtsk-studio/mtsk-studio/main/assets/profile-cards-v2.webp" width="100%" alt="05 / MTSK Studio - Profile Cards. Mercury Typography, Gyro Bloom and Meridian Drift rotate through the stack.">
</picture>
</a>

**25 animated cards for profiles, portfolios and websites.** Each card is a single HTML file you can open offline or embed on your site. No build step or camera access is required.

**[Browse the gallery](https://mtsk-studio.github.io/profile-cards/)** · [Use a card](#use-a-card) · [Embed Mercury](#customize-mercury-typography) · [Mercury settings](#mercury-settings-and-examples) · [Card catalog](#card-catalog) · [Create with AI](#create-with-ai) · [Technical guide](TECHNIQUES.md)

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

[Open Mercury Typography](https://mtsk-studio.github.io/profile-cards/#demo3) to turn text, emoji or a logo into liquid metal. Hover or drag to move the metal. Double-click or double-tap to scatter it. The editor and the `<mercury-card>` Web Component work with **Demo 3, card 01**.

1. **Choose the artwork.** Enter up to 24 characters in **Card text**, paste an image or select **Use logo**. Pick Silver, Gold, Rose copper or Rose gold.
2. Select **Copy embed**. Choose **With card** for the full scene. For a transparent background, choose **Text only** or **Logo only**. Test the result in the live preview.
3. **Choose a format** and select **Copy code**. For a self-hosted format, download the matching file from the same panel.

### Add Mercury to a website

Paste this HTML into a page that allows scripts and frames. Change `text` to your own name. Load the script once per page, even if you add several cards.

```html
<script defer src="https://cdn.jsdelivr.net/gh/mtsk-studio/profile-cards@3175e7a3f4861b9123e96c7e9266cbe68e2b1e11/mercury.js"
  integrity="sha384-kweYMB/2RyGwp6033kw6XqMOCsQbjp4Ye0pYaJ9KVwACO/z8aYmQpd1oSiyyOFcE"
  crossorigin="anonymous"></script>

<mercury-card text="MTSK Studio" finish="silver" mode="text"
  quality="high" box="yes" trigger="double"
  style="display:block;width:100%;max-width:420px"></mercury-card>
```

This example gives you smooth silver lettering with a transparent background. The metal stays inside the element. Change `mode` to `card` for the studio background, side droplets and finish switch.

### Choose a delivery method

| Copy embed format | What to publish | Scatter area |
| --- | --- | --- |
| **Simple HTML** | Paste the script and component. jsDelivr serves the pinned file. | Card, section or viewport |
| **Self-hosted JavaScript** | Download `mercury.js` and serve it next to your page. | Card, section or viewport |
| **Self-contained iframe** | Paste the entire snippet. It includes the artwork and code. Your site must allow `srcdoc` and scripts. | Card only |
| **Self-hosted iframe** | Download `mercury-typography.html` and point the iframe’s `src` to it. | Card only |

Mercury uses built-in browser APIs and requires no third-party libraries. The CDN example loads [a fixed version of mercury.js](https://github.com/mtsk-studio/profile-cards/blob/3175e7a3f4861b9123e96c7e9266cbe68e2b1e11/mercury.js) independently of GitHub Pages. To upgrade, copy a fresh snippet, replacing the script URL and integrity hash together. For self-hosted embeds, replace the downloaded file. See [hosting and build notes](TECHNIQUES.md#mercury-distribution).

### Mercury settings and examples

Load the [Mercury script](#add-mercury-to-a-website) once before trying the examples. The self-hosted example includes its own script tag.

<details>
<summary><strong>Live examples</strong> · MTSK Studio and the 404 heading</summary>

**[Gallery header](https://mtsk-studio.github.io/profile-cards/)** · The live MTSK Studio mark combines the icon and lettering into one image so they scatter together. To recreate it with your own branding, upload a transparent PNG containing both, choose **Logo only**, then select **High · Smooth edges** and **Inside the card**. The gallery adds its own single-click Home shortcut in [gallery.js](docs/gallery.js).

**[404 heading](https://mtsk-studio.github.io/404/)** · The silver digits scatter across the header and stop before the collection. Put `data-mercury-scope` on the element that should contain the effect.

```html
<header data-mercury-scope style="padding:48px 0">
  <mercury-card text="404" finish="silver" mode="text" quality="high"
    layout="horizontal" align="left" padding="3" box="no" trigger="double"
    style="display:block;width:min(100%,430px);--mercury-ratio:2.6"></mercury-card>
</header>
<!-- Place the collection and its divider outside the header. -->
```

</details>

<details>
<summary><strong>Interaction</strong> · Hover, touch, scatter boundaries and links</summary>

Under **Interaction and motion**, try **Wide push** and move between the T and S in MTSK. Increase **Radius** to reach both letters. Increase **Push strength** to move the same droplets farther. **Scatter strength** controls the burst separately. Droplets launch from the tap point with different speeds and return in stages.

To make each tap stronger, choose **Single tap**, set **Starting scatter** to `0.3` and **Scatter steps** to `5`. The first tap uses 30% of the selected strength and the fifth reaches full strength. Pause for longer than **Scatter reset** (1.8 seconds by default) to start over. On a scrolling page, enable **Allow vertical page scrolling on touch** so visitors can swipe up or down over the card.

```html
<mercury-card text="NOVA" finish="rose-gold" trigger="tap"
  scatter-start="0.3" scatter-steps="5" scatter-reset="1800"
  scroll="yes"></mercury-card>
```

| Preset | Radius | Push strength | Scatter strength | Recovery |
| --- | --- | --- | --- | --- |
| Default | Automatic | 1 | 1 | 2.26 s |
| Wide push | 90 px | 4 | 1 | 2.26 s |
| Big burst | 140 px | 7 | 2 | 3 s |

All three presets enable pointer input and set the four values above. **Wide push** and **Big burst** select **Full viewport** when the format supports it. **Default** returns scatter to the card. Your tap progression, reset interval, link delay and playback speed stay unchanged. Use **Reset settings** to restore all defaults.

- **Inside the card** (`box="yes"`) keeps all motion within the card, including on transparent artwork.
- **Across the section** (`box="no"`) uses the nearest ancestor marked `data-mercury-scope`. Without a marker, Mercury looks for a surrounding `header`, `section`, `article` or `dialog`, then falls back to the viewport.
- **Full viewport** (`box="viewport"`) lets droplets spread across the visible page. Input still starts inside the card. The temporary drawing layer lets clicks through to the page underneath.

**Link → Destination URL** accepts a full HTTP or HTTPS address. With a valid link, **Trigger** becomes **Single tap**. Pick **Ripple** or **Scatter** for the first tap. A nearby second tap scatters the metal and starts the **Link delay** (350 ms by default). A nearby third tap before the delay ends cancels navigation and applies the configured single-tap reaction, starting a fresh sequence. Set **Link delay** to `0` to open immediately on the second tap. Dragging cancels a pending link. If the browser blocks a timer-opened tab, Mercury pulses the ↗ link and explains that it can be selected to continue. The separate link remains keyboard accessible; pressing Enter opens it immediately.

| Destination | `trigger` | Single click or tap | Double-click or double-tap |
| --- | --- | --- | --- |
| None | `double` | Local reaction | Scatter |
| None | `tap` | Scatter | Repeat the burst |
| Set | `double` | Ripple | Scatter, then open after the delay |
| Set | `tap` | Scatter | Scatter, then open after the delay |

```html
<mercury-card text="Portfolio" finish="gold" href="https://example.com/"
  trigger="double" intro="fade" quality="high"></mercury-card>
```

With the interactive canvas focused, press **Enter** to scatter, **Space** to pause or resume and **R** to reset. To open a destination with the keyboard, focus the separate ↗ link and press **Enter**. With `interactive="no"`, pointer motion and scatter are disabled. A configured link still opens on a double-tap or double-click.

</details>

<details>
<summary><strong>Appearance</strong> · Fonts, logos, intros, quality and exports</summary>

- **Typography** · Type a font name to see prefix matches first. Select a result by clicking, tapping or using the arrow keys and Enter. **Font weight** sets stroke thickness, such as 400 for regular and 700 for bold. Mercury uses fonts available on the visitor’s device. If a font is missing, the editor warns you and keeps your selection in the code. Emoji details can vary by device.
- **Logos** · Paste or upload a PNG, JPEG or WebP up to 10 MB. The editor processes it locally, fits it within 960 × 640 pixels and can remove a flat background. Use a transparent PNG for a precise outline. The exported code includes the image. Choose **Use text** to return to lettering.
- **Metal and background** · Adjust reflection or pick a custom metal color. A custom color hides the finish switch. The background, decorative droplets and switch appear only in **With card** mode.
- **Intro** · **Assemble** gathers droplets into the artwork. **Fade in** reveals it over 1.9 seconds at normal speed. Choose **Replay intro** to repeat either effect. **Play intro** from **None** selects Assemble. Choose None again to start fully formed. Reduced motion skips automatic intros.
- **Quality** · **Automatic** keeps a little liquid texture. **High** smooths the settled outline and suits small logos and lettering. **Low power** reduces rendering work. On slow WebGL devices, Mercury paces drawing to keep input responsive while retaining your selected resolution and particle detail.

| Download | Result |
| --- | --- |
| **Download card** | Standalone interactive HTML with your artwork and settings. Customized files preserve the shape, maximum width and position. Scatter stays within the card. |
| **PNG** | Assembled text or logo on transparency, even during a burst. |
| **JPEG** | Full scene inside the card, including the background and any enabled side droplets. |

</details>

<details>
<summary><strong>Layout and JavaScript</strong> · Sizing, positioning and live updates</summary>

The component fills the available width with a default width-to-height ratio of 3.5. Under **Size and layout**, set **Max width** to enable **Card position**. This positions the entire card. Use **Text or logo** and **Vertical** to align the artwork inside it.

**Open standalone** and customized **Download card** files fit the chosen shape inside the browser window. For example, a right-aligned square with a 300 px maximum width stays 300 × 300 px when there is room and shrinks proportionally on smaller screens. **Fill container** uses the available height instead. The unmodified MTSK download keeps its built-in text editor.

```html
<!-- A compact wordmark at the right of a header -->
<mercury-card text="NOVA" mode="text" layout="horizontal" quality="high"
  style="display:block;width:min(100%,180px);margin-left:auto"></mercury-card>

<!-- A square that scales with its column -->
<mercury-card text="NOVA" style="--mercury-ratio:1"></mercury-card>

<!-- A portrait panel with upright, stacked letters -->
<div style="width:min(100%,240px);height:480px">
  <mercury-card text="NOVA" layout="vertical" padding="10"
    style="display:block;width:100%;height:100%"></mercury-card>
</div>
```

Set `--mercury-ratio` to width divided by height, or use CSS `aspect-ratio` directly on a plain iframe. For **Fill container**, give the parent a definite height. Use **One line** for scripts with connected letters. Logos keep their proportions.

To host the component yourself, save [mercury.js](mercury.js) next to your page. This complete example updates a card and replays its intro without reloading the page.

```html
<script defer src="./mercury.js"></script>
<mercury-card id="title" text="NOVA" intro="assemble"></mercury-card>
<button type="button" id="replay">Replay in gold</button>

<script>
  customElements.whenDefined('mercury-card').then(() => {
    const card = document.getElementById('title')
    document.getElementById('replay').addEventListener('click', () => {
      card.setAttribute('finish', 'gold')
      card.replay()
    })
  })
</script>
```

Use `card.setAttribute('radius', '90')` to change the brush while the card is running. Use `card.removeAttribute('radius')` to restore automatic sizing. A live metal color can be changed with `card.setAttribute('color', '#2fbf9b')`. Mercury accepts `#rgb` and `#rrggbb`; strong colors read most clearly, while pale colors look close to silver.

</details>

<details>
<summary><strong>Attribute reference</strong> · All 32 settings for &lt;mercury-card&gt;</summary>

Omit an attribute to use its default. Use `yes` or `no` for switches. The component limits numeric settings to the ranges below. Set width, height and aspect ratio with CSS.

| Artwork and finish | Values and behavior |
| --- | --- |
| `text` | Up to 24 characters, including emoji. Defaults to `MTSK`. Browsers with `Intl.Segmenter` count grapheme clusters. |
| `logo` | Base64 PNG data URL from the editor. Takes precedence over `text`. Remove it to restore lettering. |
| `mode` | `card` (default) for the full scene or `text` for transparent lettering or a logo. |
| `finish` | `silver` (default), `gold`, `copper` (Rose copper) or `rose-gold`. Rose gold matches `#d9777f`. |
| `color` | `#rgb` or `#rrggbb`, such as `#8a60ed`. Overrides the preset metal and hides the switch. Strong colors show best; pale shades look close to silver. An invalid value prints a warning and uses the preset finish. |
| `background` | Six-digit hex such as `#101827`. Omit for studio lighting. Card mode only. |
| `reflection` | `low` (Soft), `normal` (default) or `high`. |
| `droplets` | `yes` (default) or `no` for side droplets in card mode. |
| `switch` | `yes` (default) or `no` for the corner finish selector on interactive cards. |

| Type and layout | Values and behavior |
| --- | --- |
| `font` | One installed family such as `Comic Sans MS`, or a generic family such as `monospace`. Up to 80 letters, digits, spaces, underscores or hyphens. |
| `weight` | 100–1000. Automatic by default. Available weights depend on the font. |
| `spacing` | −20 to 100 in the 210 px source lettering before fitting. Right-to-left text keeps natural spacing. |
| `layout` | `auto` (default) wraps to fit, `horizontal` keeps one line, `vertical` stacks letters. |
| `align` | `left`, `center` (default) or `right`. |
| `valign` | `top`, `middle` (default) or `bottom`. |
| `padding` | 0–40% of the shorter side. Use `padding="10"` for 10%. Automatic by default, with a small minimum margin. |

| Interaction and playback | Values and behavior |
| --- | --- |
| `interactive` | `yes` (default) or `no`. Intro, ambient motion and destination links remain available when disabled. |
| `radius` | 1–2000 CSS pixels. Scales with the card when omitted. |
| `strength` | 0–20, default 1. Sets the local push. Zero still allows tap scatter. |
| `scatter-strength` | 0.1–5, default 1. Sets burst energy independently of the pointer. |
| `scatter-start` | 0.1–1, default 1. Sets the first burst in a repeated-tap chain. Later bursts grow toward full strength. |
| `scatter-steps` | 1–12, default 5. Number of taps needed to reach full scatter strength. A value of 1 uses full strength immediately. |
| `scatter-reset` | 300–5000 ms, default 1800. Idle time before the tap chain restarts. |
| `box` | `yes` (default) for the card, `no` for the section or `viewport` for the visible page. |
| `trigger` | `double` (default) or `tap` to scatter. With a destination, these select a single-tap ripple or scatter respectively. |
| `href` | Full HTTP or HTTPS URL without credentials. A nearby second tap starts delayed navigation; a third within the delay cancels it. |
| `link-delay` | 0–1500 ms, default 350. Delay after the second tap before opening `href`. `0` preserves immediate opening. |
| `scroll` | `no` (default) or `yes`. `yes` sets `touch-action: pan-y`, allowing vertical page scrolling while horizontal drags still move the metal. Vertical touch movement no longer manipulates Mercury. |
| `recovery` | 0.4–12 seconds, default 2.26. Sets return timing at normal speed. Local motion settles gradually. |
| `speed` | 0.1–4, default 1. Multiplies playback speed, including intros and recovery. |
| `intro` | `none` (embed default), `assemble` or `fade`. |
| `quality` | `auto` (default), `high` for smoother outlines or `low` for lower rendering cost. |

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

Tap the corner dot on a full card to switch between silver, gold and rose copper. For custom lettering, logos and website embeds, see the [Mercury Typography guide](#customize-mercury-typography).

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

## Repository layout

- `Demo 1/` through `Demo 5/` contain the standalone HTML source cards. `Demo 2/index.html` is a local comparison page, not a sixth card.
- `docs/` contains the GitHub Pages gallery, its assets, and the published card mirrors. Keep these paths aligned with the source collections because gallery routes and shared links depend on them.
- Mercury source lives in [the Typography scene](Demo%203/01-mercury-typography.html) and [the Web Component](tools/mercury-component.js). Run `node tools/build-mercury.mjs` from the repository root to generate [mercury.js](mercury.js) for embeds and [docs/mercury.bundle.js](docs/mercury.bundle.js) for the gallery.
- `AI-PROMPT.md` and `TECHNIQUES.md` contain the creation brief and implementation guide.
