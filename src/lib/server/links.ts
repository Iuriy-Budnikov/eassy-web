import { FEATURES } from '$lib/features';
import type { Lang } from '$lib/i18n';
import { TOOL_PATHS, type ContentLink } from '$lib/links';
import { exerciseName } from '$lib/server/exercises';
import { programTitle } from '$lib/server/programs';

/** A content link token ("tool:rpe") resolved; the build stops on one that points nowhere. */
export function link(token: string, lang: Lang): ContentLink {
	const [kind, key] = token.split(':') as [ContentLink['kind'], string];
	const bad = () => new Error(`Link ${token} points nowhere`);
	if (kind === 'exercise') {
		const name = exerciseName(key, lang);
		if (!name) throw bad();
		return { kind, key, name };
	}
	if (kind === 'program') {
		const name = programTitle(key, lang);
		if (!name) throw bad();
		return { kind, key, name };
	}
	if (kind === 'feature' && !FEATURES.some((f) => f.id === key)) throw bad();
	if (kind === 'tool' && !(key in TOOL_PATHS)) throw bad();
	if (kind === 'page' && !key.startsWith('/')) throw bad();
	return { kind, key } as ContentLink;
}
