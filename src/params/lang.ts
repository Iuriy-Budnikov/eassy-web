import type { ParamMatcher } from '@sveltejs/kit';

import { PREFIXED } from '$lib/i18n/languages';

/** A language prefix: every Site language but English, which has none. */
export const match: ParamMatcher = (param) => (PREFIXED as string[]).includes(param);
