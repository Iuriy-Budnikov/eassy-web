import { LANGUAGES } from '$lib/i18n/languages';
import { PAGE_KEYS, alternates, indexed } from '$lib/i18n/pages';
import { absolute } from '$lib/search/site';

export const prerender = true;

/**
 * Every indexed page in every Site language, each naming its Language
 * versions (and English as the default) so search engines pair them up.
 */
export function GET() {
	const urls = PAGE_KEYS.filter(indexed).flatMap((key) => {
		const alts = alternates(key);
		const links = [
			...alts.map(
				(a) =>
					`\t\t<xhtml:link rel="alternate" hreflang="${LANGUAGES[a.lang].tag}" href="${absolute(a.path)}"/>`
			),
			`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(key)}"/>`
		].join('\n');
		return alts.map((a) => `\t<url>\n\t\t<loc>${absolute(a.path)}</loc>\n${links}\n\t</url>`);
	}).join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
