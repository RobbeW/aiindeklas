import '../styles/launch.css';

// Same key as the boot snippet in index.html, which hides the page until the launch mounts.
const SEEN_KEY = 'zelflerende-games:launch-seen';

function launchSeen() {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
}

function markLaunchSeen() {
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* Private mode or blocked storage: show it again next time. */ }
}

/** Clears the pre-mount brand background that index.html sets on direct game links. */
export function clearLaunchPending() {
  document.documentElement.classList.remove('launch-pending');
}

/** True when the launch would show: once per tab session, never in a hidden tab. */
export function launchAvailable() {
  return !document.hidden && !launchSeen();
}

export function showGameLaunch(background: HTMLElement, onDismiss?: () => void): () => void {
  if (!launchAvailable()) { clearLaunchPending(); onDismiss?.(); return () => {}; }
  markLaunchSeen();

  const priorFocus = document.activeElement;
  const focusWasInApp = priorFocus instanceof HTMLElement && background.contains(priorFocus);
  const wasInert = background.inert;
  const panel = document.createElement('div');
  panel.className = 'game-launch';
  panel.tabIndex = -1;
  panel.lang = 'nl-BE';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'game-launch-title');
  panel.setAttribute('aria-describedby', 'game-launch-skip');
  panel.innerHTML = `
    <div class="game-launch__content">
      <div class="game-launch__mark" aria-hidden="true">
        <span class="game-launch__loop"></span>
        <span class="game-launch__car"></span>
        <span class="game-launch__bird"></span>
        <span class="game-launch__arrow"></span>
        <span class="game-launch__reward">+1</span>
      </div>
      <h1 id="game-launch-title">Zelflerende games</h1>
      <p id="game-launch-skip" class="game-launch__skip">Druk op een toets of tik om verder te gaan.</p>
    </div>`;

  const listeners = new AbortController();
  const capture = { capture: true, signal: listeners.signal };
  let fadeTimer: ReturnType<typeof setTimeout>;
  let holdTimer: ReturnType<typeof setTimeout>;

  const dismiss = () => {
    if (listeners.signal.aborted) return;
    listeners.abort();
    clearTimeout(holdTimer);
    clearTimeout(fadeTimer);
    const restoreFocus = document.activeElement === panel && focusWasInApp;
    panel.remove();
    clearLaunchPending();
    background.inert = wasInert;
    onDismiss?.();
    if (restoreFocus) {
      const target = background.contains(priorFocus) ? priorFocus : background.querySelector<HTMLElement>('.lesson-page-content h1');
      if (target && target.tabIndex < 0) target.tabIndex = -1;
      target?.focus({ preventScroll: true });
    }
  };

  document.addEventListener('keydown', event => {
    // Tab moves focus into the page as soon as the panel is dismissed.
    if (event.key !== 'Tab') event.stopImmediatePropagation();
    dismiss();
  }, capture);
  document.addEventListener('pointerdown', () => {
    dismiss();
    // The press only skips the launch. Some browsers still turn it into a click on whatever lay under the
    // panel; swallow only that click, which follows this press's pointerup within the same task.
    const swallow = (event: Event) => { event.preventDefault(); event.stopImmediatePropagation(); };
    document.addEventListener('pointerup', () => {
      document.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => document.removeEventListener('click', swallow, { capture: true }), 0);
    }, { capture: true, once: true });
  }, capture);
  document.addEventListener('dragover', event => event.preventDefault(), capture);
  document.addEventListener('drop', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    dismiss();
  }, capture);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) dismiss();
  }, capture);
  window.addEventListener('pagehide', dismiss, capture);

  background.inert = true;
  document.body.append(panel);
  panel.focus({ preventScroll: true });
  // The last shape (the +1 reward) lands at 920 ms; hold until 1.2 s, then fade out in 240 ms.
  holdTimer = setTimeout(() => {
    panel.classList.add('is-leaving');
    fadeTimer = setTimeout(dismiss, 240);
  }, 1200);
  return dismiss;
}
