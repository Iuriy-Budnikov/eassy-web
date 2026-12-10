import { loadContent } from '$lib/content';

import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => loadContent('support', (await parent()).lang);
