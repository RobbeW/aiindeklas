# Active plan

## LAUNCH — context launch mark

- **Status.** Implemented. The user selected Bird and bend.
- **Outcome.** Give Zelflerende games a shared launch animation when learners open the Flappy Bird or Raceauto track. Use the existing project palette and Dutch loading labels.
- **Scope.** Implement the launch, loading state and reveal in application-owned files. Follow the timing and accessibility patterns in [brand_motion.md](../brand_motion.md).
- **Previous behavior.** Both game URLs used `index.html`. The production build prerendered the landing page for Dutch and English. On a direct game link, `src/main.ts` replaced the landing markup with “De speelvelden laden…” while the router opened the game and read local experiments. Startup cleared the busy state and showed a retry link on failure. The `#loading-splash` cleanup had no matching element, and the game entry had no animated launch, three-dot shimmer loader or timed reveal.
- **Acceptance.** Assemble three to five shapes inspired by the games, ending with a small accent. Hold the full-screen launch for 1.1–1.4 s, then fade out in 240 ms. A key, pointer press or drop dismisses it immediately. The page is inert during the launch, hidden tabs skip it, and reduced motion uses fades on the same schedule. The loader and reveal follow the motion baseline while data loading, saves, focus and input proceed independently.
- **Verification.** Capture screenshots of the built mark mid-animation and at rest at widths of 1440 px and 375 px. Check keyboard and pointer skip, reduced motion and the browser console. Run the existing tests and identify pre-existing failures.
- **Evidence.** Chrome verified both game routes and landing-page links, keyboard and pointer skip, drop skip, a simulated hidden tab, immediate lesson focus, the loader and reveal timings, and fades-only reduced motion at both widths. The browser console had no errors. The initial baseline test failure came from missing Vite. With the pinned dependencies installed, the baseline and implementation suites each passed all 272 tests. [Motif rationale and screenshots](PROJECT.md)
