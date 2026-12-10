// The Worker SvelteKit's Cloudflare adapter builds; it exists only after `npm run build`.
declare module '../.svelte-kit/cloudflare/_worker.js' {
	const worker: {
		fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response>;
	};
	export default worker;
}
