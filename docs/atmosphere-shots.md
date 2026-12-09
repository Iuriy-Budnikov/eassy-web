# Atmosphere shots

The three Atmosphere breaks on the homepage (see `GLOSSARY.md`) take a generated photo or
looping clip of training. They set the mood and never show what the app does, so **no device
screen may be legible in any of them**. Until a shot is supplied, its break renders as black with
its line, so they can land one at a time.

Stills are made with **Nano Banana** (Gemini image). The clip is made with **Veo** from a Nano
Banana still as its first frame, which keeps the two consistent.

## Shared look

Put this at the start of every prompt so the three shots read as one set:

> Cinematic photograph, low-key lighting on a near-black background, a single hard rim light from
> behind and above, deep blacks that fall off to pure #000 at the frame edges, desaturated cool
> neutrals with one small accent of lime green (#A8E62A) at most, shallow depth of field, shot on a
> full-frame camera at 50–85 mm, fine film grain, no text, no logos, no brand marks, no visible
> screens or user interface.

Rules for every shot:

- **The bottom 40% of the frame stays dark and simple.** The break's line sits there over a fade
  to black.
- **No legible screen.** If a watch appears, its display is off or turned away from the camera.
  Generators distort Apple Watch hardware (the crown, the buttons, the band lugs), so keep any
  watch small, out of focus or in silhouette.
- **One adult in a real gym, training.** No faces in sharp focus, no posed smiling and no fitness
  clichés: no flexing at a mirror, no abs.
- Wide 16:9 at the highest resolution the tool offers (at least 2560 px wide). Delivered video is
  1920×1080.

## 1. Before Readiness: "Recovery is part of the program."

Still, `static/media/atmosphere/recovery.jpg`

> [shared look] An athlete sitting on a flat bench between sets in an empty gym before dawn,
> forearms resting on knees, head slightly bowed, breathing. Seen from the side and slightly
> behind, the figure in the right third of the frame. Chalk dust hangs in the rim light. A barbell
> rests in a rack behind them, out of focus. Calm, quiet, unhurried. The lower half of the frame is
> deep shadow.

## 2. Before Progress: "Every set counts toward the next."

Looping clip, `static/media/atmosphere/every-set.mp4`, plus a poster
`static/media/atmosphere/every-set.jpg` (the clip's first frame).

First frame, Nano Banana:

> [shared look] Close-up of hands gripping a loaded barbell at the bottom of a deadlift, knurling
> and chalk sharp in focus, plates dark and matte. The lifter's body is a soft silhouette above the
> bar. The camera is low, near floor level, the bar crossing the upper third of the frame. Floor and
> lower frame in deep shadow.

Then Veo, image-to-video from that frame:

> The lifter takes a breath, tightens their grip, and the bar starts to rise slowly off the floor.
> A little chalk dust lifts from the hands. The camera stays locked off with no movement. Slow,
> controlled, weighty. Eight seconds. The last frame matches the first closely enough to loop. No
> cuts, no text, no music.

If the loop shows a jump, ask Veo for a version that ends with the bar settling back to the floor,
or cross-fade the last 0.5 s into the first.

## 3. Behind the download: "Show up. eassy does the rest."

Still, `static/media/atmosphere/show-up.jpg`

> [shared look] An empty gym at night, seen from the doorway: a single squat rack lit by one
> overhead spot, a barbell racked and waiting, a towel over the bench. Nobody in frame. Inviting
> rather than lonely. The rack is centred in the upper half, and the floor falls into black towards
> the bottom of the frame.

## Handing them over

Drop the originals anywhere and say where. I then:

1. crop to 16:9 and grade the bottom into black where the line sits;
2. encode the stills to AVIF and JPEG at 2560 and 1280 wide, and the clip to AV1 + H.264 at
   1080p, under 4 MB;
3. pass them to the matching `<AtmosphereBreak>` in `src/routes/+page.svelte` (`image`, or
   `video` + `poster`).

## Highlights photos (slides 1 and 4)

Two of Apple's seven highlight cards are photos rather than device renders: slide 1 (a runner
in black and white) and slide 4 (a wrist with the watch, the screen the only colour). Ours take
the same two slots. When they land, slide 4 becomes "Between sets" (the rest screen on the
wrist) and Training Balance moves to slide 7, in place of Trends, which the Progress section
already covers. Measurements are from Apple's 2x art (2520×1224) and its small art
(420×480).

### Slide 1: "Log every set from your wrist" → `static/media/highlights/wrist-{large,small}`

Apple's frame: fully desaturated; the **left 30% is near-black** (brightness 2–6 of 255),
because the caption sits there, centred vertically and 400px wide; the subject fills the middle
and right, x 0.35–0.88, head near the top edge, cut off below the knees; the background is a
streaked horizontal motion blur. On the small 420×480 card the subject is in the upper part and
the **bottom 20% is pure black** for the caption.

Nano Banana, 16:9, as large as possible (it is cropped to 2520×1224):

> Black-and-white photograph, high contrast, of an athlete in a dark long-sleeve training top
> mid-movement in a gym: a fast, powerful kettlebell swing seen exactly side-on, arms extended,
> body in profile facing left. A rugged titanium sports smartwatch with a black band on the left
> wrist, small in frame, display not legible. The background is a strong horizontal motion
> blur of a pale concrete wall and dark gym racks. The subject fills the middle and right of the
> frame, head near the top edge, cut off below the knees. The left third of the frame falls
> into almost pure black. Fully desaturated, no colour at all. No text, no logos, no brand marks.

For the small card, the same prompt at 7:8 (portrait), with the last sentences replaced by:
"The subject fills the upper two thirds; the bottom fifth of the frame is pure black."

### Slide 4: "Between sets" → `static/media/highlights/rest-{large,small}`

Apple's frame: dark overall (brightness ~20–60), slightly lighter towards the bottom; hands and
a wrist in the centre, the watch turned to the camera; the only colour in the frame is the
watch screen. The caption is top-left, so the top 30% stays dark and simple.

Nano Banana, 16:9:

> Black-and-white photograph, low-key, close-up of a lifter's forearm and hands resting on a
> barbell in a dark gym between sets, the left wrist turned towards the camera showing a rugged
> titanium sports smartwatch with a black band; the watch face is plain black and facing the
> camera squarely. Chalk on the fingers, knurling sharp. Shallow depth of field, the rack
> behind melting into black. Subject in the centre and lower half; the top third of the frame is
> dark and empty. Fully desaturated; no text, no logos.

I then fit the real rest screen (rest timer, BPM, calories — `-demo-screen rest`) onto that
black face, perspective-matched,
so, as in Apple's, the screen is the only colour in the frame. Watch hardware from generators is
often wrong (extra buttons, melted crown): keep it small and redo the frame if it looks off.

Drop the four originals (two per slide, large and small) anywhere and say where; I crop, grade
and encode them to the card sizes.
