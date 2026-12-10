/**
 * The phone on the Readiness and Training Balance Highlights tiles
 * (GLOSSARY.md: Highlights tile; docs/adr/0002): a 3D iPhone 17 Pro in Space
 * Black, its screen playing a recording of the app. Loaded on demand;
 * TilePhone.svelte owns the fallbacks and when it plays.
 *
 * The model (static/models/tile-phone.glb, built by
 * scripts/build-tile-phone.mjs) stands upright, screen facing +Z,
 * centred on the screen, with five named materials: screen, glass, case,
 * black, lens.
 *
 * Each time the tile becomes current the phone turns in from its side to
 * face the reader, and holds there; on Training Balance (`rise`) it instead
 * rises from below the tile's bottom edge, facing the reader throughout.
 * The camera stays put. The end pose is
 * framed like the tile's other phone art: 0.233 of the tile's width, its
 * top 0.33 down, cut by the bottom edge (0.45 and 0.40 on the portrait
 * tile).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { breathe, warm } from './three-gate';
import { addGrain, dressWatch } from './hero-watch';

/** Degrees about Y (turn) and X (tilt), applied Y then X. */
export interface Turn {
	ry: number;
	rx: number;
	/** Lean in the frame's plane, degrees; positive leans the top left. */
	rz?: number;
}

/**
 * The phone set to one side, leaning, instead of centred upright — on wide
 * tiles only; the portrait tile keeps the centred phone. Fractions of the
 * frame: `x` is the phone's centre across, `top` its (unleaned) top down,
 * `width` its width; `end` the pose it turns in to.
 */
export interface Aside {
	x: number;
	top: number;
	width: number;
	end: Turn;
}

export const START: Turn = { ry: -72, rx: 6 };
export const END: Turn = { ry: 0, rx: 0 };
/** The watch beside the phone turns in from the other side, so its band's
 * loop swings out to the left instead of through the phone. */
export const WATCH_START: Turn = { ry: 60, rx: 6 };

/** Seconds into a visit over which the phone turns in. */
const TURN_FROM = 0.05;
const TURN_TO = 0.85;
/** Seconds a full turn takes, start to end. */
export const TURN_SECONDS = TURN_TO;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function progressAt(seconds: number) {
	return ease(THREE.MathUtils.clamp((seconds - TURN_FROM) / (TURN_TO - TURN_FROM), 0, 1));
}

/** The rising phone's pose, held throughout: screen to the reader, its top
 * tipped toward them so the top edge shows, after Apple's iPhone Pro
 * comparison block. */
export const RISE: Turn = { ry: 0, rx: 20 };
/** Seconds the rise takes, from below the bottom edge to its pose. */
export const RISE_SECONDS = 0.85;
/** Ease-out: quick off the mark, settling softly into place. */
export function riseProgressAt(seconds: number) {
	const t = THREE.MathUtils.clamp(seconds / RISE_SECONDS, 0, 1);
	return 1 - Math.pow(1 - t, 3);
}

const FOV = 22;
/** The rising phone's camera: wider and closer, so its tipped-in top
 * spreads wider than its foot, as in Apple's shot. */
const RISE_FOV = 36;
/** The phone's width and height in model units. */
const PHONE = { w: 0.8, h: 1.7 };
/**
 * The fan's side phones, as fractions of the frame (from Apple's Siri AI
 * tile): centres across, top down, how far behind the front phone they sit
 * (model units) and how far they turn toward it (degrees). The front phone
 * itself is framed by `framing` with `fan`.
 */
const FAN = {
	wide: { x: [0.25, 0.75], top: 0.38, depth: 0.5, ry: 45 },
	portrait: { x: [0.12, 0.88], top: 0.45, depth: 0.5, ry: 45 }
};

/** The watch case's width (crown in) and height, in its model's units. */
const WATCH = { w: 8.4, h: 9.2 };

interface Placement {
	distance: number;
	phone: { x: number; y: number };
	watch: { x: number; y: number; scale: number };
}

/**
 * Where the camera and devices go for a frame of `aspect`, all in fractions
 * of the frame copied from the tile art they replace:
 *
 * - phone alone: 0.233 of the width, top 0.33 down, centred (portrait 0.45,
 *   0.40)
 * - with a watch (Smart Progression): the phone 0.33 wide from 0.61
 *   across, top 0.07 down and cut by the bottom edge; the watch case 0.48
 *   of the height, its right edge at 0.571, top 0.44 down (portrait: the
 *   pair centred, phone 0.33 wide with its top 0.485 down, the case 0.22
 *   tall with its top 0.545 down, 0.03 apart)
 */
