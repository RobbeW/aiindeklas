# Learning pathways

The Dutch overview lives at `/leerlijn`. The English overview keeps the existing `/projects` address and the original project fragments. The matching pages are:

| Nederlands | English |
| --- | --- |
| /computationeel-denken | /computational-thinking |
| /steam-projecten | /steam-projects |
| /ai-geletterdheid | /ai-literacy |

Edit the bilingual copy, order and links in [tracks.ts](../website/src/data/tracks.ts). The Astro pages, homepage links, education links, sitemap policy and public `/resources.json` catalogue all use this source. Keep a single ID and destination for resources appearing in two tracks. Leave the URL empty for planned resources. They stay visible with a development label and are omitted from the list of available learning resources in JSON-LD.

## The map

The overview and the three pathway pages show the pathways as a transit map (`website/src/components/LearningMap.astro`). [learning-map.ts](../website/src/data/learning-map.ts) adds the position of each stop, the materials a class needs and the skills pupils practise. A resource in two tracks becomes a transfer station. When you add a resource to `tracks.ts`, also give it a stop there; the build and `learning-map.test.mjs` fail otherwise. Take materials and skills from the project's own page. Without JavaScript the map is a plain list with all details and links.

## Refreshing the landing pages

Run these commands from the aiindeklas repository using Node 24. With Node 22.13, add `--experimental-strip-types` immediately after `node`.

- `node scripts/sync-family.mjs` checks the game metadata and tree data.
- `node scripts/sync-family.mjs --siblings` also checks the Dutch and English landing pages of the nine adjacent repositories. It exits with status 1 when changes are pending.
- Add `--social=<path to landing.html>` to update the tree of the Sociale media site. Its pages are built in the separate Project Social Media folder; rebuild its upload folder afterwards. The site is in Dutch only.
- Append `--write` to apply the corresponding updates. Inspect the diffs in each checkout. The smartplants pages live in the projectsmartplants subdirectory.
- Run `node --test tests/unit/tracks.test.mjs tests/unit/p27-indexing.test.mjs tests/unit/shell.test.mjs` from website. Build the site and game before assembling the Pages artifact.

The renderer and scoped CSS live in [family-tree.ts](../zelflerende-games/src/app/family-tree.ts) and [family-tree.css](../zelflerende-games/src/styles/family-tree.css). Sibling pages receive static HTML and CSS so they work independently. Keep their generated heading and tree markers intact. Rerun the synchronization after regenerating a sibling landing page with older tooling.

## Publishing and domain changes

Publish the main pages before publishing the links from other repositories. Until the Squarespace cutover the shared tree links point to the GitHub Pages project. At cutover, update the main URL in scripts/sync-family.mjs, the game URL in tracks.ts, game metadata and the assembly validation URLs together. Configure production with the new origin and base, regenerate the trees, check redirects from the prior URLs, and verify canonical URLs, language links and sitemaps against the deployed pages.

## AI literacy landing pages

The five project pairs are rendered by `website/src/pages/[pathway]/[topic].astro`. The URLs are defined in `website/src/data/tracks.ts`. The five bilingual pages use `website/src/data/lessons.ts`. Check [the notebook references](ai-notebook-review.md) before changing any activities. The original blog posts remain available separately.

| Project | Dutch route | English route |
| --- | --- | --- |
| Aeneas | /ai-geletterdheid/aeneas | /ai-literacy/aeneas |
| Tacitus | /ai-geletterdheid/tacitus | /ai-literacy/tacitus |
| Roman emperors | /ai-geletterdheid/romeinse-keizers | /ai-literacy/roman-emperors |
| Sentiment analysis | /ai-geletterdheid/sentimentanalyse | /ai-literacy/sentiment-analysis |
| Voice cloning | /ai-geletterdheid/stemklonen | /ai-literacy/voice-cloning |

## Games en klassieke talen

The games are linked from the three classics lessons and from each other, not from the pathway overviews. They are separate from AI lessons in `resources.json`. The two English word-game pages explain the Dutch controls. The boards in `website/src/assets/classic-games` are screenshots of sample rounds played in a temporary browser. Keep the example text and alt text in sync with those positions.

| Game | Source of launch motion and rules | Play |
| --- | --- | --- |
| Rota | [RobbeW/rota](https://github.com/RobbeW/rota/blob/main/index.html) | [GitHub Pages](https://robbew.github.io/rota/) |
| Latijnse VVordle | [RobbeW/latijn_wordle](https://github.com/RobbeW/latijn_wordle/tree/main/src) | [Netlify](https://latijnwordle.netlify.app/) |
| Griekse Wordle | [RobbeW/grieks_wordle](https://github.com/RobbeW/grieks_wordle/tree/main/src) | [Netlify](https://griekswordle.netlify.app/) |

The [Dutch classroom article](https://www.robbewulgaert.be/onderwijs/latijnse-wordle) describes shared puzzles and looking up the answer in Perseus. The splash marks follow each game’s original timing. Rota omits its motto on the site to keep the launch title-only.
