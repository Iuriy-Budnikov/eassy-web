/**
 * The Exercise library (docs/seo-sitemap.md, Phase 2): what pages and
 * components share. The data itself is read on the server only, in
 * $lib/server/exercises.ts.
 */

/** One exercise as a page shows it, in one language. */
export interface Exercise {
	/** The English slug: the page's key in src/lib/i18n/pages.ts. */
	slug: string;
	name: string;
	/** The English name, for the image's file and alt text fallback. */
	english: string;
	aliases: string[];
	description: string;
	difficulty: string | null;
	equipment: string[];
	muscles: { name: string; activation: number }[];
	reps: { min: number; max: number } | null;
	rest: { min: number; max: number } | null;
	steps: string[];
	cues: string[];
	mistakes: string[];
	breathing: string;
	safety: string[];
	popularity: number;
	/** popularityScore ≥ 7: in every language and in sitemap.xml; else English only and noindex. */
	indexed: boolean;
}

/** The app's difficulty levels, in its order. */
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const;

/** An exercise image's path at a width: the app's image, re-encoded. */
export const image = (slug: string, width: 480 | 960) => `/media/exercises/${slug}-${width}.webp`;
