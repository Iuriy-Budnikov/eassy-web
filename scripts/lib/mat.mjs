// The few vector helpers build-hero-watch.mjs needs. Quaternions are
// [x, y, z, w] and matrices column-major, as glTF stores them.

export const vec3 = {
	sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
	scale: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
	transform: (v, m) => [
		m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12],
		m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13],
		m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]
	],
	/** Centre of the points' bounding box. */
	centre: (pts) =>
		[0, 1, 2].map(
			(j) => (Math.min(...pts.map((p) => p[j])) + Math.max(...pts.map((p) => p[j]))) / 2
		)
};

export const quat = {
	/** Shortest rotation taking unit vector a to unit vector b. */
	fromTo(a, b) {
		const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
		const w = 1 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
		const n = Math.hypot(c[0], c[1], c[2], w);
		return [c[0] / n, c[1] / n, c[2] / n, w / n];
	},
	rotate(q, v) {
		const [x, y, z, w] = q;
		const ix = w * v[0] + y * v[2] - z * v[1];
		const iy = w * v[1] + z * v[0] - x * v[2];
		const iz = w * v[2] + x * v[1] - y * v[0];
		const iw = -x * v[0] - y * v[1] - z * v[2];
		return [
			ix * w + iw * -x + iy * -z - iz * -y,
			iy * w + iw * -y + iz * -x - ix * -z,
			iz * w + iw * -z + ix * -y - iy * -x
		];
	}
};

export const mat4 = {};
