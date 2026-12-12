import { building } from '$app/environment';

/**
 * When a page's content was first committed and last changed, from the git
 * history of the files it's built from, for `datePublished` / `dateModified`
 * in its JSON-LD. Only while prerendering: the Worker has no git, and a page
 * without history gets no dates rather than made-up ones.
 */
export type PageDates = { datePublished?: string; dateModified?: string };

type Git = (args: string[]) => string;

let git: Git | null | undefined;
const cache = new Map<string, { added: string; changed: string } | null>();

async function history(): Promise<Git | null> {
	if (git !== undefined) return git;
	git = null;
	if (!building) return git;
	try {
		const { execFileSync } = await import('node:child_process');
		const run: Git = (args) =>
			execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
		// A shallow clone (as a CI build may make) knows only its last commit,
		// which would date every page to the deploy.
		if (run(['rev-parse', '--is-shallow-repository']) === 'true') {
			run(['fetch', '--unshallow', '--quiet']);
		}
		if (run(['rev-parse', '--is-shallow-repository']) === 'false') git = run;
	} catch {
		git = null;
	}
	return git;
}

function fileDates(run: Git, file: string) {
	if (!cache.has(file)) {
		const changed = run(['log', '-1', '--format=%cs', '--', file]);
		const added = run(['log', '--diff-filter=A', '--follow', '--format=%cs', '--', file])
			.split('\n')
			.at(-1);
		cache.set(file, changed && added ? { added, changed } : null);
	}
	return cache.get(file);
}

/** The dates of content built from `files` (paths from the repo root). */
export async function pageDates(...files: string[]): Promise<PageDates> {
	const run = await history();
	if (!run) return {};
	const known = files.map((f) => fileDates(run, f)).filter((d) => d != null);
	if (!known.length) return {};
	return {
		datePublished: known.map((d) => d.added).sort()[0],
		dateModified: known.map((d) => d.changed).sort().at(-1)
	};
}
