/** One fact about an app, with the page that states it and when it was read. */
export interface Fact {
	/** Plain English; other languages are in ./i18n. "Unknown" when no source says. */
	value: string;
	/** The vendor's own page (or App Store listing) that states it; '' if unknown. */
	source: string;
	/** ISO date the source was read. */
	checked: string;
}

/** The rows of a comparison table, in order. */
export const FACT_KEYS = [
	'price',
	'freePlan',
	'platforms',
	'appleWatch',
	'watchStandalone',
	'appleHealth',
	'export',
	'account',
	'privacy',
	'ads'
] as const;

export type FactKey = (typeof FACT_KEYS)[number];

export interface App {
	id: string;
	name: string;
	website: string;
	appStoreUrl: string;
	facts: Record<FactKey, Fact>;
	/** What it does that eassy doesn't, or does better. */
	strengths: Fact[];
	/** Why people look for an alternative to it, each grounded in a fact. */
	painPoints: Fact[];
}
