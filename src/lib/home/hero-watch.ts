/**
 * The Hero watch (GLOSSARY.md, docs/adr/0002): a 3D Apple Watch Ultra 3 in
 * black titanium, its screen playing the Hero clip, after Apple's Watch
 * Ultra 4 hero. Loaded on demand; Hero.svelte owns the fallbacks.
 *
 * The model (static/models/hero-watch.glb, built by
 * scripts/build-hero-watch.mjs) stands upright with its screen facing +Z,
 * centred on the screen, with five named materials: screen, band, bezel,
 * accent, case.
 *
 * The camera stays put; the watch turns, as in Apple's hero: it starts
 * three-quarters toward the reader, screen upright and the case in shadow,
 * then lies back and turns its crown to the reader while the light comes up
 * on the titanium, and holds there, cut by the bottom edge with the screen
 * reading sideways. The turn follows the clip's time and is over in its
 * first three seconds; the set it shows (started, run, finished, logged,
 * then the rest timer) plays on through the end pose.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { breathe, warm } from './three-gate';

export interface Pose {
	/** Degrees, applied X then Y then Z to the upright watch. */
	rx: number;
	ry: number;
	rz: number;
	/** Screen centre's position in the frame, in model units. */
	x: number;
	y: number;
	/** Camera distance, in model units. */
	distance: number;
	/** Light on the case, 0..1 (the screen is lit on its own). */
	light: number;
}

/** Apple's start frame: tilted well back, screen upright and turned a
 * little toward the crown, the case in shadow. Poses are matched to
 * Apple's frames by position in the 1680x594 media box. */
export const START: Pose = { rx: -60, ry: -12, rz: 10, x: -0.6, y: 0.6, distance: 16.8, light: 0.3 };
/** Apple's end frame: lying back, top to the right, crown toward the
 * reader, cut by the bottom edge. The screen reads sideways. */
export const END: Pose = { rx: -68, ry: 0, rz: -90, x: 0, y: 2.2, distance: 19, light: 1 };

/** Clip seconds over which the watch tilts from START to END. */
const TILT_FROM = 0.4;
const TILT_TO = 2.8;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function progressAt(seconds: number) {
	return ease(THREE.MathUtils.clamp((seconds - TILT_FROM) / (TILT_TO - TILT_FROM), 0, 1));
}

export interface HeroWatch {
	/** Draws the watch at a point between START (0) and END (1). */
	render(progress: number): void;
	/** For tuning: replaces the two poses. */
	setPoses(start: Pose, end: Pose): void;
	resize(): void;
	dispose(): void;
	renderer: THREE.WebGLRenderer;
	/** The loaded model, for tuning in dev. */
	model: THREE.Object3D;
}

/**
 * Bead-blasted titanium, as on Apple's: a fine speckle of tiny dots, each a
 * little glossier or a little duller (and darker) than the surface around
 * it. The dots live in the watch's own space, so they stay put as it turns.
 * `scale` is dot cells per model unit (the screen is about 6 units wide);
 * `amount` is how far a dot moves the roughness.
 */
export function addGrain(
	material: THREE.MeshPhysicalMaterial,
	space: { value: THREE.Matrix4 },
	opts: { scale: number; amount: number }
) {
	material.onBeforeCompile = (shader) => {
		shader.uniforms.uGrainSpace = space;
		shader.vertexShader = shader.vertexShader
			.replace(
				'#include <common>',
				'#include <common>\nuniform mat4 uGrainSpace;\nvarying vec3 vGrainPos;'
			)
			.replace(
				'#include <worldpos_vertex>',
				'#include <worldpos_vertex>\nvGrainPos = (uGrainSpace * modelMatrix * vec4(transformed, 1.0)).xyz;'
			);
		shader.fragmentShader = shader.fragmentShader
			.replace(
				'#include <common>',
				`#include <common>
varying vec3 vGrainPos;
float grainHash(vec3 p) {
	p = fract(p * 0.3183099 + 0.1);
	p *= 17.0;
	return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
// One dot per cell at a random spot, signed: +1 glossy, -1 dull, 0 none.
float speck(vec3 p) {
	vec3 i = floor(p);
	vec3 f = fract(p);
	float h = grainHash(i);
	vec3 o = vec3(grainHash(i + 3.1), grainHash(i + 7.7), grainHash(i + 13.3)) * 0.6 + 0.2;
	float spot = 1.0 - smoothstep(0.12, 0.26, length(f - o));
	return spot * (h > 0.5 ? 1.0 : -1.0);
}`
			)
			.replace(
				'#include <roughnessmap_fragment>',
				`#include <roughnessmap_fragment>
{
	vec3 gp = vGrainPos * ${opts.scale.toFixed(1)};
	float s = speck(gp) * 0.6 + speck(gp * 1.9 + 5.0) * 0.4;
	roughnessFactor = clamp(roughnessFactor - s * ${opts.amount.toFixed(3)}, 0.04, 1.0);
	diffuseColor.rgb *= 1.0 + min(s, 0.0) * 0.35;
}`
			);
	};
	material.customProgramCacheKey = () => `speck-${opts.scale}-${opts.amount}`;
}

/**
 * Gives the watch model (static/models/hero-watch.glb) its finishes, keyed
 * by its material names: black titanium with bead-blast grain, a black
 * bezel, the black Ocean band, the orange crown ring, and `screen` showing
 * `screen` unlit. `grainSpace` is the inverse of the watch's world matrix,
 * kept current by the caller. Returns the materials, for disposal.
 */
