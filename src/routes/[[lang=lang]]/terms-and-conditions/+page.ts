import { loadContent } from '$lib/content';

import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => loadContent('terms', (await parent()).lang);