function framing(aspect: number, pair: boolean, aside?: Aside, fan = false, fov = FOV, fill?: number): Placement {
	const portrait = aspect < 1.2;
	const k = 2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)); // view height per unit distance
	const none = { x: 0, y: 0, scale: 0 };
	// Filling the frame: the phone centred, `fill` of the frame's height.
	if (fill) return { distance: PHONE.h / (fill * k), phone: { x: 0, y: 0 }, watch: none };
	const side = aside && !portrait ? aside : undefined;
	const phoneW = fan
		? portrait ? 0.48 : 0.307
		: side ? side.width : pair ? 0.33 : portrait ? 0.45 : 0.233;
	const phoneTop = fan
		? portrait ? 0.36 : 0.32
		: side ? side.top : pair ? (portrait ? 0.485 : 0.07) : portrait ? 0.4 : 0.33;
	const distance = PHONE.w / (phoneW * k * aspect);
	const H = k * distance;
	const W = H * aspect;
	// Frame fractions → world: x from the left edge, y from the top edge.
	const X = (f: number) => (f - 0.5) * W;
	const Y = (f: number) => (0.5 - f) * H;
	const phoneY = Y(phoneTop) - PHONE.h / 2;
	if (side) return { distance, phone: { x: X(side.x), y: phoneY }, watch: none };
	if (!pair) return { distance, phone: { x: 0, y: phoneY }, watch: none };

	const caseH = (portrait ? 0.22 : 0.48) * H;
	const scale = caseH / WATCH.h;
	const caseW = WATCH.w * scale;
	if (portrait) {
		const gap = 0.03 * W;
		const left = (W - (caseW + gap + PHONE.w)) / 2; // from the frame's left edge
		return {
			distance,
			phone: { x: X((left + caseW + gap + PHONE.w / 2) / W), y: phoneY },
			watch: { x: X((left + caseW / 2) / W), y: Y(0.545) - caseH / 2, scale }
		};
	}
	return {
		distance,
		phone: { x: X(0.61) + PHONE.w / 2, y: phoneY },
		watch: { x: X(0.571) - caseW / 2, y: Y(0.44) - caseH / 2, scale }
	};
}

/** The black border round the picture, as a fraction of the glass's width
 * (scripts/build-tile-phone.mjs places the front camera to match). */
const BORDER = 0.025;

/**
 * The source's screen has a hole cut where its Dynamic Island sat, which
 * showed the inside of the case as a second, lower island. The recordings
 * draw the island themselves, so the screen becomes one solid rounded
 * rectangle over the same bounds, UV-mapped 0..1 top to bottom.
 */
