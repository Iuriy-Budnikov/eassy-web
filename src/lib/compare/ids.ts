/**
 * The competitors eassy is compared with, by slug, in the order the
 * /compare/ hub lists them. Kept apart from the data so `pages.ts` (read by
 * vite.config.ts) can build every Comparison page's path without loading it.
 * GLOSSARY.md: Comparison page, Alternatives page, Roundup.
 */
export const COMPETITOR_IDS = ['hevy', 'strong', 'fitbod', 'jefit', 'stronglifts', 'alpha-progression'] as const;

export type CompetitorId = (typeof COMPETITOR_IDS)[number];

/** Those with a Comparison page so far: `/compare/<id>`. */
export const COMPARED: readonly CompetitorId[] = COMPETITOR_IDS;
