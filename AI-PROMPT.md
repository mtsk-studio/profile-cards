# Create a profile card with AI

Copy the entire block into a coding assistant. You can paste it as-is. The assistant should review the examples and ask you to choose a direction before building.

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

## After the assistant asks

A short reply is enough. Include exact lettering in quotation marks and attach any logo you want used.

| Direction | Example reply |
| --- | --- |
| 1 · Mechanical | A brass iris opens around a green lens. Keep the hub centered in a wide, seamless README loop. |
| 2 · Illustrated | “Night Mail” beside a postal boat threading a snowy harbor. Let bridge posts pass in front of the boat. |
| 3 · Mercury | Use my transparent logo in copper. Let visitors pull the edges apart and watch them rejoin on a dark website. |
| 4 · Paper Kyoto | A paper bookshop at dusk. Tapping a window lights the shelves and casts a reflection in a puddle. |
| 5 · Cosmic Rift | An edge-on black hole with a cold blue disk. Drag to tilt it and hold to reveal the secondary arc. |
| 6 · Custom | A tide pool seen through frosted glass. Drag to clear a patch. Let the mist return slowly. |

If the assistant cannot open GitHub, attach [TECHNIQUES.md](TECHNIQUES.md) and the HTML for your closest example from the [catalog](README.md#card-catalog). For a fully offline transfer, download the repository as a ZIP and share the relevant files. The HTML contains the implementation. A screenshot only shows the composition.

For revisions, describe a visible result and a constraint. For example, “Keep the lens stationary at phone width. Reduce the speed of the outer ring by half and preserve the seam.”
