import { INDEXED_PATHS, absolute } from '$lib/search/site';

export const prerender = true;

export function GET() {
	const urls = INDEXED_PATHS.map((p) => `\t<url><loc>${absolute(p)}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
