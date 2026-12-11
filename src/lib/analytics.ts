// PostHog web analytics for eassy.app.
//
// This site shares PostHog project 560510 with the iOS app rather than using a
// project of its own. That has one consequence worth knowing before changing
// anything here: the app's product-health dashboard and its eleven cohorts are
// built on *person* records and on specific event names. Two settings below
// exist to keep site traffic from disturbing them —
//
//   * `person_profiles: 'identified_only'` — the site never calls `identify`,
//     so anonymous visitors create no person records at all. Without this,
//     every visitor would become a person and the lifecycle cohorts
//     ("0 Workouts", "1 Workout", …) would be counted against a denominator
//     full of people who never installed the app.
//
//   * a `platform: 'web'` super property on every event — the iOS client
//     stamps `platform: 'ios'` (see AnalyticsContext.properties in the app
//     repo), so one filter separates the two surfaces. Keep the key and the
//     value in step with the app if either ever changes.
//
// Google Analytics 4 (property "eassy.app", account "eassy") gets the same
// events, for its funnel explorations and Search Console link. It is loaded
// the same way as PostHog: only once the visitor accepts, with Google's
// advertising signals and ad storage off. Every event carries the page's type
// (`page_type`, see `pageType`) and language, which the funnels are built on.
//
// Consent: nothing is initialised, and no cookie is set, until the visitor
// accepts. See `consent.svelte.ts` for why the choice is stored here rather
// than read back out of PostHog.

import { browser } from '$app/environment';
import { lookup } from '$lib/i18n/pages';

type PostHog = typeof import('posthog-js').default;

/** Project 560510 — a write-only client key, safe to commit (same class of
 *  value as the app's `EASSY_POSTHOG_API_KEY` in Info.plist). */
const PROJECT_TOKEN = 'phc_vMmrdmgJMnFwjLDeFtgsp9zxRfTqoXQMMXbkx7EtBaMn';
const API_HOST = 'https://us.i.posthog.com';

const STORAGE_KEY = 'eassy_analytics_consent';

/** GA4 web stream "eassy.app" (property eassy.app, account eassy). Public, like the PostHog key. */
const GA_ID = 'G-57DB55366Q';

declare global {
	interface Window {
		dataLayer?: unknown[];
		[key: `ga-disable-${string}`]: boolean;
	}
}

/** gtag's queue: calls made before its script has loaded are replayed once it has. */
function gtag(..._args: unknown[]): void {
	// gtag reads the `arguments` object itself, not an array.
	// eslint-disable-next-line prefer-rest-params
	(window.dataLayer ??= []).push(arguments);
}

let gaStarted = false;
let gaLoaded = false;

/** Loads gtag.js for a visitor who has accepted: analytics storage only, nothing for ads. */
function startGa(): void {
	if (gaStarted) return;
	gaStarted = true;
	window[`ga-disable-${GA_ID}`] = false;
	// Accepted again after declining in this tab: gtag is here already.
	if (gaLoaded) {
		gtag('consent', 'update', { analytics_storage: 'granted' });
		return;
	}
	gaLoaded = true;
	gtag('consent', 'default', {
		analytics_storage: 'granted',
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied'
	});
	gtag('js', new Date());
	gtag('config', GA_ID, {
		// Page views are sent by hand, like PostHog's (see capturePageview).
		send_page_view: false,
		allow_google_signals: false,
		allow_ad_personalization_signals: false,
		// Anywhere but the live site (dev server, preview) the events are developer
		// traffic: they show in DebugView, and the property's data filter drops them.
		...(location.hostname === 'eassy.app' ? {} : { debug_mode: true })
	});
	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
	document.head.append(script);
}

/**
 * What kind of page the visitor is on, from its English path: the funnels
 * in GA and PostHog are built on it rather than on URLs, which differ in
 * every language.
 */
export function pageType(key: string): string {
	if (key === '/') return 'home';
	if (key === '/exercises' || key.startsWith('/exercises/page/')) return 'exercise_library';
	if (key.startsWith('/exercises/muscle/') || key.startsWith('/exercises/equipment/')) return 'exercise_hub';
	if (key.endsWith('/alternatives') && key.startsWith('/exercises/')) return 'exercise_swaps';
	if (key.startsWith('/exercises/')) return 'exercise';
	if (key === '/tools') return 'tools_hub';
	if (key.startsWith('/tools/')) return 'tool';
	if (key === '/compare') return 'compare_hub';
	if (key.startsWith('/compare/')) return 'comparison';
	if (key.startsWith('/alternatives/')) return 'alternatives';
	if (key.startsWith('/best/')) return 'roundup';
	if (key === '/programs') return 'programs_hub';
	if (key.startsWith('/programs/')) return 'program';
	if (key === '/guides') return 'guides_hub';
	if (key.startsWith('/guides/')) return 'guide';
	if (key === '/glossary') return 'glossary_hub';
	if (key.startsWith('/glossary/')) return 'term';
	if (key.startsWith('/features/') || key === '/apple-watch' || key === '/free-workout-tracker') return 'feature';
	if (key === '/support') return 'support';
	if (key === '/privacy-policy' || key === '/terms-and-conditions') return 'legal';
	return 'other';
}