function solidScreen(mesh: THREE.Mesh) {
	const g = mesh.geometry;
	g.computeBoundingBox();
	const { min: outerMin, max: outerMax } = g.boundingBox!;
	// Inset from the glass's edge, leaving a black border round the picture
	// as a real display has.
	const inset = (outerMax.x - outerMin.x) * BORDER;
	const min = outerMin.clone().addScalar(inset);
	const max = outerMax.clone().subScalar(inset);
	min.z = outerMin.z;
	max.z = outerMax.z;
	const w = max.x - min.x;
	const h = max.y - min.y;
	// The corner radius, read off the source outline: how far in from the
	// side its top edge starts running straight.
	const pos0 = g.getAttribute('position');
	let straight = outerMax.x;
	for (let i = 0; i < pos0.count; i++) {
		if (outerMax.y - pos0.getY(i) < h * 0.001) straight = Math.min(straight, pos0.getX(i));
	}
	const r = Math.max(Math.min(Math.max(straight - outerMin.x, w * 0.1), w * 0.3) - inset, w * 0.05);
	const shape = new THREE.Shape();
	shape.moveTo(min.x + r, min.y);
	shape.lineTo(max.x - r, min.y);
	shape.quadraticCurveTo(max.x, min.y, max.x, min.y + r);
	shape.lineTo(max.x, max.y - r);
	shape.quadraticCurveTo(max.x, max.y, max.x - r, max.y);
	shape.lineTo(min.x + r, max.y);
	shape.quadraticCurveTo(min.x, max.y, min.x, max.y - r);
	shape.lineTo(min.x, min.y + r);
	shape.quadraticCurveTo(min.x, min.y, min.x + r, min.y);
	const solid = new THREE.ShapeGeometry(shape, 12);
	// On the slab's back face, so the black border drawn over the screen's
	// edges stays in front of it.
	solid.translate(0, 0, min.z);
	const pos = solid.getAttribute('position');
	const uv = new Float32Array(pos.count * 2);
	for (let i = 0; i < pos.count; i++) {
		uv[i * 2] = (pos.getX(i) - min.x) / w;
		uv[i * 2 + 1] = (max.y - pos.getY(i)) / h;
	}
	solid.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

	// Black glass behind the picture, over the whole opening, so the border
	// is black rather than a window into the case. Its corners are circular
	// and a little rounder than the opening's: square-ish ones poke out past
	// the case's rounded corners when the phone sits off to the side.
	const outerR = (r + inset) * 1.15;
	const back = new THREE.Shape();
	const [x0, y0, x1, y1] = [outerMin.x, outerMin.y, outerMax.x, outerMax.y];
	const q = Math.PI / 2;
	back.moveTo(x0 + outerR, y0);
	back.lineTo(x1 - outerR, y0);
	back.absarc(x1 - outerR, y0 + outerR, outerR, -q, 0, false);
	back.lineTo(x1, y1 - outerR);
	back.absarc(x1 - outerR, y1 - outerR, outerR, 0, q, false);
	back.lineTo(x0 + outerR, y1);
	back.absarc(x0 + outerR, y1 - outerR, outerR, q, 2 * q, false);
	back.lineTo(x0, y0 + outerR);
	back.absarc(x0 + outerR, y0 + outerR, outerR, 2 * q, 3 * q, false);
	const backGeo = new THREE.ShapeGeometry(back, 12);
	backGeo.translate(0, 0, outerMin.z - (outerMax.z - outerMin.z) * 0.5 - 1e-4);
	const plate = new THREE.Mesh(
		backGeo,
		new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide })
	);
	plate.position.copy(mesh.position);
	plate.quaternion.copy(mesh.quaternion);
	plate.scale.copy(mesh.scale);
	mesh.parent?.add(plate);

	g.dispose();
	mesh.geometry = solid;
}

export interface TilePhone {
	/** Draws the phone at a point between START (0) and END (1). */
	render(progress: number): void;
	setTurns(start: Turn, end: Turn): void;
	resize(): void;
	dispose(): void;
	renderer: THREE.WebGLRenderer;
	/** For inspection in dev. */
	scene: THREE.Scene;
	camera: THREE.PerspectiveCamera;
}

