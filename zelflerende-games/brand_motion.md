# Brand and motion

Use the existing tokens in [`src/styles/tokens.css`](src/styles/tokens.css). The project uses purple (`#5200ff`), dark purple (`#3700b3`), aqua (`#3dffd0`), warm off-white (`#f8f7f3`) and dark ink (`#160033`). Its existing easing and 150 ms, 260 ms and 520 ms duration tokens apply here. The motion patterns below govern the launch, loader and reveal. The reduced-motion rules for the interactive lessons and demo remain scoped to those views.

## Motion patterns

- **Launch.** On entry to a game track, show a full-screen brand panel with an animated mark, “Zelflerende games” and a short caption. The title and caption fade in and rise 8 px. Hold the panel for about 1.1–1.4 s, then fade it out in 240 ms. Any key, pointer press or drop dismisses it immediately. Keep the page behind the panel inert while it shows and skip it in a hidden tab.
- **Launch mark from the project's context.** Use three to five original shapes from the games or the way they learn. Grow, slide or pop in each shape over 360–420 ms, with starts about 130 ms apart. Finish with a small accent. The shared `.aik-launch__rw` mark is a fallback for projects without a clear motif.
- **Loading state.** When a screen, section or question changes, use a loader for about 450 ms. Include a Dutch status line that describes the screen being opened, three 7 px pulsing dots with a 900 ms cycle and 120 ms staggering, and a title bar plus one or two placeholder blocks with a 1200 ms shimmer. Announce the status line to screen readers and set `aria-busy` on the loading region.
- **Reveal.** When the loader clears, fade the new content in and raise it 8 px over 260 ms using `--ease-out`. A larger page may rise 12 px over 520 ms. Opened details fade in over 150 ms without changing height as part of the animation.
- **Sliding indicator.** Slide an active tab or navigation marker to its new position over 260 ms. Re-measure it on resize without animation.
- **Latest wins.** Finish the current transition, then display the latest pending view. Discard intermediate views.
- **Reduced motion.** Preserve the timing and order using opacity alone. Use opacity pulses for the dots and shimmer. Every shape and content region ends in its normal state.
- **Scope.** Animate only transform and opacity. Load and render data independently of the visuals. Keep saving, focus and input responsive and restore focus after a transition.
