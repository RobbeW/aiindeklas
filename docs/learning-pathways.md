# Learning pathways

The Dutch overview lives at `/leerlijn`. The English overview keeps the existing `/projects` address and the original project fragments. The matching pages are:

| Nederlands | English |
| --- | --- |
| /computationeel-denken | /computational-thinking |
| /steam-projecten | /steam-projects |
| /ai-geletterdheid | /ai-literacy |

Edit the bilingual copy, order and links in [tracks.ts](../website/src/data/tracks.ts). The Astro pages, homepage links, education links, sitemap policy and public `/resources.json` catalogue all use this source. Keep a single ID and destination for resources appearing in two tracks. Leave the URL empty for planned resources. They stay visible with a development label and are omitted from the list of available learning resources in JSON-LD.

## Refreshing the landing pages

Run these commands from the aiindeklas repository using Node 24. With Node 22.13, add `--experimental-strip-types` immediately after `node`.

- `node scripts/sync-family.mjs` checks the game metadata and tree data.
- `node scripts/sync-family.mjs --siblings` also checks the Dutch and English landing pages of the nine adjacent repositories. It exits with status 1 when changes are pending.
- Append `--write` to apply the corresponding updates. Inspect the diffs in each checkout. The smartplants pages live in the projectsmartplants subdirectory.
- Run `node --test tests/unit/tracks.test.mjs tests/unit/p27-indexing.test.mjs tests/unit/shell.test.mjs` from website. Build the site and game before assembling the Pages artifact.

The renderer and scoped CSS live in [family-tree.ts](../zelflerende-games/src/app/family-tree.ts) and [family-tree.css](../zelflerende-games/src/styles/family-tree.css). Sibling pages receive static HTML and CSS so they work independently. Keep their generated heading and tree markers intact. Rerun the synchronization after regenerating a sibling landing page with older tooling.

## Publishing and domain changes

Publish the main pages before publishing the links from other repositories. Until the Squarespace cutover the shared tree links point to the GitHub Pages project. At cutover, update the main URL in scripts/sync-family.mjs, the game URL in tracks.ts, game metadata and the assembly validation URLs together. Configure production with the new origin and base, regenerate the trees, check redirects from the prior URLs, and verify canonical URLs, language links and sitemaps against the deployed pages.

## AI literacy landing pages

The five project pairs are rendered by `website/src/pages/[pathway]/[topic].astro`. The URLs are defined in `website/src/data/tracks.ts`. All five topics are awaiting notebook review. Keep the bilingual placeholders out of the sitemap and learning resource metadata until the classroom activities are verified against their respective notebooks. The original blog posts remain available separately.

| Project | Dutch route | English route |
| --- | --- | --- |
| Aeneas | /ai-geletterdheid/aeneas | /ai-literacy/aeneas |
| Tacitus | /ai-geletterdheid/tacitus | /ai-literacy/tacitus |
| Roman emperors | /ai-geletterdheid/romeinse-keizers | /ai-literacy/roman-emperors |
| Sentiment analysis | /ai-geletterdheid/sentimentanalyse | /ai-literacy/sentiment-analysis |
| Voice cloning | /ai-geletterdheid/stemklonen | /ai-literacy/voice-cloning |
