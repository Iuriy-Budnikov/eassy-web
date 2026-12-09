// Builds the iPhone model for the Highlights tiles' phones (docs/adr/0002).
//
//   npm run build:tile-phone
//
// Reads assets-src/iphone-17-pro/model.glb (soysean96's "IPHONE 17 PRO",
// CGTrader, Royalty Free License (no AI); git-ignored, download it from
// https://www.cgtrader.com/free-3d-models/electronics/phone/iphone-17-pro-3d-model
// and save it as that path) and writes static/models/tile-phone.glb.
//
// The source is one mesh of twelve primitives, lying on its back in the
// scene, plus a 3D "PRO" logo and a stray plane. This keeps the phone,
// stands it up (screen facing +Z, top +Y, centred on the screen), gives the
// screen a clean 0..1 UV so the page can play a video on it (its own UVs
// run off the edge), drops the source's textures (Apple's stock wallpaper
// and a photo) and names each primitive's material by role for the page:
//
//   screen  the display, under the video
//   glass   the cover glass over it
//   case    the titanium frame, back and camera plateau (orange in the source)
//   black   bezels, Dynamic Island, port and speaker holes
//   lens    camera lenses and their rings
//
// then meshopt-compresses the result.

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, flatten, join, prune, weld, meshopt, quantize, unpartition } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';

const SRC = 'assets-src/iphone-17-pro/model.glb';
const OUT = 'static/models/tile-phone.glb';

// Source material name → role.
const ROLE = {
	'screen.001': 'screen',
	'glass.002': 'glass',
	'basecolor.001': 'case',
	'metalframe.002': 'case',
	'backpanel.001': 'case',
	'Material.005': 'case',
	'black.002': 'black',
	'Material.006': 'black',
	'gray.001': 'black',
	'metaL.001': 'lens',
	'lensinglass': 'lens',
	'Material.001': 'lens'
};
const COLOURS = {
	screen: [0, 0, 0, 1],
	glass: [0.8, 0.8, 0.8, 0.1],
	case: [0.2, 0.2, 0.2, 1],
	black: [0.01, 0.01, 0.01, 1],
	lens: [0.05, 0.05, 0.08, 1]
};

await MeshoptEncoder.ready;
const io = new NodeIO()
	.registerExtensions(ALL_EXTENSIONS)
	.registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(SRC);
const root = doc.getRoot();

// Keep only the phone: its node is the one carrying the screen.
const phoneNode = root
	.listNodes()
	.find((n) => n.getMesh()?.listPrimitives().some((p) => p.getMaterial()?.getName() === 'screen.001'));
if (!phoneNode) throw new Error('no phone node');
for (const node of root.listNodes()) if (node !== phoneNode) node.dispose();
// Work in the mesh's own space (upright, screen facing -X); drop the
// scene's lying-down transform.
phoneNode.setTranslation([0, 0, 0]).setRotation([0, 0, 0, 1]).setScale([1, 1, 1]);
const scene = root.listScenes()[0];
if (!scene.listChildren().includes(phoneNode)) scene.addChild(phoneNode);

const mats = Object.fromEntries(
	Object.entries(COLOURS).map(([name, c]) => [name, doc.createMaterial(name).setBaseColorFactor(c)])
);

const prims = phoneNode.getMesh().listPrimitives();
const screenPrim = prims.find((p) => p.getMaterial().getName() === 'screen.001');

// Turn -X to +Z: a quarter turn about Y, (x, y, z) → (z, y, -x). Centre on
// the screen.
const turn = ([x, y, z]) => [z, y, -x];
const sp = screenPrim.getAttribute('POSITION');
const lo = [Infinity, Infinity, Infinity];
const hi = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < sp.getCount(); i++) {
	const p = turn(sp.getElement(i, []));
	for (let j = 0; j < 3; j++) {
		lo[j] = Math.min(lo[j], p[j]);
		hi[j] = Math.max(hi[j], p[j]);
	}
}
const centre = lo.map((l, j) => (l + hi[j]) / 2);

// The Dynamic Island. The app's own recordings already draw it, exactly where
// it belongs, so the source's island (which sits a little off) goes; only
// its front camera stays, moved into the right of the recorded island
// (screen u 0.60, v 0.033, on the picture inset 2.5% as tile-phone.ts draws
// it). Source space: the front face is x < -0.02, the
// island's band |z| < 0.12, 0.72 < y < 0.80.
const inIsland = ([x, y, z]) => x < -0.02 && y > 0.72 && y < 0.8 && Math.abs(z) < 0.12;
// x pulls it just in front of the (now solid) screen.
const CAMERA_SHIFT = { x: -0.004, y: -0.005, z: 0.003 };
for (const prim of prims) {
	const name = prim.getMaterial().getName();
	const pos = prim.getAttribute('POSITION');
	if (name === 'black.002') {
		const idx = prim.getIndices();
		const keep = [];
		for (let t = 0; t < idx.getCount(); t += 3) {
			const tri = [idx.getScalar(t), idx.getScalar(t + 1), idx.getScalar(t + 2)];
			if (!tri.every((i) => inIsland(pos.getElement(i, [])))) keep.push(...tri);
		}
		idx.setArray(new Uint32Array(keep));
	} else if (name === 'lensinglass') {
		for (let i = 0; i < pos.getCount(); i++) {
			const v = pos.getElement(i, []);
			if (inIsland(v)) pos.setElement(i, [v[0] + CAMERA_SHIFT.x, v[1] + CAMERA_SHIFT.y, v[2] + CAMERA_SHIFT.z]);
		}
	}
}

for (const prim of prims) {
	const pos = prim.getAttribute('POSITION');
	for (let i = 0; i < pos.getCount(); i++) {
		const p = turn(pos.getElement(i, []));
		pos.setElement(i, [p[0] - centre[0], p[1] - centre[1], p[2] - centre[2]]);
	}
	const nor = prim.getAttribute('NORMAL');
	if (nor) for (let i = 0; i < nor.getCount(); i++) nor.setElement(i, turn(nor.getElement(i, [])));

	const role = ROLE[prim.getMaterial().getName()] ?? 'black';
	prim.setMaterial(mats[role]);
	if (role === 'screen') {
		// Planar UVs over the screen's own rectangle; v runs top to bottom,
		// as a video texture with flipY off expects.
		const w = hi[0] - lo[0];
		const h = hi[1] - lo[1];
		const uv = doc.createAccessor().setType('VEC2').setArray(new Float32Array(pos.getCount() * 2));
		for (let i = 0; i < pos.getCount(); i++) {
			const [x, y] = pos.getElement(i, []);
			uv.setElement(i, [(x + w / 2) / w, (h / 2 - y) / h]);
		}
		prim.setAttribute('TEXCOORD_0', uv);
	} else {
		prim.setAttribute('TEXCOORD_0', null);
	}
}
// The source's own materials and textures (the wallpaper among them) go.
for (const m of root.listMaterials()) if (!Object.values(mats).includes(m)) m.dispose();
for (const t of root.listTextures()) t.dispose();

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

for (const node of root.listNodes()) {
	const mesh = node.getMesh();
	if (!mesh) continue;
	const name = mesh.listPrimitives()[0].getMaterial().getName();
	mesh.setName(name);
	node.setName(name);
}
console.log('screen', lo.map((l, j) => +(hi[j] - l).toFixed(3)), 'meshes', root.listMeshes().map((m) => m.getName()));

await io.write(OUT, doc);
console.log('wrote', OUT);
