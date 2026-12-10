/**
 * Tells a 3D device when its screens have something on them. A VideoTexture
 * is black until its video presents a frame, and iOS Safari reports a video
 * playing well before it has decoded one (Low Power Mode never plays at all),
 * so a canvas revealed on its first draw flashes a black screen over the
 * still. The devices reveal their canvas only once this says yes.
 *
 * Start it before the videos play; it counts the next frame each presents.
 */
export function framesShown(videos: HTMLVideoElement[]): () => boolean {
	let left = videos.length;
	const one = () => void left--;
	for (const v of videos) {
		if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback(one);
		else (v as HTMLVideoElement).addEventListener('timeupdate', one, { once: true });
	}
	return () => left <= 0;
}

/**
 * Gets videos decoded before they're needed. iOS Safari ignores
 * `preload="auto"` and fetches nothing until play(), so a tile that starts
 * its clip as it slides in shows its still a beat too long. A muted play
 * and pause the moment it takes leaves each video loaded on its first
 * frame. `playing` says whether the video has since been asked to play for
 * real, so this doesn't pause it.
 */
export function prime(videos: HTMLVideoElement[], playing: () => boolean): void {
	for (const v of videos) {
		if (v.dataset.primed) continue;
		v.dataset.primed = '1';
		if (v.readyState >= 2) continue;
		void v
			.play()
			.then(() => {
				if (!playing()) v.pause();
			})
			.catch(() => {});
	}
}
