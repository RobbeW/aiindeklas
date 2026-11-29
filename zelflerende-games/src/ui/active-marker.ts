export function mountActiveMarker(nav: HTMLElement) {
  const marker = document.createElement('span');
  marker.className = 'active-marker';
  marker.setAttribute('aria-hidden', 'true');
  nav.classList.add('has-active-marker');
  nav.append(marker);
  let previous: { x: number; y: number; width: number } | undefined;
  let motion: Animation | undefined;

  const refresh = (animate: boolean) => {
    const item = nav.querySelector<HTMLElement>('[aria-current]:not([hidden])');
    if (!item?.getClientRects().length) {
      if (!marker.hidden) marker.hidden = true;
      previous = undefined;
      return;
    }
    const bounds = item.getBoundingClientRect();
    const parent = nav.getBoundingClientRect();
    const next = { x: bounds.left - parent.left + 12, y: bounds.bottom - parent.top - 5, width: Math.max(8, bounds.width - 24) };
    if (previous && next.x === previous.x && next.y === previous.y && next.width === previous.width) return;
    const from = previous;
    previous = next;
    motion?.cancel();
    marker.hidden = false;
    Object.assign(marker.style, { left: `${next.x}px`, top: `${next.y}px`, width: `${next.width}px` });
    if (!animate || !from) return;
    motion = marker.animate(matchMedia('(prefers-reduced-motion: reduce)').matches
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ transform: `translate(${from.x - next.x}px, ${from.y - next.y}px) scaleX(${from.width / next.width})` }, { transform: 'none' }],
    { duration: 260, easing: 'cubic-bezier(.2,0,0,1)' });
  };

  const changes = new MutationObserver(records => {
    if (records.some(record => record.target !== marker)) refresh(true);
  });
  changes.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
  const resize = new ResizeObserver(() => refresh(false));
  resize.observe(nav);
  refresh(false);
  return { refresh() { refresh(false); }, dispose() { changes.disconnect(); resize.disconnect(); motion?.cancel(); marker.remove(); } };
}
