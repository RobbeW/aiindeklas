# Zelflerende games

## Launch mark

**Reward loop** is the launch mark for the Flappy Bird and Raceauto tracks. It replaces the earlier Bird and bend mark (December 2026 launch and motion audit). The user chose it from three motifs: keep Bird and bend, Reward loop, or Pipe gap reward.

Why Reward loop: it shows both games on one circuit (the car on the lower edge, the bird on the upper edge) and the core idea of reinforcement learning that the app teaches — try a lap, receive a reward, go round again. The aqua “+1” is the final accent and matches the reward the learners see in exercise 3. Bird and bend showed the two games but not the learning; Pipe gap reward covered Flappy Bird only.

The loop grows in first, followed by the car (slides in), the bird (pops), the direction arrow (slides down) and the +1 reward (pops). Each shape animates for 400 ms, with starts 130 ms apart; the last lands at 920 ms. The panel shows the title “Zelflerende games” without a subtitle, holds for 1.2 s and fades out over 240 ms. It uses the project's purple, dark purple, aqua and warm off-white tokens.

The launch opens once per browser tab, on a direct game link or when a learner chooses a game on the landing page or in the game chooser. Lesson navigation uses the loader and reveal. [Motion patterns](../brand_motion.md)

Screenshots: 485 ms is mid-animation (loop, car and bird in, arrow arriving, reward not yet); 1100 ms is at rest. They were taken in the in-app Chrome pane with the hold timer stopped.

| Viewport | Mid-animation | At rest |
| --- | --- | --- |
| 1440 px | [Flappy Bird](launch-verification/1440-mid-animation.jpg) | [Flappy Bird](launch-verification/1440-at-rest.jpg) |
| 375 px | [Raceauto](launch-verification/375-mid-animation.jpg) | [Raceauto](launch-verification/375-at-rest.jpg) |

## Brand and motion audit (December 2026)

All served pages were checked in code and live at 1440 px and 375 px: the landing in Dutch and English, the teacher cards (`leskaarten.html`) and every app route (`?view=games`, `data`, `editor`, all Flappy Bird and Raceauto steps with their before, experiment and after pages, the arena and `?demo=1`).

Fixed:

- One `<main>` per page and a skip link on every app route and on the teacher cards; the standalone circuit builder has an `<h1>`.
- The blanket reduced-motion kill switches are gone. Entry animations fade, decorative loops pulse in opacity, and hover lifts stop.
- Palette hex copies in the stylesheets now use the token variables, including semi-transparent tints via `color-mix`.
- Component radii are 16 px or less, and the landing tree cards lift 1 px. Non-interactive model-match cards no longer lift, and box-shadow is no longer transitioned.
- Visible focus: a light ring on the dark purple closing banner and on the checked custom-select option.
- The demo progress stripes move with transform instead of `background-position`.
- The teacher cards page uses the project token names, the Inter stack and no reduced-motion kill switch.
- The launch no longer has a subtitle or `outline: none`. It is limited to once per tab, avoids a flash of the landing page, and a pointer press that skips it no longer clicks the page underneath.

Deliberate exceptions and their reasons are listed in [brand_motion.md](../brand_motion.md#deliberate-exceptions).

## Brand exceptions summary

Game and canvas art colours; scoped illustration and player palettes; 8 px chips and badges; hover colour transitions; Skinner box state changes under reduced motion; launch on game entry only; no skip link on the TV kiosk demo; inline tokens in the standalone teacher cards; one fallback colour in the boot snippet; Dutch-only loader labels.
