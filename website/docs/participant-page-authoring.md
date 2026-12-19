# Workshop pages

A workshop page such as `/geschenk` shows only a neutral title and a code field. The real title, text, links and images are encrypted in `src/participant-packages/<slug>.bin` and open in the participant's browser with the access code. Pages are never indexed and are left out of navigation, listings, RSS, the sitemap and the admin content.

## Publish or update a page

1. Write the handout as Markdown with one `# Title`. Put images next to it and give each one alt text. HTML works too: use `<details><summary>…</summary>…</details>` for a foldout and `<a class="action" href="…">` for a button.
2. Run `pnpm participant publish <slug> <path to handout>` in `website/` and type the access code. Add `en` at the end for an English page.
3. Run `pnpm participant:validate`, build, and open the page with the code.

Keep the handout itself **outside the repository**, or in `website/participant-drafts/`, which Git ignores.

To edit an existing page without its original handout, run `pnpm participant unpack <slug>`. This writes a readable copy to `website/participant-drafts/`. Edit it and publish it again.

## Change the code

Run `pnpm participant recode <slug>`. Type the current code, then the new one. The old code stops working once the site is deployed.

## What the code protects

- The encrypted file is public, so anyone can try codes on their own computer for as long as they like. New codes need at least 12 characters. Three unrelated words work well in a classroom.
- Everyone who has the code can share it. Do not publish personal data, pupil work or confidential documents this way.
- Encryption does not reach back into Git history. Anything committed in readable form earlier stays readable there.
- A page stays open in the same browser tab until the participant locks it or closes the tab.

The code is never stored in the repository. The tool reads it from the terminal without showing it. For automation you can set `PARTICIPANT_CODE` (and `PARTICIPANT_NEW_CODE` for `recode`) for that process only.

## Open pages

A page without a code uses `docs/templates/participant-page.template.md`, with its blocks in the frontmatter and images in `src/assets/participant-pages/<slug>/`. All of it is readable by anyone with the link.

## Before release

`pnpm participant:validate dist` checks the built pages: not indexed, no readable material, the right encrypted file, and no links from the homepage, feeds, sitemap or admin content.
