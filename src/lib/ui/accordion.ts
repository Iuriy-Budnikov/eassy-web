/**
 * Slides the `.faq` rows open and shut. The CSS way, `interpolate-size` on
 * `::details-content`, has no Safari, so on an iPhone the answer jumped in;
 * this animates each `<details>` element's height with the Web Animations
 * API instead. It also keeps one row open at a time: the shared `name` would
 * shut the other row at once, so it comes off while this runs, and the other
 * row slides shut too.
 *
 *   <ul class="faq" use:accordion>…</ul>
 */
export function accordion(node: HTMLElement) {
	const reduce = matchMedia('(prefers-reduced-motion: reduce)');
	// The name moves to a data attribute, which the homepage's groups (each
	// its own list) still share.
	const own = [...node.querySelectorAll('details')];
	for (const d of own) {
		const name = d.getAttribute('name');
		if (name) d.dataset.accordion = name;
		d.removeAttribute('name');
	}

	const running = new WeakMap<HTMLDetailsElement, Animation>();

	function animate(d: HTMLDetailsElement, open: boolean) {
		const summary = d.querySelector('summary')!;
		const from = d.offsetHeight;
		running.get(d)?.cancel();

		d.classList.toggle('closing', !open);
		if (open) d.open = true;
		const to = open ? d.offsetHeight : summary.offsetHeight;
		if (reduce.matches || from === to) return done();

		d.style.overflow = 'clip';
		const anim = d.animate(
			{ height: [`${from}px`, `${to}px`] },
			{ duration: 400, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
		);
		running.set(d, anim);
		anim.onfinish = done;
		anim.oncancel = () => (d.style.overflow = '');

		function done() {
			if (!open) d.open = false;
			d.classList.remove('closing');
			d.style.overflow = '';
			running.delete(d);
		}
	}

	function click(event: MouseEvent) {
		const summary = (event.target as Element).closest('summary');
		const d = summary?.parentElement;
		if (!(d instanceof HTMLDetailsElement) || !node.contains(d)) return;
		event.preventDefault();

		const opening = !d.open || d.classList.contains('closing');
		const name = d.dataset.accordion;
		if (opening && name) {
			for (const other of document.querySelectorAll<HTMLDetailsElement>(
				`details[data-accordion="${CSS.escape(name)}"][open]:not(.closing)`
			)) {
				if (other !== d) animate(other, false);
			}
		}
		animate(d, opening);
	}

	node.addEventListener('click', click);
	return {
		destroy() {
			node.removeEventListener('click', click);
			for (const d of own) {
				if (d.dataset.accordion) d.setAttribute('name', d.dataset.accordion);
			}
		}
	};
}
