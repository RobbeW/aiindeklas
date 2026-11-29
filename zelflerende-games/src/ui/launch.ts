import '../styles/launch.css';

export function showGameLaunch(background: HTMLElement, onDismiss?: () => void): () => void {
  if (document.hidden) { onDismiss?.(); return () => {}; }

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
  panel.setAttribute('aria-describedby', 'game-launch-caption game-launch-skip');
  panel.innerHTML = `
    <div class="game-launch__content">
      <div class="game-launch__mark" aria-hidden="true">
        <span class="game-launch__road"></span>
        <span class="game-launch__dash"></span>
        <span class="game-launch__bird"></span>
        <span class="game-launch__wing"></span>
        <span class="game-launch__checkpoint"></span>
      </div>
      <h1 id="game-launch-title">Zelflerende games</h1>
      <p id="game-launch-caption">Leer een vogel vliegen en een raceauto sturen.</p>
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
  document.addEventListener('pointerdown', dismiss, capture);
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
  holdTimer = setTimeout(() => {
    panel.classList.add('is-leaving');
    fadeTimer = setTimeout(dismiss, 240);
  }, 1200);
  return dismiss;
}
