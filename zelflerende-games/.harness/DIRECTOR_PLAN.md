# Active plan

## LAUNCH — context launch mark

- **Status.** Done (December 2026). The user selected Reward loop, replacing the earlier Bird and bend mark, and approved the follow-up brand and motion fixes.
- **Outcome.** Give Zelflerende games a shared launch animation when learners open the Flappy Bird or Raceauto track, and bring every served page in line with the brand and motion baseline. Use the existing project palette and Dutch loading labels.
- **Scope.** The launch, loading state and reveal, plus the audit fixes, in application-owned files. Follow the timing and accessibility patterns in [brand_motion.md](../brand_motion.md).
- **Previous behavior.** Bird and bend showed on every game entry with a caption, `outline: none` on the panel, and a brief flash of the prerendered landing page on direct game links. The audit also found app routes without a single `<main>` or a skip link, blanket reduced-motion kill switches, palette hex copies, radii above 16 px, a hover lift on a non-interactive card, and an invisible focus ring on the dark purple closing banner.
- **Acceptance.** The mark has three to five shapes from the project's subject, ending with a small accent, and the panel shows the title without a subtitle. Hold the full-screen launch for 1.1–1.4 s, then fade out in 240 ms. A key, pointer press or drop dismisses it immediately without clicking the page underneath. The page is inert during the launch, hidden tabs skip it, it shows once per tab, and reduced motion uses fades on the same schedule. Every page has one `<main>`, a skip link (except the TV kiosk demo), visible focus, no horizontal scroll at 375 px and no console errors.
- **Verification.** Capture screenshots of the mark mid-animation and at rest at 1440 px and 375 px. Check keyboard and pointer skip, Tab focus, reduced motion, horizontal scroll and the console on every route. Run the existing tests and identify pre-existing failures.
- **Evidence.**
  - **Screenshots.** In-app Chrome: [launch screenshots](launch-verification/) at 485 ms and 1100 ms, 1440 px and 375 px.
  - **Launch.** Real key, Tab, Enter and pointer skip; the page is usable immediately and the next click lands. Once per tab confirmed. The hidden-tab path was checked by overriding `document.hidden`.
  - **Route audit.** The production build was checked in same-origin frames at 1440 px and 375 px on 41 routes: each has one `<main>` and one `<h1>`, a skip link (the demo excepted), no horizontal scroll and no console errors.
  - **Focus.** Real-Tab checks: the app skip link, the editor skip link, the teacher cards skip link, and the white ring on the closing banner.
  - **Reduced motion.** It cannot be emulated in the pane, so the built reduced-motion rules were applied unwrapped. The launch shapes and the lesson bird and clouds keep their timing with opacity only; no blanket kill switch remains. The reduced-motion branches in scripts (`matchMedia`) were not exercised.
  - **Tests.** The committed baseline passed 271 with 1 skipped (no `dist/` in that copy), so no failures existed before these changes. After the changes, typecheck and build pass and all 272 tests pass.
  - [Motif rationale, audit outcome and screenshots](PROJECT.md)
