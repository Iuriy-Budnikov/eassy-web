import type { Lang } from '$lib/i18n/languages';
import type { Messages } from '$lib/i18n/messages';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** The page's Site language and its copy, from the [[lang]] layout. */
			lang: Lang;
			m: Messages;
		}
		// interface PageState {}
		interface Platform {
			env: Env;
			cf: CfProperties;
			ctx: ExecutionContext;
		}
	}
}

export {};
