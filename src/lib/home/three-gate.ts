/**
 * Keeps the 3D devices off the main thread's critical path. Each scene costs
 * a WebGL context, an environment map, a model to decode and a set of
 * shaders to compile; built all at once on load they blocked the page for
 * over a second (PageSpeed's Total Blocking Time). Built one at a time after
 * load, yielding between steps, they still blocked it for over half a
 * second, mostly in WebGL work no yield can split. So nothing 3D starts
 * until the reader first does something (moves the pointer, touches,
 * scrolls or presses a key); until then each device shows its still. Then
 * the scenes build one at a time on an idle main thread, each yielding
 * between its steps (docs/adr/0002).
 *
 * Browser-only: call these from effects, never at module scope in a
 * component.
 */
import type { Camera, Object3D, WebGLRenderer } from 'three';

/** Gives the main thread back for a moment between steps of a build. */
export function breathe(): Promise<void> {
	const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
	if (s?.yield) return s.yield();
	return new Promise((r) => setTimeout(r, 0));
}

function idle(): Promise<void> {
	return new Promise((r) => {
		if ('requestIdleCallback' in window) requestIdleCallback(() => r(), { timeout: 2000 });
		else setTimeout(r, 50);
	});
}

const FIRST_INPUT = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'];

function interacted(): Promise<void> {
	return new Promise((r) => {
		const go = () => {
			for (const t of FIRST_INPUT) removeEventListener(t, go, true);
			r();
		};
		for (const t of FIRST_INPUT) addEventListener(t, go, { capture: true, passive: true });
	});
}

let queue: Promise<unknown> | undefined;

/**
 * Runs `make` once the reader has interacted and every build queued before
 * it has finished, on an idle main thread. Builds queue in the order effects ask,
 * so the Hero, which mounts first, builds first.
 */
export function build3D<T>(make: () => Promise<T>): Promise<T> {
	const run = (queue ??= interacted()).then(idle).then(make);
	queue = run.catch(() => {});
	return run;
}

/**
 * Compiles every shader `scene` needs without blocking (in parallel where
 * the browser has KHR_parallel_shader_compile), so the first render doesn't
 * stall on them.
 */
export async function warm(renderer: WebGLRenderer, scene: Object3D, camera: Camera) {
	await breathe();
	await renderer.compileAsync(scene, camera);
	await breathe();
}

/**
 * Resolves once `el` comes within a screen of the viewport (either way, so
 * the gallery's next tiles build before they slide in).
 */
export function near(el: Element): Promise<void> {
	return new Promise((r) => {
		const io = new IntersectionObserver(
			(entries) => {
				if (!entries.some((e) => e.isIntersecting)) return;
				io.disconnect();
				r();
			},
			{ rootMargin: '100% 100%' }
		);
		io.observe(el);
	});
}
