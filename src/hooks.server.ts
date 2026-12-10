import type { Handle } from '@sveltejs/kit';

import { LANGUAGES, isLang } from '$lib/i18n/languages';
import { lookup } from '$lib/i18n/pages';

/**
 * Sets `<html lang>` to the page's Site language, and gives each Language
 * version of the support page FAQPage structured data.
 */
export const handle: Handle = ({ event, resolve }) => {
	const lang = isLang(event.params.lang) ? event.params.lang : 'en';
	const isSupport = lookup(event.url.pathname)?.key === '/support';
	return resolve(event, {
		transformPageChunk: ({ html }) => {
			html = html.replace('%lang%', LANGUAGES[lang].tag);
			return isSupport ? withFaq(html) : html;
		}
	});
};

const text = (fragment: string) =>
	fragment
		.replace(/<[^>]+>/g, ' ')
		.replace(/&nbsp;|&#160;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, ' ')
		.trim();

/**
 * The support page is a list of questions: each `<h2>` is one, and the
 * content up to the next `<h2>` is its answer. Reading them off the rendered
 * page keeps the structured data in every language without a second copy of
 * the text. Prerendered pages arrive here whole, so the regex sees all of it.
 */
function withFaq(html: string): string {
	const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
	const sections = main.split(/<h2\b[^>]*>/).slice(1);
	const faq = sections
		.map((section) => {
			const [question, rest] = section.split('</h2>');
			return { q: text(question), a: text(rest ?? '') };
		})
		.filter(({ q, a }) => q && a);
	if (faq.length === 0) return html;

	const ld = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a }
		}))
	};
	// `</` can't appear inside the script element, so escape it in the JSON.
	const script = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
	return html.replace('</head>', `${script}</head>`);
}
