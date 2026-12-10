/** The canonical origin every absolute URL on the site is built from. */
export const ORIGIN = 'https://eassy.app';

/** An absolute URL for a site path ("/tools" → "https://eassy.app/tools"). */
export const absolute = (path: string) => `${ORIGIN}${path === '/' ? '/' : path}`;

/** One step in a Search page's breadcrumbs, from the homepage down. */
export type Crumb = { name: string; path: string };
