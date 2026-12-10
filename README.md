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
`regression.js` owns a separate WebGL compositor for the opening. It samples the rendered cathedral and a preceding frame for temporal echoes, smoothly warps the camera image with radial motion blur and subtle chromatic refraction, and projects seeded 3D particles with inward depth flow. The impact uses a compact, asymmetric single-strike composition with 210 deterministic droplets (High), depth ordering, drag, gravity, velocity-aligned deformation and analytic ellipsoid lighting. The coherent diagonal composition uses a sharply irregular central silhouette, pointed thin streaks and tiny scattered flecks instead of rounded blobs. The GPU shader uses a narrow edge-antialiasing band and restrained highlights; the SVG fallback has matching crisp angular contours. The onset is abrupt and the marks do not visibly swell. This is a stylised non-graphic optical effect, not a Navier–Stokes fluid simulation. It uses no external images or libraries. The old illustrated/Canvas effects automatically remain in use if the compositor or source capture fails. The 11.8-second sequence remains skippable, replayable and respects reduced motion. High and Balanced cap compositor pixel and particle budgets independently of the environment renderer.
