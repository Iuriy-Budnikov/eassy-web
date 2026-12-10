/**
 * The watch Highlights tiles' art (GLOSSARY.md: Highlights tile;
 * docs/adr/0002): the Hero's black Apple Watch Ultra 3 in a row, each copy
 * playing a looping recording. Loaded on demand; TileWatches.svelte owns the
 * fallbacks, when it plays, and each tile's layout (`WatchRow`):
 *
 * - workout: three watches (picking a template, logging a set, the summary)
 *   come down from the top, one after another, to face the reader. Framing
 *   copies the flat art it replaced (after Apple's three-watch Readiness
 *   image): case tops 0.36 down, cases 0.5 of the height, centred at 0.287 /
 *   0.514 / 0.741 across; the portrait tile shows the middle one alone.
 * - effort: two watches (the Add Effort picker, the summary) turn in from
 *   either side toward each other, under a centred caption.
 *
 * They turn back the same way when the tile is left (see TilePhone.svelte,
 * which drives this the same way).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { breathe, warm } from './three-gate';
import { dressWatch } from './hero-watch';
import { progressAt, TURN_SECONDS } from './tile-phone';

export { progressAt, TURN_SECONDS };

const FOV = 22;
/** The watch case's width (crown in) and height, in its model's units. */
const CASE = { w: 8.4, h: 9.2 };

interface Row {
	/** Case centres across, case tops down and case height, as fractions of the frame. */
	xs: number[];
	top: number;
	caseH: number;
}

export interface WatchRow {
	wide: Row;
	portrait: Row;
	/** Seconds between one watch starting to turn and the next; 0 turns them together. */
	stagger: number;
	/** Each watch's starting turn (degrees), from which it comes to face the reader. */
	starts: { rx: number; ry: number }[];
	/** Where each one comes to rest; facing the reader if left out. */
	ends?: { rx: number; ry: number }[];
}

export const ROWS = {
	workout: {
		wide: { xs: [0.287, 0.514, 0.741], top: 0.36, caseH: 0.5 },
		portrait: { xs: [-0.6, 0.5, 1.6], top: 0.3, caseH: 0.5 },
		stagger: 0.15,
		// Tipped back, face up: they come down from the top, one after another.
		starts: [0, 1, 2].map(() => ({ rx: -75, ry: 0 }))
	},
	effort: {
		wide: { xs: [0.385, 0.615], top: 0.42, caseH: 0.47 },
		portrait: { xs: [0.5, 1.6], top: 0.42, caseH: 0.42 },
		// Both at once, mirror images of each other.
		stagger: 0,
		// Turned in toward each other, each band's loop swung out to its own
		// side: they turn out to face the reader. (The other way round, the
		// loops swing through each other mid-turn.)
		starts: [
			{ rx: 0, ry: 70 },
			{ rx: 0, ry: -70 }
		],
		// They stop short of facing the reader, still angled in toward each
		// other, as a pair on a table.
		ends: [
			{ rx: 0, ry: 22 },
			{ rx: 0, ry: -22 }
		]
	}
} satisfies Record<string, WatchRow>;

/** The whole turn of a row of `n`, the last watch included. */
export const spanOf = (row: WatchRow) => TURN_SECONDS + (row.starts.length - 1) * row.stagger;

export interface TileWatches {
	/** Draws the turn `seconds` in: each watch the row's `stagger` behind the last. */
	render(seconds: number): void;
	resize(): void;
	dispose(): void;
	renderer: THREE.WebGLRenderer;
}

export async function createTileWatches(
	canvas: HTMLCanvasElement,
	videos: HTMLVideoElement[],
	opts: { model: string; row: WatchRow }
): Promise<TileWatches> {
	const row = opts.row;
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
	// A third dimmer than the Hero: three bright cases side by side read
	// as glare on the tile.
	scene.environmentIntensity = 0.7;
	pmrem.dispose();
	await breathe();
	const key = new THREE.DirectionalLight(0xffffff, 1.1);
	key.position.set(-6, 10, 8);
	const rim = new THREE.DirectionalLight(0xffffff, 1.6);
	rim.position.set(8, 4, -6);
	scene.add(key, rim);

	const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 500);

	const loader = new GLTFLoader();
	loader.setMeshoptDecoder(MeshoptDecoder);
	MeshoptDecoder.useWorkers?.(2);
	const source = (await loader.loadAsync(opts.model)).scene;

	// Copies first, while every mesh still carries the model's own named
	// materials: dressWatch swaps them by name.
	const models = videos.map((_, i) => (i === 0 ? source : source.clone(true)));
	const watches = videos.map((video, i) => {
		const tex = new THREE.VideoTexture(video);
		tex.colorSpace = THREE.SRGBColorSpace;
		tex.flipY = false;
		tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
		const model = models[i];
		const grain = { value: new THREE.Matrix4() };
		const materials = dressWatch(model, tex, grain);
		const pivot = new THREE.Group();
		pivot.add(model);
		scene.add(pivot);
		return { pivot, grain, tex, materials };
	});

	const turn = (t: { rx: number; ry: number }) =>
		new THREE.Quaternion().setFromEuler(
			new THREE.Euler(THREE.MathUtils.degToRad(t.rx), THREE.MathUtils.degToRad(t.ry), 0, 'YXZ')
		);
	const starts = row.starts.map(turn);
	const ends = row.starts.map((_, i) => turn(row.ends?.[i] ?? { rx: 0, ry: 0 }));

	function resize() {
		const { clientWidth: w, clientHeight: h } = canvas;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	}
	resize();

	function render(seconds: number) {
		const l = camera.aspect < 1.2 ? row.portrait : row.wide;
		const k = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
		// Distance that makes the case `caseH` of the frame's height.
		const H = CASE.h / l.caseH;
		const distance = H / k;
		const W = H * camera.aspect;
		camera.position.set(0, 0, distance);
		camera.lookAt(0, 0, 0);
		const y = (0.5 - l.top) * H - CASE.h / 2;
		watches.forEach((w, i) => {
			const p = progressAt(seconds - i * row.stagger);
			w.pivot.quaternion.slerpQuaternions(starts[i], ends[i], p);
			w.pivot.position.set((l.xs[i] - 0.5) * W, y, 0);
			w.pivot.updateMatrixWorld();
			w.grain.value.copy(w.pivot.matrixWorld).invert();
		});
		renderer.render(scene, camera);
	}

	await warm(renderer, scene, camera);

	return {
		render,
		resize,
		renderer,
		dispose() {
			env.dispose();
			for (const w of watches) {
				w.tex.dispose();
				Object.values(w.materials).forEach((m) => m.dispose());
			}
			source.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
			renderer.dispose();
		}
	};
}
