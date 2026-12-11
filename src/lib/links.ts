import { featurePath, type FeatureId } from '$lib/features';
import { href, m } from '$lib/i18n';

/**
 * A link from written content (a Term page, a Guide) to another page: a tool
 * (by its key in `m().tools`), a Feature landing, an Exercise page (named on
 * the server) or another page, by English path. Content writes them as
 * tokens ("tool:rpe"); $lib/server/links.ts checks and resolves them.
 */
export type ContentLink =
	| { kind: 'tool'; key: string }
	| { kind: 'feature'; key: string }
	| { kind: 'exercise'; key: string; name: string }
	| { kind: 'program'; key: string; name: string }
	| { kind: 'page'; key: string };

/** The tools content can link to, by their key in `m().tools`. */
export const TOOL_PATHS: Record<string, string> = {
	oneRepMax: '/tools/one-rep-max-calculator',
	plates: '/tools/plate-calculator',
	warmUp: '/tools/warm-up-calculator',
	rpe: '/tools/rpe-chart',
	wilks: '/tools/wilks-calculator',
	dots: '/tools/dots-calculator',
	ipfGl: '/tools/ipf-gl-calculator'
};

/** A link's path and name in the current language; call it inside a component. */
export function resolveLink(l: ContentLink): { path: string; name: string } {
	if (l.kind === 'tool') {
		const tools = m().tools as unknown as Record<string, { name: string }>;
		return { path: href(TOOL_PATHS[l.key]), name: tools[l.key].name };
	}
	if (l.kind === 'feature') {
		return { path: href(featurePath(l.key as FeatureId)), name: m().features[l.key as FeatureId].name };
	}
	if (l.kind === 'exercise') return { path: href(`/exercises/${l.key}`), name: l.name };
	if (l.kind === 'program') return { path: href(`/programs/${l.key}`), name: l.name };
	return { path: href(l.key), name: m().exercises.hub.crumb };
}