export async function createTilePhone(
	canvas: HTMLCanvasElement,
	video: HTMLVideoElement,
	opts: {
		model: string;
		/** A watch beside the phone, its screen a still image or a video. */
		watch?: { model: string; screen: string | HTMLVideoElement };
		/** The phone set aside and leaning, on wide tiles. */
		aside?: Aside;
		/** Two more phones fanned out behind it, after Apple's Siri AI
		 * tile, each playing its own video. */
		fan?: { left: HTMLVideoElement; right: HTMLVideoElement };
		/** Rise from below the bottom edge, facing the reader, instead of
		 * turning in from the side. */
		rise?: boolean;
		/** The phone alone, centred and this fraction of the frame's height,
		 * instead of framed like a tile's art (the Readiness section and
		 * Progress rows, ScrollPhone.svelte). */
		fill?: number;
	}
): Promise<TilePhone> {
	let start = START;
	let end = END;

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
	pmrem.dispose();
	await breathe();
	const key = new THREE.DirectionalLight(0xffffff, 1.6);
	key.position.set(-6, 10, 8);
	const rim = new THREE.DirectionalLight(0xffffff, 2.4);
	rim.position.set(8, 4, -6);
	scene.add(key, rim);

	const fov = opts.rise ? RISE_FOV : FOV;
	const camera = new THREE.PerspectiveCamera(fov, 1, 0.01, 100);

	const loader = new GLTFLoader();
	loader.setMeshoptDecoder(MeshoptDecoder);
	MeshoptDecoder.useWorkers?.(2);
	const phone = (await loader.loadAsync(opts.model)).scene;

	const screenTexture = new THREE.VideoTexture(video);
	screenTexture.colorSpace = THREE.SRGBColorSpace;
	screenTexture.flipY = false;
	screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

	const materials: Record<string, THREE.Material> = {
		// The source's screen faces inward; draw both sides.
		screen: new THREE.MeshBasicMaterial({
			map: screenTexture,
			toneMapped: false,
			side: THREE.DoubleSide
		}),
		// The cover glass is left out: the source cuts the old island out of
		// it, and even a faint sheen drew that hole as an outline round the
		// recorded island.
		glass: new THREE.MeshBasicMaterial({ visible: false }),
		case: new THREE.MeshPhysicalMaterial({ color: 0x1d1d1f, metalness: 1, roughness: 0.4 }),
		// Bezels and the Dynamic Island: unlit black, so the island reads as
		// one with the black island the recordings draw under it. Lit, its
		// specular turned it grey.
		black: new THREE.MeshBasicMaterial({ color: 0x000000 }),
		lens: new THREE.MeshPhysicalMaterial({
			color: 0x0b0b10,
			metalness: 0.6,
			roughness: 0.15,
			clearcoat: 1
		})
	};
	phone.traverse((o) => {
		const mesh = o as THREE.Mesh;
		if (!mesh.isMesh) return;
		mesh.material = materials[(mesh.material as THREE.Material).name] ?? materials.black;
	});
	phone.traverse((o) => {
		const mesh = o as THREE.Mesh;
		if (mesh.isMesh && mesh.material === materials.screen) solidScreen(mesh);
	});

	const pivot = new THREE.Group();
	pivot.add(phone);
	scene.add(pivot);

	// The watch, if any: its own pivot, turning with the phone.
	let watchPivot: THREE.Group | undefined;
	let watchMaterials: Record<string, THREE.Material> = {};
	let watchScreen: THREE.Texture | undefined;
	const watchGrain = { value: new THREE.Matrix4() };
	if (opts.watch) {
		const screen = opts.watch.screen;
		const [gltf, tex] = await Promise.all([
			loader.loadAsync(opts.watch.model),
			typeof screen === 'string'
				? new THREE.TextureLoader().loadAsync(screen)
				: Promise.resolve(new THREE.VideoTexture(screen))
		]);
		tex.colorSpace = THREE.SRGBColorSpace;
		tex.flipY = false;
		watchScreen = tex;
		watchMaterials = dressWatch(gltf.scene, tex, watchGrain);
		watchPivot = new THREE.Group();
		watchPivot.add(gltf.scene);
		scene.add(watchPivot);
	}

	const grainSpace = { value: new THREE.Matrix4() };
	addGrain(materials.case as THREE.MeshPhysicalMaterial, grainSpace, { scale: 260, amount: 0.2 });

	// The fan: two copies of the phone, each with its own screen and its
	// own grain space; they swing out from behind the front phone.
	const sides: { pivot: THREE.Group; grain: { value: THREE.Matrix4 }; dir: number }[] = [];
	const sideTextures: THREE.Texture[] = [];
	const sideMaterials: THREE.Material[] = [];
	if (opts.fan) {
		const textures = [opts.fan.left, opts.fan.right].map((v) => new THREE.VideoTexture(v));
		textures.forEach((tex, i) => {
			tex.colorSpace = THREE.SRGBColorSpace;
			tex.flipY = false;
			tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
			sideTextures.push(tex);
			const grain = { value: new THREE.Matrix4() };
			const screenMat = new THREE.MeshBasicMaterial({
				map: tex,
				toneMapped: false,
				side: THREE.DoubleSide
			});
			const caseMat = (materials.case as THREE.MeshPhysicalMaterial).clone();
			addGrain(caseMat, grain, { scale: 260, amount: 0.2 });
			sideMaterials.push(screenMat, caseMat);
			const copy = phone.clone(true);
			copy.traverse((o) => {
				const mesh = o as THREE.Mesh;
				if (!mesh.isMesh) return;
				if (mesh.material === materials.screen) mesh.material = screenMat;
				else if (mesh.material === materials.case) mesh.material = caseMat;
			});
			const side = new THREE.Group();
			side.add(copy);
			scene.add(side);
			sides.push({ pivot: side, grain, dir: i === 0 ? -1 : 1 });
		});
	}

	const qa = new THREE.Quaternion();
	const qb = new THREE.Quaternion();
	const e = new THREE.Euler();
	const deg = THREE.MathUtils.degToRad;
	const qAside = new THREE.Quaternion();
	const qRise = new THREE.Quaternion().setFromEuler(e.set(deg(RISE.rx), deg(RISE.ry), 0, 'YXZ'));
	const qw = new THREE.Quaternion().setFromEuler(
		e.set(deg(WATCH_START.rx), deg(WATCH_START.ry), deg(WATCH_START.rz ?? 0), 'YXZ')
	);
	function setTurns(a: Turn, b: Turn) {
		start = a;
		end = b;
		qa.setFromEuler(e.set(deg(a.rx), deg(a.ry), deg(a.rz ?? 0), 'YXZ'));
		qb.setFromEuler(e.set(deg(b.rx), deg(b.ry), deg(b.rz ?? 0), 'YXZ'));
		const ae = opts.aside?.end ?? b;
		qAside.setFromEuler(e.set(deg(ae.rx), deg(ae.ry), deg(ae.rz ?? 0), 'YXZ'));
	}
	setTurns(start, end);

	function resize() {
		const { clientWidth: w, clientHeight: h } = canvas;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	}
	resize();

	function render(p: number) {
		const place = framing(camera.aspect, !!watchPivot, opts.aside, !!opts.fan, fov, opts.fill);
		const aside = opts.aside && camera.aspect >= 1.2;
		if (opts.rise) {
			// Facing the reader throughout; from just past the bottom edge (a
			// little more, for the case's depth) up to its pose.
			const H = 2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * place.distance;
			const below = -H / 2 - PHONE.h * 0.55;
			pivot.quaternion.copy(qRise);
			pivot.position.set(place.phone.x, THREE.MathUtils.lerp(below, place.phone.y, p), 0);
		} else {
			pivot.quaternion.slerpQuaternions(qa, aside ? qAside : qb, p);
			pivot.position.set(place.phone.x, place.phone.y, 0);
		}
		camera.position.set(0, 0, place.distance);
		camera.lookAt(0, 0, 0);
		pivot.updateMatrixWorld();
		grainSpace.value.copy(pivot.matrixWorld).invert();
		const behind = new THREE.Vector3();
		for (const side of sides) {
			const f = FAN[camera.aspect < 1.2 ? 'portrait' : 'wide'];
			const { distance } = place;
			const k = 2 * Math.tan(THREE.MathUtils.degToRad(fov / 2));
			const H = k * distance;
			const W = H * camera.aspect;
			const x = THREE.MathUtils.lerp(place.phone.x, (f.x[side.dir < 0 ? 0 : 1] - 0.5) * W, p);
			const y = THREE.MathUtils.lerp(place.phone.y, (0.5 - f.top) * H - PHONE.h / 2, p);
			// Tucked behind the front phone's back at first, then back by `depth`.
			behind.set(0, 0, -0.12 * (1 - p)).applyQuaternion(pivot.quaternion);
			side.pivot.position.set(x + behind.x, y + behind.y, -f.depth * p + behind.z);
			// Edge-on with the front phone at first, so the stack reads as one.
			const ry = THREE.MathUtils.lerp(start.ry, -side.dir * f.ry, p);
			side.pivot.rotation.set(THREE.MathUtils.degToRad(start.rx * (1 - p)), THREE.MathUtils.degToRad(ry), 0, 'YXZ');
			side.pivot.updateMatrixWorld();
			side.grain.value.copy(side.pivot.matrixWorld).invert();
		}
		if (watchPivot) {
			watchPivot.quaternion.slerpQuaternions(qw, qb, p);
			watchPivot.scale.setScalar(place.watch.scale);
			watchPivot.position.set(place.watch.x, place.watch.y, 0);
			watchPivot.updateMatrixWorld();
			watchGrain.value.copy(watchPivot.matrixWorld).invert();
		}
		renderer.render(scene, camera);
	}

	await warm(renderer, scene, camera);

	return {
		render,
		setTurns,
		resize,
		renderer,
		scene,
		camera,
		dispose() {
			screenTexture.dispose();
			watchScreen?.dispose();
			sideTextures.forEach((t) => t.dispose());
			sideMaterials.forEach((m) => m.dispose());
			env.dispose();
			Object.values(materials).forEach((m) => m.dispose());
			Object.values(watchMaterials).forEach((m) => m.dispose());
			watchPivot?.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
			phone.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
			renderer.dispose();
		}
	};
}
