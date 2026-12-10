import type { Lang } from '../languages';
import type { Messages } from './en';

export type { Messages };

// One chunk per language, so a page only downloads its own copy.
const modules = import.meta.glob<{ default: Messages }>(['./*.ts', '!./index.ts']);

/** The copy for one Site language. */
export async function loadMessages(lang: Lang): Promise<Messages> {
	const load = modules[`./${lang}.ts`];
	if (!load) throw new Error(`No messages for ${lang}`);
	return (await load()).default;
}