/** The page type and language every event carries. */
function context(): { page_type: string; site_language: string } {
	const page = lookup(location.pathname);
	return { page_type: page ? pageType(page.key) : 'other', site_language: page?.lang ?? 'en' };
}

/** One event to both PostHog and GA, with the page's context. */
function track(name: string, properties: Record<string, string> = {}, posthogName = name): void {
	if (getConsent() !== 'accepted') return;
	const props = { ...context(), ...properties };
	client?.capture(posthogName, props);
	if (gaStarted) gtag('event', name, props);
}

export type ConsentChoice = 'accepted' | 'declined';
export type ConsentState = ConsentChoice | 'pending';

/** Resolved once PostHog has actually loaded and initialised. */
let client: PostHog | null = null;
/** In-flight (or settled) boot, so concurrent callers share one import. */
let booting: Promise<void> | null = null;

/**
 * The visitor's stored choice.
 *
 * PostHog's own `has_opted_in_capturing()` / `has_opted_out_capturing()` cannot
 * express "hasn't chosen yet" — both can read false, and with
 * `opt_out_capturing_by_default` the opted-out reading is indistinguishable
 * from a deliberate refusal (PostHog/posthog-js#1547). The banner needs that
 * third state to know whether to appear, so the choice is stored here instead.
 */
export function getConsent(): ConsentState {
	if (!browser) return 'pending';
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw === 'accepted' || raw === 'declined' ? raw : 'pending';
	} catch {
		// Safari in Lockdown/private mode throws on localStorage access rather
		// than returning null. Treat it as undecided and simply never start.
		return 'pending';
	}
}

function storeConsent(choice: ConsentChoice): void {
	try {
		localStorage.setItem(STORAGE_KEY, choice);
	} catch {
		// Non-fatal: the banner reappears next visit, which is the safe failure.
	}
}

/**
 * Boots PostHog, but only for a visitor who has accepted. Idempotent.
 *
 * `posthog-js` is imported dynamically rather than at the top of this module.
 * Statically imported it is ~236 KB of the site's ~386 KB of client JavaScript,
 * and every visitor paid for it — including the ones who decline and everyone
 * who has not chosen yet. This way the vendor bundle is fetched only once
 * consent exists.
 */
export function startAnalytics(): Promise<void> {
	if (!browser) return Promise.resolve();
	if (getConsent() !== 'accepted') return Promise.resolve();
	startGa();

	// Assigned before the first await so two callers in the same tick (the
	// layout's `afterNavigate`, and the click that granted consent) share one
	// import and one `init` rather than racing to initialise twice.
	booting ??= import('posthog-js').then(({ default: posthog }) => {
		posthog.init(PROJECT_TOKEN, {
			api_host: API_HOST,
			person_profiles: 'identified_only',
			// Pageviews are captured by hand from `afterNavigate` instead. Every
			// route here is prerendered and then navigated client-side, so a
			// single deliberate call per navigation is easier to reason about
			// than relying on history-change detection, and it cannot
			// double-count against the capture made when consent is granted.
			capture_pageview: false,
			capture_pageleave: true
		});
		posthog.register({ platform: 'web' });
		client = posthog;
	});

	return booting;
}

export async function capturePageview(): Promise<void> {
	if (getConsent() !== 'accepted') return;
	const ga = startAnalytics();
	// GA's page view goes out at once (gtag queues it), not after PostHog's import.
	gtag('event', 'page_view', { page_location: location.href, page_title: document.title, ...context() });
	await ga;
	client?.capture('$pageview', context());
}

/**
 * The site's only conversion: a click through to the App Store listing.
 *
 * Best-effort by design. This fires on a link that is already navigating away,
 * so it is not awaited — if PostHog has not finished loading yet the click goes
 * unrecorded rather than delaying the navigation.
 */
export function captureAppStoreClick(placement: string): void {
	// `app_store_clicked` in PostHog, as before; GA's snake_case verb form.
	track('app_store_click', { placement }, 'app_store_clicked');
}

/**
 * A pick in the Exercise library's muscle or equipment filter: which filter,
 * and the English path of the hub it leads to.
 */
export function captureFilterUsed(filter: string, hub: string): void {
	track('exercise_filter_used', { filter, hub });
}

/**
 * Records a decision and applies it immediately.
 *
 * Declining after having accepted has to stop capture in the current tab too,
 * not just on the next load — hence the `opt_out_capturing()` call rather than
 * only clearing the stored value.
 */
export async function setConsent(choice: ConsentChoice): Promise<void> {
	storeConsent(choice);

	if (choice === 'accepted') {
		await capturePageview();
		return;
	}

	client?.opt_out_capturing();
	if (gaStarted) {
		gtag('consent', 'update', { analytics_storage: 'denied' });
		window[`ga-disable-${GA_ID}`] = true;
		gaStarted = false;
	}
}

/** Tools already reported in this page view, so a Tool counts once per visit. */
const toolsUsed = new Set<string>();

/**
 * The first calculation a visitor makes with a Tool on this visit. Carries
 * only which Tool it was, and the lift for a Lift variant — never the
 * numbers entered.
 */
export function captureToolUsed(tool: string, lift?: string): void {
	const key = lift ? `${tool}/${lift}` : tool;
	if (toolsUsed.has(key)) return;
	toolsUsed.add(key);
	track('tool_used', lift ? { tool, lift } : { tool });
}
