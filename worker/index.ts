import sveltekit from '../.svelte-kit/cloudflare/_worker.js';
import { isLang, pickLanguage, type Lang } from '../src/lib/i18n/languages';

/**
 * The Worker in front of SvelteKit's. Its one job: send a reader who lands on
 * `/` to their own Site language (docs/adr/0003-language-url-scheme.md).
 *
 * `/` is prerendered, so SvelteKit would serve it as a static file without
 * running any hook; `run_worker_first: ["/"]` in wrangler.jsonc routes just
 * that path here. Everything else goes straight to SvelteKit.
 *
 * The adapter writes its Worker to the `main` of the config it reads, so it
 * is pointed at wrangler.adapter.jsonc instead of wrangler.jsonc; otherwise it
 * would overwrite this file.
 *
 * A language chosen in the Language switcher (the `eassy_lang` cookie) wins
 * over the browser's. Search bots are never redirected, so they index the
 * English homepage and find the others through hreflang.
 */

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i;

function chosen(cookie: string | null): Lang | null {
	const value = cookie?.match(/(?:^|;\s*)eassy_lang=([a-z]+)/)?.[1];
	return isLang(value) ? value : null;
}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname !== '/' || (request.method !== 'GET' && request.method !== 'HEAD')) {
			return sveltekit.fetch(request, env, ctx);
		}

		const agent = request.headers.get('User-Agent') ?? '';
		const lang = BOT.test(agent)
			? null
			: (chosen(request.headers.get('Cookie')) ??
				pickLanguage(request.headers.get('Accept-Language')));

		if (lang && lang !== 'en') {
			return new Response(null, {
				status: 302,
				headers: {
					Location: `/${lang}${url.search}`,
					'Cache-Control': 'private, no-store',
					Vary: 'Accept-Language, Cookie'
				}
			});
		}

		const response = await sveltekit.fetch(request, env, ctx);
		const headers = new Headers(response.headers);
		headers.append('Vary', 'Accept-Language, Cookie');
		return new Response(response.body, { status: response.status, headers });
	}
};
