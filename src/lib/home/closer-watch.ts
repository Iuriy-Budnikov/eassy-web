/**
 * The watch in Closer look (GLOSSARY.md: Closer look; docs/adr/0002): the
 * Hero's black Apple Watch Ultra 3, band and all, standing in the stage and
 * playing the current Closer look stop's recording. Loaded on demand;
 * CloserLook.svelte owns the fallbacks and the clock: which stop is current,
 * how far the watch has turned toward that stop's pose, and how bright the
 * screen is while it changes recordings.
 *
 * Each stop holds the watch at a slightly different angle (`POSES`), never so
 * far that the screen stops reading. It's framed by its case, centred, the
 * band running on toward the stage's edges.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { breathe, warm } from './three-gate';
import { dressWatch } from './hero-watch';

/** Degrees about Y (turn) and X (tilt), applied Y then X. */
export interface Pose {
	ry: number;
	rx: number;
}

/** One pose per stop, in order: Start, Set, Rest, Effort, Done. */
export const POSES: Pose[] = [
	{ ry: -10, rx: 4 },
	{ ry: 7, rx: 2 },
	{ ry: -6, rx: -3 },
	{ ry: 11, rx: 3 },
	{ ry: 0, rx: 0 }
];

/** Seconds the watch takes to turn from one stop's pose to the next. */
export const TURN_SECONDS = 0.6;
/** Seconds the screen takes to go dark, and again to come back, on a change. */
export const FADE_SECONDS = 0.16;

/** Ease in-out cubic. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const FOV = 22;
/** The watch case's width (crown in) and height, in its model's units. */
const CASE = { w: 8.4, h: 9.2 };
/** How much of the frame's height the case fills (the band runs on past it,
 * as in Apple's viewer), and at most how much of its width. */
const FILL = { h: 0.64, w: 0.66 };

export interface CloserWatch {
	/**
	 * Draws the watch at `pose`, showing recording `screen` at `brightness`
	 * (0 black, 1 full).
	 */
	render(pose: Pose, screen: number, brightness: number): void;
	resize(): void;
	dispose(): void;
	renderer: THREE.WebGLRenderer;
}

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
	return { ry: a.ry + (b.ry - a.ry) * t, rx: a.rx + (b.rx - a.rx) * t };
}

export async function createCloserWatch(
	canvas: HTMLCanvasElement,
	videos: HTMLVideoElement[],
	opts: { model: string }
): Promise<CloserWatch> {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	renderer.outputColorSpace = THREE.SRGBColorSpace;

	await breathe();

	const scene = new THREE.Scene();
	const pmrem = new THREE.PMREMGenerator(renderer);
	const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environment = env;
	scene.environmentIntensity = 0.8;
	pmrem.dispose();
	await breathe();
	const key = new THREE.DirectionalLight(0xffffff, 1.2);
	key.position.set(-6, 10, 8);
	const rim = new THREE.DirectionalLight(0xffffff, 1.8);
	rim.position.set(8, 4, -6);
	scene.add(key, rim);

	const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 500);

	const loader = new GLTFLoader();
	loader.setMeshoptDecoder(MeshoptDecoder);
	MeshoptDecoder.useWorkers?.(2);
	const watch = (await loader.loadAsync(opts.model)).scene;

	const textures = videos.map((v) => {
		const tex = new THREE.VideoTexture(v);
		tex.colorSpace = THREE.SRGBColorSpace;
		tex.flipY = false;
		tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
		return tex;
	});
	const grain = { value: new THREE.Matrix4() };
	const materials = dressWatch(watch, textures[0], grain);
	const screen = materials.screen as THREE.MeshBasicMaterial;

	const pivot = new THREE.Group();
	pivot.add(watch);
	scene.add(pivot);


	function resize() {
		const { clientWidth: w, clientHeight: h } = canvas;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	}
	resize();

	const e = new THREE.Euler();
	const deg = THREE.MathUtils.degToRad;
	function render(pose: Pose, index: number, brightness: number) {
		const k = 2 * Math.tan(deg(FOV / 2));
		// The model is centred on its screen: the case fills FILL of the frame.
		const distance = Math.max(CASE.h / FILL.h, CASE.w / (FILL.w * camera.aspect)) / k;
		camera.position.set(0, 0, distance);
		camera.lookAt(0, 0, 0);
		const tex = textures[index] ?? textures[0];
		if (screen.map !== tex) {
			screen.map = tex;
			screen.needsUpdate = true;
		}
		screen.color.setScalar(THREE.MathUtils.clamp(brightness, 0, 1));
		pivot.quaternion.setFromEuler(e.set(deg(pose.rx), deg(pose.ry), 0, 'YXZ'));
		pivot.updateMatrixWorld();
		grain.value.copy(pivot.matrixWorld).invert();
		renderer.render(scene, camera);
	}

	await warm(renderer, scene, camera);

	return {
		render,
		resize,
		renderer,
		dispose() {
			env.dispose();
			textures.forEach((t) => t.dispose());
			Object.values(materials).forEach((m) => m.dispose());
			watch.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
			renderer.dispose();
		}
	};
}
