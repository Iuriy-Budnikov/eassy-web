/** The canonical origin every absolute URL on the site is built from. */
export const ORIGIN = 'https://eassy.app';

/** An absolute URL for a site path ("/tools" → "https://eassy.app/tools"). */
export const absolute = (path: string) => `${ORIGIN}${path === '/' ? '/' : path}`;

/**
 * Every indexed page, which is what `sitemap.xml` lists. A page that is
 * `noindex` is left out (docs/seo-sitemap.md). Add a page here when it ships.
 */
export const INDEXED_PATHS = [
	'/',
	'/tools',
	'/tools/one-rep-max-calculator',
	'/tools/one-rep-max-calculator/bench',
	'/tools/one-rep-max-calculator/squat',
	'/tools/one-rep-max-calculator/deadlift',
	'/tools/plate-calculator',
	'/support',
	'/privacy-policy',
	'/terms-and-conditions'
] as const;

/** One step in a Search page's breadcrumbs, from the homepage down. */
export type Crumb = { name: string; path: string };
