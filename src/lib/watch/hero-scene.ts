import type { Pose } from '$lib/home/hero-watch';

/**
 * The Apple Watch Feature landing's Hero scene: the Hero watch with the
 * Smart Progression watch recording on its screen (a set of Barbell Bent
 * Over Row started, then the rest timer beside the heart rate), turning in
 * from three-quarters, case in shadow, to stand almost square to the reader,
 * tipped back a little, so the screen reads upright.
 *
 * The stills (static/media/watch/watch-3d-*.webp) are this scene rendered at
 * 2x at each pose (the end one at 3.6 s into the clip), from window.heroWatch
 * in dev; re-render them whenever
 * these poses change.
 */
export const START: Pose = { rx: -8, ry: -58, rz: 4, x: 0.8, y: 1, distance: 30, light: 0.3 };
/** Standing high in the frame, so the download button over the media's
 * bottom sits on the band, not the screen. */
export const END: Pose = { rx: -16, ry: -14, rz: 0, x: 0, y: 1.3, distance: 30, light: 1 };

/** Phones: the button follows the media there, so the watch stands lower
 * and closer, filling the square frame's width. */
export const NARROW = {
	start: { ...START, x: -0.3, y: 0, distance: 34 },
	end: { ...END, y: 0.3, distance: 34 }
};

export const RECORDING = '/media/progression/progression-loop-watch';
export const ART = '/media/watch/watch-3d';
