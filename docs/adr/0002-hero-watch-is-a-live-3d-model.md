# The Hero watch, the device Highlights tiles and the Closer look watch are live 3D models; every other device is an official bezel

Apple's Watch Ultra hero shows the watch as a large 3D render, lying back with the crown toward the reader and cut by the bottom edge. A flat Apple Design Resources bezel can't give that angle. So the Hero renders a third-party 3D Apple Watch Ultra 3 live with three.js, recoloured to black titanium, with the Hero clip playing on its screen as a video texture. The model is LunaRende's "Apple Watch Ultra 3" from CGTrader, under CGTrader's Royalty Free License (no AI), which doesn't require credit. The screen is still a Real screen. Only the case around it is a third-party model, and only in the Hero.

The same goes for the three Highlights tiles with an iPhone: Readiness, Training Balance and Smart Progression. Its iPhone is soysean96's "IPHONE 17 PRO" from CGTrader, under the same Royalty Free License (no AI) and recoloured to Space Black. It turns in to face the reader each time the tile becomes current, with a recording of the app playing on it: the Today screen as the readiness score rolls in, Today opening into Training Balance, and a template started with Smart Progression. On Training Balance it doesn't turn: it rises from below the tile's bottom edge, screen to the reader throughout and its top tipped 20° toward them under a wider camera, so the top edge shows and the top spreads wider than the foot, after Apple's iPhone Pro comparison block, and sinks back when the tile is left. On Smart Progression the Hero's watch model stands beside the phone, turning in with it, on the same workout: the first set ticked on the phone lands on the watch in the same frame, and the rest timer starts on both. The two are recorded separately from scripted demos and cut to line up, as the app's live sync shows it. On Readiness two more copies of the phone fan out behind it, after Apple's Siri AI tile, and all three screens play seamless 6-second loops: Today scrolling down to its cards and back up, Training Balance flipping 7D/4W, Trends flipping Week/Month.

## Considered Options

- **CSS 3D tilt of the flat bezel.** Needs no new assets, but it's a flat card: no case sides, no crown in profile.
- **Blender render to video.** Light on the page, but every change to the clip or camera means re-rendering.
- **Sketchfab CC-BY models.** Turned down on looks. The best-looking ones are copies of Apple's own AR files, so their licence is not valid.
- **Swapping the screen in Apple's own hero video (frame by frame or with image generation).** Rejected: the footage is Apple's copyright, and generated frames distort the screen.

## Consequences

- The source models live in `assets-src/` (`watch-ultra-3/`, `iphone-17-pro/`). They are git-ignored because the licences don't cover redistributing the source files. `npm run build:hero-watch` and `npm run build:tile-phone` turn them into `static/models/hero-watch.glb` (about 0.55 MB) and `static/models/tile-phone.glb` (about 0.15 MB), with meshopt compression.
- The 422×514 simulator screen is shown far larger than its native size, so the text on it is soft up close.
- Readers with reduced motion, and anyone whose browser fails to run WebGL, get pre-rendered stills of the same scene. Readers with reduced motion never load three.js. Change the poses in `src/lib/home/hero-watch.ts` and the stills must be rendered again.
- Apple's marketing guidelines expect official product imagery. A third-party model of Apple hardware has not been checked against them.
- The Effort tile shows two of the Hero's watches, turning in from either side to rest angled toward each other: the Add Effort picker stepping through scores (a 60 fps loop) and the summary loop from the "whole workout" tile.
- The "whole workout" tile shows three of the Hero's watches, each looping a 60 fps recording (the template list and the summary scrolling, a set logged with its end cross-faded into its start).
- Do not use the 3D models anywhere else (Closer look below is the one addition). The other Highlights tiles keep the official bezels.
- The Smart Progression phone and watch play two 60 fps loops of the same length, the watch kept on the phone's time.
- Closer look shows the Hero's watch too, band and all, turning a few degrees to a pose of its own for each Closer look stop and playing that stop's recording: the template list, a set confirmed, the rest timer starting, the Add Effort picker and the summary. Set and Rest are cut from the "whole workout" tile's set clip. Readers with reduced motion, and browsers without WebGL, get a render of each stop (`static/media/closer/closer-3d-<stop>.webp`); change the poses or framing in `src/lib/home/closer-watch.ts` and they must be rendered again.
