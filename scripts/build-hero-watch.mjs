// Builds the Hero watch model (docs/adr/0002) for the web.
//
//   node scripts/build-hero-watch.mjs
//
// Reads assets-src/watch-ultra-3/model.gltf (LunaRende's "Apple Watch Ultra 3",
// CGTrader, Royalty Free License (no AI); git-ignored, download it from
// https://www.cgtrader.com/free-3d-models/electronics/phone/apple-watch-ultra-3
// as glTF and save it as that path) and writes
// static/models/hero-watch.glb.
//
// The source arrives as 67 unnamed meshes on 67 identical white materials,
// tilted 35° back. This sorts every mesh into one of five named materials by
// where it sits relative to the screen, which the page then styles:
//
//   screen  the display panel; the page puts the Hero clip on it
//   band    the Ocean Band rubber (anything reaching past the case, |y| > 5)
//   bezel   the black border between the screen and the titanium rim
//   accent  the orange ring on the crown
//   case    everything else: titanium case, crown, buttons, lugs, back
//
// then stands the watch upright (screen facing +Z, top +Y), centres it on the
// screen, merges meshes per material, and meshopt-compresses the result.

import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { clearNodeTransform, dedup, flatten, join, prune, weld, meshopt, quantize, unpartition } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import { mat4, vec3, quat } from './lib/mat.mjs';

const SRC = 'assets-src/watch-ultra-3/model.gltf';
const OUT = 'static/models/hero-watch.glb';

// The display panel: the one 192-triangle mesh 6.1 units across.
const SCREEN_MESH = 23;
// Its normal in the source: 35° back about X.
const FACE = [0, Math.sin((35 * Math.PI) / 180), Math.cos((35 * Math.PI) / 180)];
// Picked out by eye in a throwaway three.js inspector (indices into the
// source's meshes array): the black rings between the screen and the
// titanium rim, and the orange ring on the crown's face.
const BEZEL = new Set([5, 6, 9, 24]);
const ACCENT = new Set([16]);

await MeshoptEncoder.ready;
const io = new NodeIO()
	.registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
	.registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(SRC);
const root = doc.getRoot();
const meshes = root.listMeshes();

// Rotation taking FACE to +Z.
const toFront = quat.fromTo(FACE, [0, 0, 1]);

// Bake every node's transform into its vertices, so each mesh sits in scene
// space under an identity node.
await doc.transform(flatten());
for (const node of root.listNodes()) if (node.getMesh()) clearNodeTransform(node);

const points = (mesh) => {
	const pos = mesh.listPrimitives()[0].getAttribute('POSITION');
	const out = [];
	for (let i = 0; i < pos.getCount(); i++) out.push(pos.getElement(i, [0, 0, 0]));
	return out;
};
const centre = vec3.centre(points(meshes[SCREEN_MESH]));

// Stand the watch up — screen facing +Z, top +Y, centred on the screen —
// by rewriting every vertex and normal.
for (const mesh of meshes) {
	for (const prim of mesh.listPrimitives()) {
		const pos = prim.getAttribute('POSITION');
		for (let i = 0; i < pos.getCount(); i++) {
			pos.setElement(i, quat.rotate(toFront, vec3.sub(pos.getElement(i, [0, 0, 0]), centre)));
		}
		const nor = prim.getAttribute('NORMAL');
		if (nor) {
			for (let i = 0; i < nor.getCount(); i++) {
				nor.setElement(i, quat.rotate(toFront, nor.getElement(i, [0, 0, 0])));
			}
		}
	}
}

