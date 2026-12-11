/**
 * The sliding highlight (`.hl` in app.css): one plate behind a list that
 * glides to whichever item is under the pointer, taking its size and corners,
 * and fades out when the pointer leaves the list. Only with a mouse; on touch
 * the items keep their own pressed state.
 *
 *   <ul use:highlight={'a'}>…</ul>
 *
 * The argument is a selector for the items, matched inside the list.
 */
export function highlight(node: HTMLElement, items: string) {
	if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

	const plate = document.createElement('div');
	plate.className = 'hl';
	plate.setAttribute('aria-hidden', 'true');
	if (getComputedStyle(node).position === 'static') node.style.position = 'relative';
	node.classList.add('has-hl');
	node.prepend(plate);

	let shown = false;

	function move(item: HTMLElement) {
		const box = node.getBoundingClientRect();
		const r = item.getBoundingClientRect();
		const x = r.left - box.left - node.clientLeft + node.scrollLeft;
		const y = r.top - box.top - node.clientTop + node.scrollTop;
		if (!shown) plate.style.transition = 'opacity 0.3s';
		plate.style.width = `${r.width}px`;
		plate.style.height = `${r.height}px`;
		plate.style.transform = `translate(${x}px, ${y}px)`;
		plate.style.borderRadius = getComputedStyle(item).borderRadius;
		if (!shown) {
			// Jump into place on the first item, then slide from there.
			void plate.offsetWidth;
			plate.style.transition = '';
			shown = true;
		}
		plate.classList.add('on');
	}

	function over(event: PointerEvent) {
		const item = (event.target as Element).closest<HTMLElement>(items);
		if (item && node.contains(item)) move(item);
		else if (event.target !== node) leave();
	}

	function leave() {
		shown = false;
		plate.classList.remove('on');
	}

	node.addEventListener('pointerover', over);
	node.addEventListener('pointerleave', leave);
	// An item that opens or closes (a FAQ answer) changes size: let it go.
	node.addEventListener('toggle', leave, true);

	return {
		destroy() {
			node.removeEventListener('pointerover', over);
			node.removeEventListener('pointerleave', leave);
			node.removeEventListener('toggle', leave, true);
			plate.remove();
			node.classList.remove('has-hl');
		}
	};
}
