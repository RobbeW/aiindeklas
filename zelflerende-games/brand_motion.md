# Brand and motion

Use the existing tokens in [`src/styles/tokens.css`](src/styles/tokens.css). The project uses purple (`#5200ff`), dark purple (`#3700b3`), aqua (`#3dffd0`), warm off-white (`#f8f7f3`) and dark ink (`#160033`). Its existing easing and 150 ms, 260 ms and 520 ms duration tokens apply here. Stylesheets refer to these colours through the variables (semi-transparent tints use `color-mix(in srgb, var(--token) N%, transparent)`), never through copied hex values. The motion patterns below govern the launch, loader and reveal.

## Motion patterns

- **Launch.** On the first game entry in a browser tab, show a full-screen brand panel with the animated mark and the title “Zelflerende games”, without a subtitle. The title fades in and rises 8 px. Hold the panel for 1.2 s, then fade it out in 240 ms. Any key, pointer press or drop dismisses it immediately; the pointer press does not also click the page underneath. Keep the page behind the panel inert while it shows and skip it in a hidden tab. A session flag (`zelflerende-games:launch-seen` in sessionStorage, read in try/catch) limits it to once per tab. A boot snippet in `index.html` hides the prerendered landing on app routes and paints the launch background until the app mounts, so there is no flash of the landing page.
- **Launch mark from the project's context.** The Reward loop mark: a circuit loop grows in, the race car slides onto its lower edge, the bird pops onto its upper edge, a direction arrow slides in, and an aqua “+1” reward pops last. Each shape takes 400 ms, with starts 130 ms apart. The shared `.aik-launch__rw` mark is a fallback for projects without a clear motif.
- **Loading state.** When a screen, section or question changes, use a loader for about 450 ms. Include a Dutch status line that describes the screen being opened (“Flappy Bird laden…”, “Het racecircuit laden…”, “De spellen laden…”, “Je experimenten laden…”, “De circuitbouwer laden…”, “De demonstratie laden…”), three 7 px pulsing dots with a 900 ms cycle and 120 ms staggering, and a title bar plus one or two placeholder blocks with a 1200 ms shimmer. Announce the status line to screen readers and set `aria-busy` on the loading region.
- **Reveal.** When the loader clears, fade the new content in and raise it 8 px over 260 ms using `--ease-out`. A larger page may rise 12 px over 520 ms. Opened details fade in over 150 ms without changing height as part of the animation.
- **Sliding indicator.** Slide an active tab or navigation marker to its new position over 260 ms. Re-measure it on resize without animation.
- **Latest wins.** Finish the current transition, then display the latest pending view. Discard intermediate views.
- **Reduced motion.** Preserve the timing and order using opacity alone. Entry animations switch to `screen-fade`; decorative loops (bobbing birds, wing flaps, drifting clouds, the garage car, evolution cars, the demo progress stripes) switch to the `screen-pulse` opacity pulse with their own duration. Hover lifts stop. There is no blanket kill switch. Every shape and content region ends in its normal state.
- **Scope.** Animate only transform and opacity. Load and render data independently of the visuals. Keep saving, focus and input responsive and restore focus after a transition.

## Structure

Each page has one `<main>`: the router's page host (`main#app-main.app-page`) on app routes, `#landing-main` on the landing, the show floor on `?demo=1`, and the circuit builder on `?view=editor`. Views render their content box as `.view-main`. App routes and the teacher cards have a “Spring naar de inhoud” skip link.

## Deliberate exceptions

- **Canvas and SVG game art** (track renderer, Flappy Bird renderer, vehicle art, training charts, landing preview drawings) uses literal colours. Canvas drawing cannot read CSS variables without a style lookup per frame, and sky, pipe and racer colours are game art rather than UI.
- **Illustration palettes.** The lesson schematics use a warm paper and sepia ink palette (`--sb-*`, `--el-*`, `--se-*`, `--li-*`, `#f2eee4`/`#25221d`), and the arena and race use player identity colours (`--arena-*`, `--racer-colour`). They are scoped to illustrations and player markers, not UI components.
- **Small chips and badges** (`.badge`, `.mode-badge`, schematic chips, select options) use an 8 px radius; the 10–16 px rule applies to components. The demo progress track keeps a pill radius.
- **Colour transitions** on hover (`background`, `background-color`, `border-color`, `color`) stay, as in the shared `.aik-action` button. Box-shadow is never transitioned.
- **Skinner box state changes** under reduced motion: the bird and lever take their new position at once instead of fading, because a position change cannot be expressed as a fade of one element; the explainer is stepped manually under reduced motion.
- **Launch scope.** The launch shows on game entry only, never over the landing page, which is the indexed SEO document.
- **TV demo (`?demo=1`)** has no skip link: it is a kiosk presentation operated from its own Bediening panel, with a single `<main>`.
- **Teacher cards (`leskaarten.html`)** are a standalone printable static file, so they carry an inline copy of the token names and values instead of importing `tokens.css`.
- **Boot snippet** in `index.html` holds one fallback colour (`#3700b3`) because the token stylesheet is not yet loaded at first paint in development.
- **Exercises are Dutch only.** The landing is bilingual (`index.html`, `en.html`), but the loader appears only on the Dutch exercise routes, so its labels have no English translation; the launch title is the product name.
