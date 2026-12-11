#!/usr/bin/env node
/**
 * Deletes the prerendered pages' __data.json files from the Cloudflare build.
 *
 * SvelteKit writes one beside every page with a server load, for client-side
 * navigation. Those are the Search pages built from data (exercises, hubs,
 * Guides, glossary, Programs): they render inside SearchPage with `reload`,
 * so every link on them is a full page load, and links to them from other
 * pages carry `data-sveltekit-reload`. Nothing requests the files, and they
 * were nearly half of a deploy that Cloudflare caps at 20,000 files. The
 * other pages keep client-side navigation; they have no server load, so they
 * have no __data.json to lose. A new page with a server load needs `reload`
 * too, or a link into it would fall back to a full load after a 404.
 *
 * Runs after `vite build` (package.json "build").
 */
import { readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '.svelte-kit/cloudflare');

let removed = 0;
for (const entry of readdirSync(OUT, { recursive: true, withFileTypes: true })) {
	if (entry.isFile() && entry.name === '__data.json') {
		rmSync(join(entry.parentPath, entry.name));
		removed++;
	}
}
console.log(`Removed ${removed} __data.json files`);
