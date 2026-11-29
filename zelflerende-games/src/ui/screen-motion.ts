import '../styles/screen-motion.css';

export const gameLoadingLabels = {
  flappy: 'Flappy Bird laden…',
  car: 'Het racecircuit laden…',
};

export type ScreenShape = 'reading' | 'playfield' | 'editor' | 'results';

export function revealSection(section: HTMLElement | null) {
  if (!section || section.hidden || document.hidden) return;
  const current = section.getAnimations().find(animation => animation.id === 'section-reveal');
  current?.cancel();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const easing = getComputedStyle(section).getPropertyValue('--ease-out').trim() || 'ease-out';
  const animation = section.animate([
    { opacity: 0, ...(reduced ? {} : { transform: 'translateY(8px)' }) },
    { opacity: 1, ...(reduced ? {} : { transform: 'translateY(0)' }) },
  ], { duration: 260, easing });
  animation.id = 'section-reveal';
  // Clearing a cosmetic effect preserves immediate focus and game input.
  const listeners = new AbortController();
  for (const type of ['pointerdown', 'keydown']) {
    section.addEventListener(type, () => animation.cancel(), { capture: true, signal: listeners.signal });
  }
  void animation.finished.then(() => listeners.abort(), () => listeners.abort());
}

export function latestNavigation() {
  let running: Promise<void> | undefined;
  let pending: (() => Promise<void> | void) | undefined;
  const next = () => {
    running = undefined;
    const action = pending;
    pending = undefined;
    if (action) run(action);
  };
  const run = (action: () => Promise<void> | void) => {
    if (running) { pending = action; return; }
    running = Promise.resolve(action());
    void running.then(next, error => { next(); console.error(error); });
  };
  return { run, clear() { pending = undefined; } };
}

export function beginScreenLoad(region: HTMLElement, content: HTMLElement, label: string, shape: ScreenShape = 'reading') {
  if (document.hidden) return { ready() {}, cancel() {}, finished: Promise.resolve() };

  let finish!: () => void;
  const finished = new Promise<void>(resolve => { finish = resolve; });

  const loader = document.createElement('div');
  loader.className = 'screen-loader';
  loader.dataset.shape = shape;
  loader.innerHTML = `
    <p class="screen-loader__status" role="status">
      <span class="screen-loader__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span></span>
    </p>
    <div class="screen-loader__skeletons" aria-hidden="true">
      <div class="screen-loader__skeleton"></div>
      <div class="screen-loader__skeleton"></div>
      <div class="screen-loader__skeleton"></div>
    </div>`;
  const statusText = loader.querySelector('.screen-loader__status > :last-child')!;
  content.setAttribute('aria-busy', 'true');
  region.classList.add('has-screen-loader');
  region.append(loader);

  // Let the empty live region render before announcing the status change.
  let announcement = requestAnimationFrame(() => {
    announcement = requestAnimationFrame(() => { statusText.textContent = label; });
  });

  const shownAt = performance.now();
  const listeners = new AbortController();
  const capture = { capture: true, signal: listeners.signal };
  let loaded = false;
  let interacted = false;
  let timer: ReturnType<typeof setTimeout>;

  const clearLoader = () => {
    cancelAnimationFrame(announcement);
    loader.remove();
    region.classList.remove('has-screen-loader');
    content.removeAttribute('aria-busy');
  };
  const cancel = () => {
    if (listeners.signal.aborted) return;
    listeners.abort();
    clearTimeout(timer);
    clearLoader();
    content.classList.remove('screen-reveal');
    finish();
  };
  const onInput = () => {
    interacted = true;
    if (loaded) cancel();
  };

  content.addEventListener('keydown', onInput, capture);
  content.addEventListener('pointerdown', onInput, capture);
  content.addEventListener('focusin', event => {
    if (event.target instanceof HTMLElement && event.target.tabIndex >= 0) onInput();
  }, capture);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancel();
  }, capture);

  return {
    ready(afterLaunch?: Promise<void>) {
      if (loaded || listeners.signal.aborted) return;
      loaded = true;
      if (interacted) {
        cancel();
        return;
      }
      const reveal = () => {
        if (listeners.signal.aborted) return;
        clearLoader();
        content.classList.add('screen-reveal');
        timer = setTimeout(cancel, 260);
      };
      if (afterLaunch) void afterLaunch.then(reveal);
      else timer = setTimeout(reveal, Math.max(0, 450 - (performance.now() - shownAt)));
    },
    cancel,
    finished,
  };
}
