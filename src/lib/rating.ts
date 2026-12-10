/** The app's App Store rating at build time, or null if it has none yet. */
export type AppRating = { value: number; count: number };

/**
 * Google only accepts SoftwareApplication structured data with a real rating,
 * so a page that carries it reads the App Store's public lookup when it is
 * prerendered and leaves the app markup out until there are ratings. A failed
 * lookup is treated as no rating: the build never depends on it.
 */
export async function appRating(fetch: typeof globalThis.fetch): Promise<AppRating | null> {
	try {
		const res = await fetch('https://itunes.apple.com/lookup?id=6768224115&country=us');
		const app = (await res.json()).results?.[0];
		if (app?.userRatingCount > 0) {
			return { value: app.averageUserRating, count: app.userRatingCount };
		}
	} catch {
		// Offline build or App Store hiccup: publish without the app markup.
	}
	return null;
}

/** SoftwareApplication structured data for eassy, given its rating. */
export function softwareApplication(rating: AppRating, url: string, description: string, downloadUrl: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'eassy',
		applicationCategory: 'HealthApplication',
		operatingSystem: 'iOS, watchOS',
		description,
		url,
		downloadUrl,
		offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: rating.value,
			ratingCount: rating.count
		}
	};
}
