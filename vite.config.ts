import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

import { ALL_PATHS } from './src/lib/i18n/pages';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Deploys to Cloudflare Workers with static assets.
			// See https://svelte.dev/docs/kit/adapter-cloudflare
			adapter: adapter({ config: 'wrangler.adapter.jsonc' }),

			// Inline the page's small stylesheets (under 10 KB each) into the
			// HTML, so first paint doesn't wait on a round trip for each.
			inlineStyleThreshold: 10240,

			// Every page in every Site language. Translated paths are only
			// reachable through `reroute`, so the crawler is given them all.
			prerender: {
				entries: ['*', ...(ALL_PATHS as `/${string}`[]), '/sitemap.xml'],
				// A Tool's preset links carry values in the fragment (`#weight=135&unit=lb`,
				// src/lib/tools/plates.ts), not an element id.
				handleMissingId: ({ id, message }) => {
					if (!id.includes('=')) throw new Error(message);
				}
			}
		})
	]
});