export function dressWatch(
	watch: THREE.Object3D,
	screen: THREE.Texture,
	grainSpace: { value: THREE.Matrix4 },
	/** Colours for the case and band, if not the black titanium default. */
	finish: { case?: number; band?: number } = {}
): Record<string, THREE.Material> {
	const materials: Record<string, THREE.Material> = {
		screen: new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }),
		case: new THREE.MeshPhysicalMaterial({
			color: finish.case ?? 0x151517,
			metalness: 1,
			roughness: 0.42,
			envMapIntensity: 1.1
		}),
		bezel: new THREE.MeshPhysicalMaterial({
			color: 0x050505,
			metalness: 0,
			roughness: 0.08,
			clearcoat: 1
		}),
		band: new THREE.MeshPhysicalMaterial({
			color: finish.band ?? 0x0b0b0c,
			metalness: 0,
			roughness: 0.72,
			sheen: 0.4,
			sheenRoughness: 0.8
		}),
		accent: new THREE.MeshPhysicalMaterial({ color: 0xff4f1a, metalness: 0.3, roughness: 0.4 })
	};
	watch.traverse((o) => {
		const mesh = o as THREE.Mesh;
		if (!mesh.isMesh) return;
		const name = (mesh.material as THREE.Material).name;
		mesh.material = materials[name] ?? materials.case;
	});
	addGrain(materials.case as THREE.MeshPhysicalMaterial, grainSpace, { scale: 30, amount: 0.22 });
	addGrain(materials.band as THREE.MeshPhysicalMaterial, grainSpace, { scale: 26, amount: 0.12 });
	return materials;
}

export async function createHeroWatch(
	canvas: HTMLCanvasElement,
	video: HTMLVideoElement,
	opts: {
		model: string;
		start?: Pose;
		end?: Pose;
		/** Poses for narrow frames (phones), if not the same ones stepped back. */
		narrow?: { start: Pose; end: Pose };
	}
): Promise<HeroWatch> {
	let start = opts.start ?? START;
	let end = opts.end ?? END;
	const wide = { start, end };

	const renderer = new THREE.WebGLRenderer({
		canvas,
		antialias: true,
		alpha: false,
		preserveDrawingBuffer: false
	});
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.setClearColor(0x000000, 1);
	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1;
	renderer.outputColorSpace = THREE.SRGBColorSpace;

	await breathe();

	const scene = new THREE.Scene();
	const pmrem = new THREE.PMREMGenerator(renderer);
	const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environment = env;
	pmrem.dispose();
	await breathe();

	// A soft key from top left, a rim from behind right: titanium reads by
	// its edges on black.
	const key = new THREE.DirectionalLight(0xffffff, 1.6);
	key.position.set(-6, 10, 8);
	const rim = new THREE.DirectionalLight(0xffffff, 2.4);
	rim.position.set(8, 4, -6);
	scene.add(key, rim);

	const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 200);

	const loader = new GLTFLoader();
	loader.setMeshoptDecoder(MeshoptDecoder);
	MeshoptDecoder.useWorkers?.(2);
	const gltf = await loader.loadAsync(opts.model);
	const watch = gltf.scene;

	const screenTexture = new THREE.VideoTexture(video);
	screenTexture.colorSpace = THREE.SRGBColorSpace;
	screenTexture.flipY = false;
	screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

	const pivot = new THREE.Group();
	pivot.add(watch);
	scene.add(pivot);

	// The grain lives in the watch's space: world → pivot, refreshed per frame.
	const grainSpace = { value: new THREE.Matrix4() };
	const materials = dressWatch(watch, screenTexture, grainSpace);

	const qa = new THREE.Quaternion();
	const qb = new THREE.Quaternion();
	const e = new THREE.Euler();
	const deg = THREE.MathUtils.degToRad;
	function setPoses(a: Pose, b: Pose) {
		start = a;
		end = b;
		qa.setFromEuler(e.set(deg(a.rx), deg(a.ry), deg(a.rz), 'XYZ'));
		qb.setFromEuler(e.set(deg(b.rx), deg(b.ry), deg(b.rz), 'XYZ'));
	}
	setPoses(start, end);

	function resize() {
		const { clientWidth: w, clientHeight: h } = canvas;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		const poses = opts.narrow && camera.aspect < 1.3 ? opts.narrow : wide;
		if (poses.start !== start || poses.end !== end) setPoses(poses.start, poses.end);
	}
	resize();

	function render(p: number) {
		pivot.quaternion.slerpQuaternions(qa, qb, p);
		const lerp = THREE.MathUtils.lerp;
		pivot.position.set(lerp(start.x, end.x, p), lerp(start.y, end.y, p), 0);
		// Narrow frames (phones) step back so the watch keeps its width,
		// unless they have poses of their own.
		const fit = opts.narrow ? 1 : Math.max(1, 1.3 / camera.aspect);
		camera.position.set(0, 0, lerp(start.distance, end.distance, p) * fit);
		camera.lookAt(0, 0, 0);
		const light = lerp(start.light, end.light, p);
		key.intensity = 1.6 * light;
		rim.intensity = 2.4 * light;
		scene.environmentIntensity = light;
		pivot.updateMatrixWorld();
		grainSpace.value.copy(pivot.matrixWorld).invert();
		renderer.render(scene, camera);
	}

	await warm(renderer, scene, camera);

	return {
		render,
		setPoses,
		resize,
		renderer,
		model: watch,
		dispose() {
			screenTexture.dispose();
			env.dispose();
			Object.values(materials).forEach((m) => m.dispose());
			watch.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
			renderer.dispose();
		}
	};
}
