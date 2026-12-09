# The whole site is black; there is no light theme

The homepage was rebuilt on the structure of Apple's Watch Ultra pages, which are black throughout. Real screens arrive as bezel renders and recordings on pure black, and Atmosphere shots are graded dark. Supporting a light theme would have meant producing and maintaining a second set of every visual asset. So we dropped `color-scheme: light dark` and made every page black, including the legal and support pages, so the site reads as one piece.

## Consequences

Do not reintroduce `prefers-color-scheme: light` styles for one section at a time. Recordings rely on `mix-blend-mode: screen` against a black holder and show as rectangles on any other background.
