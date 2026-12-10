import { appRating } from '$lib/rating';

import type { PageLoad } from './$types';

export const prerender = true;

/** The App Store rating, for the SoftwareApplication markup ($lib/rating). */
export const load: PageLoad = async ({ fetch }) => ({ rating: await appRating(fetch) });
