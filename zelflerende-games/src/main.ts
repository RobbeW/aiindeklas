import './styles/base.css';
import './styles/landing.css';
import { showGameLaunch } from './ui/launch.ts';
import { beginScreenLoad, gameLoadingLabels } from './ui/screen-motion.ts';

const root = document.querySelector<HTMLElement>('#app');
if (root) void start(root);

async function start(root: HTMLElement) {
  const params = new URLSearchParams(location.search);
  const view = params.get('view');
  const demo = params.get('demo') === '1';
  const game = !demo && (view === 'flappy' || view === 'car') ? view : undefined;
  let closeLaunch: (() => void) | undefined;
  const afterLaunch = game ? new Promise<void>(resolve => { closeLaunch = showGameLaunch(root, resolve); }) : undefined;
  const label = game ? gameLoadingLabels[game] : demo ? 'De demonstratie laden…' : view === 'editor' ? 'De circuitbouwer laden…' : 'De speelvelden laden…';
  let content = root;
  let loader: ReturnType<typeof beginScreenLoad> | undefined;

  if (params.has('view') || demo) {
    document.documentElement.lang = 'nl-BE';
    root.classList.add('boot-screen');
    content = document.createElement('div');
    root.replaceChildren(content);
    const step = params.get('step');
    const lesson = params.get('lesson');
    const shape = lesson === 'after' ? 'results' : step === 'edit' && lesson === 'experiment' || view === 'editor' ? 'editor' : lesson === 'experiment' || step === 'arena' ? 'playfield' : 'reading';
    loader = beginScreenLoad(root, content, label, shape);
  }

  try {
    if (demo) {
      const { mountShowFloor } = await import('./demo/view.ts');
      await mountShowFloor(content);
    } else if (view === 'editor') {
      const { mountCircuitWorkshop } = await import('./tracks/workshop-view.ts');
      const workshop = mountCircuitWorkshop(content);
      const fixture = params.get('fixture');
      if (fixture && ['teaching-loop', 'long-loop', 'unseen-bends'].includes(fixture)) {
        const response = await fetch(`${import.meta.env.BASE_URL}tracks/${fixture}.json`);
        if (!response.ok) throw new Error('Circuitvoorbeeld ontbreekt');
        workshop.loadDocument(await response.json());
      }
    } else {
      const { mountAppRouter } = await import('./app/router.ts');
      await mountAppRouter(content);
    }
    loader?.ready(afterLaunch);
  } catch (error) {
    loader?.cancel();
    closeLaunch?.();
    const section = document.createElement('section');
    section.className = 'card boot-error';
    const heading = document.createElement('h1');
    heading.textContent = 'Laden lukt niet';
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    message.textContent = `${String(error)}. Controleer je verbinding en probeer opnieuw.`;
    const retry = document.createElement('a');
    retry.href = location.href;
    retry.textContent = 'Opnieuw laden';
    section.append(heading, message, retry);
    content.replaceChildren(section);
  }
}
