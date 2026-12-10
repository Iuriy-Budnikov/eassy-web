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
