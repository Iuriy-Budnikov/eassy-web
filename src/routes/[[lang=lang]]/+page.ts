import type { PageLoad } from './$types';

export const prerender = true;

/** The app's App Store rating at build time, or null if it has none yet. */
export type AppRating = { value: number; count: number };

/**
 * Google only accepts SoftwareApplication structured data with a real rating,
 * so the homepage reads the App Store's public lookup when it is prerendered
 * and leaves the app markup out until there are ratings. A failed lookup is
 * treated as no rating: the build never depends on it.
 */
export const load: PageLoad = async ({ fetch }) => {
	let rating: AppRating | null = null;
	try {
		const res = await fetch('https://itunes.apple.com/lookup?id=6768224115&country=us');
		const app = (await res.json()).results?.[0];
		if (app?.userRatingCount > 0) {
			rating = { value: app.averageUserRating, count: app.userRatingCount };
		}
	} catch {
		// Offline build or App Store hiccup: publish without the app markup.
	}
	return { rating };
};
