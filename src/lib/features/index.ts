import type { ScrollClip } from '$lib/home/ScrollPhone.svelte';

/**
 * The Feature landings for the app's headline features (GLOSSARY.md), each
 * showing the 3D phone and recording from its homepage section. Copy lives
 * under `features.<id>` in the messages; the phone's alt text is the
 * homepage's, from the section it comes from.
 */
export const FEATURES = [
	{ id: 'readiness', path: '/features/training-readiness', clip: 'readiness-info' },
	{ id: 'progression', path: '/features/smart-progression', clip: 'progression-note' },
	{ id: 'balance', path: '/features/training-balance', clip: 'balance-scrub' }
] as const satisfies readonly { id: string; path: string; clip: ScrollClip }[];

export type FeatureId = (typeof FEATURES)[number]['id'];

export const featurePath = (id: FeatureId) => FEATURES.find((f) => f.id === id)!.path;
