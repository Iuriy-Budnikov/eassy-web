# Apple's page structure, Flatstudio's details

The homepage keeps the structure of Apple's Watch Ultra pages: the Hero, Highlights, Closer look, very large tight headlines, black throughout. The details of the interface follow flatstudio.co instead: its buttons, links, cards, hover effects, header, FAQ and spacing. Apple's own details looked generic on a site with hundreds of Search pages, and Flatstudio's are dense, tactile and built for lists of cards. We took the details, not the whole site, because the structure and the black ground are what the Real screens and Atmosphere shots are made for (`0001-black-only-site.md`).

What we took: 40px corners on cards, tiles, images and FAQ items, with smaller radii on buttons (18–24px) and pill-shaped badges; split buttons, where a text plate and an arrow plate fill together on hover, the arrow plate slides under the text and the arrow turns 45°; text that rolls up to a copy of itself on hover; one sliding highlight that glides between the items of a list rather than each item lighting up on its own; a "See more" bubble that follows the pointer over large linked cards; a floating, rounded header over a progressive blur, with a menu button that opens the Site menu; the Section nav restyled as Flatstudio's bottom bar; 1px hairlines at 6% white, dotted dividers, a white claim running into a grey continuation in headings, and a staggered middle column in card grids.

On the homepage the sections themselves were then rebuilt in Flatstudio's manner too, keeping what the Real screens need from Apple's: the Hero's headline is set left with a badge over it, the 3D watch still under it; Readiness, Progress and Privacy open with a badge, the claim and grey copy set left, the signals and the Progress rows in grey cards while the phones stay on black; the Stat grid is four staggered tiles; the FAQ puts its heading in a left column; and the close is a giant "Get eassy" link to the App Store that swaps to "It's free" on hover. Highlights, Closer look and the Atmosphere breaks are Apple's as before.

The Exercise pages follow Flatstudio's case pages: badges, the name set large and left, the facts as columns between dotted rules, the image in a wide white card, then each part as a row with its heading on the left, and similar exercises as related cards with a tilted thumbnail. Questions on every Search page put the heading in a left column, as the homepage FAQ does.

What we did not take, on purpose:

- **Light theme and blue accent.** The site stays black. The primary button is near-white and turns lime on hover, the way Flatstudio's ink button turns blue. Lime is still the brand.
- **Mona Sans.** Type stays on the system stack (SF on Apple devices), set to Flatstudio's weights, tracking and line heights.
- **Scroll animations.** No blur-up reveals, line-by-line text reveals or hide-on-scroll header. Content is there when the page loads.
- **GSAP, jQuery and Lottie.** Every effect is CSS with a little plain JavaScript, so pages ship no animation library.
- **Magnetic hover.** Buttons and cards do not drift toward the pointer.

## Consequences

Hover effects run only on devices with a fine pointer that can hover, and stop under `prefers-reduced-motion`. A new component should reuse the button, card and highlight patterns in `src/app.css` rather than invent its own hover. Adding a scroll animation or an animation library reopens this decision.
