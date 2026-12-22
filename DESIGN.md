# Design: AI in de Klas

How this project applies the shared brand baseline (`brand_motion.md`, a local harness file). This file never redefines the brand palette or starts a second design system. Read it before UI work, and add a rule only after the user agrees.

## Overview

- Audience and devices: teachers looking for lessons, projects and workshops, and pupils who use the games and the KNN page. Layouts work from 320 to 1920 px, with a mouse, a keyboard or touch.
- Interface language: Dutch, with English pages; `lang` is set on each page.

## Tokens in use

All website tokens live in `website/src/styles/tokens.css`; shared motion lives in `website/src/styles/site-motion.css`.

| Project token or class | Maps to | Note |
| --- | --- | --- |
| `--color-brand`, `--color-brand-dark` | `--brand-purple`, `--brand-purple-dark` | |
| `--color-accent` | `--brand-accent` (white) | For dark and purple surfaces |
| `--color-brand-soft` | 7% purple on `--card` | Selected and hovered surfaces |
| `--transition-press` | `--motion-fast` | Hover lift and press |
| `.touch-link` | | A text link with a 44 px target that takes no extra room |

## Deliberate exceptions

| Scope | Exception | Reason | Agreed (date) |
| --- | --- | --- | --- |
| `knn/index.html` and its identical copy `supervised_learning/index.html` | Own `:root` copy of the tokens | Standalone single-file page; change both files together | 2026-12-03 |
| KNN service chips | Colours of TikTok, Spotify, Netflix, YouTube and Amazon | They depict those services in the lesson | 2026-12-03 |
| Word game and Rota | Tile yellow and grey, brown and black stones | They repeat the colours of the games | 2026-12-19 |
| Sentiment game | Mint for positive, pink for negative | They repeat the colours of the notebook | 2026-12-19 |

## Rules learned

| Rule | Why | Source | Date |
| --- | --- | --- | --- |
| The accent is white. Use no aqua or green as an accent. The mint of the sentiment game and the green success status (`--color-success`) are not accents and stay. | One palette: purple, ink and white | User: "Remove aqua" | 2026-12-22 |
| Lines or categories in a map or diagram differ in shape as well as colour, for example a double track. | Purple tints alone are hard to tell apart, above all for colour-blind visitors | Agreed after the UI audit | 2026-12-22 |
| Choosing an option with the keyboard only selects it. Enter or a button continues; a click may continue at once. | Arrow keys pass through every option, so submitting on change makes the others unreachable | Agreed after the UI audit | 2026-12-22 |
| Content that is already on the page appears at once or with a 150 ms fade, without a loader. A loader is only for content that really has to load. | A fake wait slows visitors down and lets a double-click hit the next screen | Agreed after the UI audit | 2026-12-22 |

## Components and states

- **Workshop finder** (`WorkshopExperience.tsx`): used often within one visit, so a change of question only fades. The second click of a double-click is ignored.
- **Learning map** (`LearningMap.astro`): Computationeel denken is purple, STEaM-projecten a light purple double track, AI-geletterdheid white.
- **Dialog and drawer** (`site-motion.css`): open in 260 ms, close in 150 ms, and can be closed halfway without a jump. With reduced motion they open and close at once.
- **Everything pressable** (`global.css`): shrinks slightly while pressed and dims instead with reduced motion. Hover styles apply only to a mouse or another fine pointer.
- **Buttons and links**: plain labels, without arrow signs.
