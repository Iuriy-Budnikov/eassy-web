/**
 * The "See more" bubble (`.see-more` in app.css): a round label that follows
 * the pointer over a large linked card, in place of the cursor. Only with a
 * mouse; the cards are plain links without it.
 *
 *   <ul use:seeMore={{ items: 'a', label: m().common.open }}>…</ul>
 */
export function seeMore(node: HTMLElement, options: { items: string; label: string }) {
	if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

	let { items } = options;
	const bubble = document.createElement('div');
	bubble.className = 'see-more';
	bubble.setAttribute('aria-hidden', 'true');
	bubble.textContent = options.label;
	document.body.append(bubble);

	let card: HTMLElement | null = null;

	function hide() {
		bubble.classList.remove('on');
		if (card) card.style.cursor = '';
		card = null;
	}

	function move(event: PointerEvent) {
		const target = (event.target as Element).closest<HTMLElement>(items);
		if (!target || !node.contains(target)) return hide();
		if (target !== card) {
			if (card) card.style.cursor = '';
			card = target;
			card.style.cursor = 'none';
		}
		// No slide in from the corner on the first move.
		if (!bubble.classList.contains('on')) bubble.style.transition = 'none';
		bubble.style.translate = `${event.clientX}px ${event.clientY}px`;
		if (!bubble.classList.contains('on')) {
			void bubble.offsetWidth;
			bubble.style.transition = '';
			bubble.classList.add('on');
		}
	}

	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', hide);
	addEventListener('scroll', hide, { passive: true });

	return {
		update(next: { items: string; label: string }) {
			items = next.items;
			bubble.textContent = next.label;
		},
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', hide);
			removeEventListener('scroll', hide);
			bubble.remove();
		}
	};
}
