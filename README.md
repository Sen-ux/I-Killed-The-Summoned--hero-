# I Killed the Summoned 'Hero' — Elyndra, cinematic chronicle

A static, spoiler-conscious companion website for the dark-fantasy regression story. No dependencies or build step are required.

## Run
Run `python -m http.server 8000` in the repository root, then open http://localhost:8000/. GitHub Pages can serve the root of main. If publishing is not already configured, choose Settings → Pages → Deploy from a branch → main → / (root).

## Visual experience
- Original illustrated cathedral opening, accelerated perspective zoom and reverse-time tunnel, depth-rendered blood impact, summoning seal and final reveal. About 11.8 seconds. Skip with Escape or the button; replay from footer. Once per browser session by default.
- Procedural perspective-projected geometry and Canvas 2D particles, CSS perspective parallax and detailed SVG magical seals (not a WebGL scene or photorealistic 3D).
- Seven themed routes, route-specific curtain material and ambient particles, clickable character archive, colour palettes, interactive inscription engraving and scaling demonstrations.
- Fine-pointer custom cursor, click ripples, hovering light and tilt. System reduced motion is honoured; user motion and quality settings persist locally. Balanced reduces particle count and render scale, and is default on touch devices.
- No external font, script, graphics or audio downloads.

## Files
`style.css` is the base stylesheet; `cinematic.css` is the cinematic layer. `cinematic.js` renders the opening and procedural effects. `lore.js` holds public lore and detailed character records in the same order as the character roster in `site.js`. Keep these aligned when editing. `site.js` owns navigation, filtering, profile dialogs and the interactive demonstrations.

## Character portraits
Add public, spoiler-safe WebP images to `assets/characters/` and list their exact relative paths in `assets/characters/manifest.js` (e.g. `assets/characters/atheira.webp`). Filenames use lower-case hyphenated character names. Unlisted or failed portraits use the symbolic crest. Keep confidential character variants out of this public repository; a client-side hiding mechanism is not secrecy.

## Public content
No AI-only revelations, unrevealed motives, or confidential original-timeline dossiers belong in this public source. The archive is a public companion, not the full private story bible. Illustrative enhancement percentages are not a fixed power table or a character creation system.

## Atmospheric rendering upgrade
`atmosphere.js` renders original three-dimensional procedural environments using WebGL ray marching: stone geometry, woodland, city towers, ancient ruins, vaulted interiors and archival shelves. A distance-based fog model, procedural materials, lighting, shadows and filmic colour grading replace the flat look of the previous illustrated backgrounds. It reuses one GPU canvas and uses capped render resolution and cadence; Balanced uses a smaller budget and fewer ray steps. When WebGL is unavailable or fails, the existing SVG background remains visible. No external assets are required. Particle effects use softened sprites and depth variation, with wind drift, ballistic click sparks and subdued bloom. The scene is stylised procedural 3D, not photographic concept art.

## Regression cinematic V3
`regression.js` owns a separate WebGL compositor for the opening. It samples the rendered cathedral and a preceding frame for temporal echoes, smoothly warps the camera image with radial motion blur and subtle chromatic refraction, and projects seeded 3D particles with inward depth flow. The impact combines 360 deterministic depth-rendered droplets (High) with native-resolution SVG foreground art visible in both GPU and fallback paths. The dominant diagonal slash, jagged central splatter, long branching streaks and 238 separate angular flecks are designed as a single stylised cinematic impact. The GPU retains depth ordering, drag, gravity, velocity-aligned deformation and restrained illumination. There are no broad glossy blobs or visible swelling. This is a stylised non-graphic optical effect, not a Navier–Stokes fluid simulation. It uses no external images or libraries. The old illustrated/Canvas effects automatically remain in use if the compositor or source capture fails. The 11.8-second sequence remains skippable, replayable and respects reduced motion. High and Balanced cap compositor pixel and particle budgets independently of the environment renderer.

## Soundtrack
The persistent compact player sits in the right-hand header; settings open as a floating panel and never reflow the lore page. The local MP3 is preloaded and audible autoplay is requested before the prologue starts, at the saved volume (default 30%). Browsers that block audible autoplay retry on the first trusted click, tap or key press, even inside the prologue. A discreet opening sound control lets visitors play or pause without skipping. The same audio element plays continuously through the opening, replay and all page routes; explicit pause is respected for the current visit. Volume and native repeat preferences are saved locally. Seek and restart are available. The audio asset is `assets/audio/the-weight-of-tomorrow.mp3`. Native repeat is not a guaranteed seamless crossfade.