// The source band is wider than the case's sides just past the lugs, so its
// wavy edge pokes through them when seen from low down (Apple's angle).
// Narrow it across the watch there — but not in the lug slots themselves,
// which it must fill: full width up to |y| = BAND_FULL, BAND_WIDTH from
// |y| = BAND_NARROW on, eased in between.
const BAND_WIDTH = 0.9;
const BAND_FULL = 3.9;
const BAND_NARROW = 4.8;
const widthAt = (y) => {
	const t = Math.min(1, Math.max(0, (Math.abs(y) - BAND_FULL) / (BAND_NARROW - BAND_FULL)));
	const e = t * t * (3 - 2 * t);
	return 1 + (BAND_WIDTH - 1) * e;
};
function narrow(mesh) {
	for (const prim of mesh.listPrimitives()) {
		const pos = prim.getAttribute('POSITION');
		const nor = prim.getAttribute('NORMAL');
		for (let i = 0; i < pos.getCount(); i++) {
			const [x, y, z] = pos.getElement(i, [0, 0, 0]);
			const k = widthAt(y);
			pos.setElement(i, [x * k, y, z]);
			if (nor) {
				const [nx, ny, nz] = nor.getElement(i, [0, 0, 0]);
				const n = [nx / k, ny, nz];
				const l = Math.hypot(...n);
				nor.setElement(i, [n[0] / l, n[1] / l, n[2] / l]);
			}
		}
	}
}

// The source case sits low on its band: the band's ends show against the
// case's sides instead of tucking under them. Raise everything but the band
// along the screen's normal (up, at Apple's angle) by CASE_LIFT units.
const CASE_LIFT = Number(process.env.CASE_LIFT ?? 0.3);
function lift(mesh) {
	for (const prim of mesh.listPrimitives()) {
		const pos = prim.getAttribute('POSITION');
		for (let i = 0; i < pos.getCount(); i++) {
			const [x, y, z] = pos.getElement(i, [0, 0, 0]);
			pos.setElement(i, [x, y, z + CASE_LIFT]);
		}
	}
}

// Distinct colours, so dedup() can't merge them; the page replaces them
// anyway, keyed by name.
const COLOURS = {
	screen: [0, 0, 0, 1],
	band: [0.05, 0.05, 0.05, 1],
	bezel: [0.01, 0.01, 0.01, 1],
	accent: [1, 0.3, 0.1, 1],
	case: [0.2, 0.2, 0.2, 1]
};
const mats = Object.fromEntries(
	Object.entries(COLOURS).map(([name, c]) => [
		name,
		doc.createMaterial(name).setBaseColorFactor(c).setMetallicFactor(name === 'case' ? 1 : 0)
	])
);

const counts = {};
for (const node of root.listNodes()) {
	const mesh = node.getMesh();
	if (!mesh) continue;
	const i = meshes.indexOf(mesh);
	let kind = 'case';
	if (i === SCREEN_MESH) kind = 'screen';
	else if (BEZEL.has(i)) kind = 'bezel';
	else if (ACCENT.has(i)) kind = 'accent';
	else {
		const ys = points(mesh).map((p) => p[1]);
		if (Math.max(...ys) > 5 || Math.min(...ys) < -5) kind = 'band';
	}
	counts[kind] = (counts[kind] ?? 0) + 1;
	if (kind === 'band') narrow(mesh);
	else lift(mesh);
	for (const prim of mesh.listPrimitives()) {
		prim.setMaterial(mats[kind]);
		// Only the screen carries a texture; UVs elsewhere are dead weight.
		if (kind !== 'screen') prim.setAttribute('TEXCOORD_0', null);
	}
}
console.log('meshes per material', counts);

// Drop the Octane camera.
for (const node of root.listNodes()) if (!node.getMesh() && node.listChildren().length === 0) node.dispose();

for (const m of root.listMaterials()) if (!Object.values(mats).includes(m)) m.dispose();

await doc.transform(
	unpartition(),
	dedup(),
	flatten(),
	join({ keepNamed: false }),
	weld(),
	prune({ keepAttributes: true }),
	quantize(),
	meshopt({ encoder: MeshoptEncoder, level: 'high' })
);

// join() merges by material; name each mesh and node after it.
for (const node of root.listNodes()) {
	const mesh = node.getMesh();
	if (!mesh) continue;
	const name = mesh.listPrimitives()[0].getMaterial().getName();
	mesh.setName(name);
	node.setName(name);
}
console.log('meshes', root.listMeshes().map((m) => m.getName()));

await io.write(OUT, doc);
console.log('wrote', OUT);
