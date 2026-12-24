import { readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { catalogue, hubs } from "../website/src/data/tracks.ts";
import { renderTree } from "../zelflerende-games/src/app/family-tree.ts";

// Run after editing tracks.ts. The default checks for drift without writing.
// --write updates the game, --siblings additionally updates adjacent checkouts.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const base = "https://robbew.github.io/aiindeklas";
const urls = href => href.startsWith("/") ? base + href : href;
const languages = ["nl", "en"];
const folders = ["Blockly","jsindeklas","htmlindeklas","delphi","smartplants","robothand","projectwind","slimme_vuilnisbak","projectfijnstof"];
const changes = [];
async function stage(path, transform) {
  const before = await readFile(path, "utf8");
  const after = transform(before).replace(/\r?\n/g, before.includes("\r\n") ? "\r\n" : "\n");
  if (before !== after) changes.push({ path, after });
}
function tree(lang) {
  const en = lang === "en";
  const tracks = catalogue(lang).map(track => {
    const items = track.items.map(item => ({ ...item, href: urls(item.href) }));
    if (track.path === "/ai-literacy" || track.path === "/ai-geletterdheid") {
      const first = items.findIndex(item => item.id === "sentiment");
      items.splice(first, items.length - first, ...["sentiment", "emperors"].map(id => {
        const first = items.find(item => item.id === id);
        const topics = items.filter(item => item.group === first.group);
        return { ...first, title: first.pending ? first.group + " · " + first.detail : first.group, href: urls(track.path) + "#" + id,
          detail: topics.map(item => item.title).join(" · "),
          links: topics.length > 1 ? topics.map(({ title, href }) => ({ title, href })) : [] };
      }));
    }
    return { title: track.title, path: urls(track.path), items };
  });
  return { hub: urls(hubs[lang]), tracks,
    title: en ? "Three learning pathways" : "Drie leerlijnen",
    intro: en ? "Explore computational thinking, build a STEaM project or compare how AI learns from examples and rewards."
      : "Oefen computationeel denken, bouw een STEaM-project of vergelijk hoe AI leert uit voorbeelden en beloningen." };
}
const trees = Object.fromEntries(languages.map(lang => [lang, tree(lang)]));
const json = value => JSON.stringify(value, null, 2) + "\n";
await stage(resolve(root, "zelflerende-games/src/content/curriculum.json"), () => json(trees));

function schema(html, lang, id) {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, start, raw, end) => {
    const graph = JSON.parse(raw);
    const resource = graph["@graph"].find(entry => entry["@type"].includes("LearningResource"));
    const tracks = trees[lang].tracks.filter(track => track.items.some(item => item.id === id));
    if (!resource || !tracks.length) throw Error("Missing resource " + id);
    resource.isPartOf = tracks.map(track => ({ "@type": "CollectionPage", name: track.title, url: track.path }));
    if (id === "games" || id === "slimme_vuilnisbak") {
      resource.teaches = [...new Set([...resource.teaches, id === "games" ? "Reinforcement learning" : "Supervised learning"])];
    }
    return start + JSON.stringify(graph).replaceAll("<", "\\u003c") + end;
  });
}
await stage(resolve(root, "zelflerende-games/src/content/seo.generated.json"), source => {
  const seo = JSON.parse(source);
  for (const lang of languages) {
    const entry = seo.locales[lang];
    entry.headHtml = schema(entry.headHtml, lang, "games");
  }
  return json(seo);
});
const css = await readFile(resolve(root, "zelflerende-games/src/styles/family-tree.css"), "utf8");
function place(html, lang, id) {
  const data = trees[lang];
  if (!html.includes("<!-- generated:tree -->") || !html.includes("<!-- generated:heading -->")) throw Error("Unexpected page " + id);
  return html.replace(/<style id="rw-family">[\s\S]*?<\/style>\s*/, "")
    .replace("</head>", '<style id="rw-family">\n' + css + '</style>\n</head>')
    .replace(/(<!-- generated:heading -->)([\s\S]*?)(<!-- \/generated:heading -->)/, (_, a, heading, b) =>
      a + heading.replace(/(<h2[^>]*>).*?<\/h2>/, '$1' + data.title + '</h2>')
        .replace(/(<p class="section-le(?:ad|de)">).*?<\/p>/, '$1' + data.intro + '</p>') + b)
    .replace(/<!-- generated:tree -->[\s\S]*?<!-- \/generated:tree -->/,
      "<!-- generated:tree -->\n" + renderTree(data, id) + "\n<!-- /generated:tree -->");
}
if (process.argv.includes("--siblings")) {
  for (const id of folders) for (const lang of languages) {
    const dir = id === "smartplants" ? "smartplants/projectsmartplants" : id;
    const file = resolve(root, "..", dir, lang === "en" ? "en.html" : "index.html");
    await stage(file, html => {
      if (!html.includes('type="application/ld+json"')) throw Error("Unexpected page " + file);
      const localized = lang === "en" ? html.replace(
        /(<a\s[^>]*?href="https:\/\/robbew\.github\.io\/(?:delphi|jsindeklas)\/)"/g, '$1en.html"'
      ) : html;
      return place(schema(localized, lang, id), lang, id);
    });
  }
  // The earlier address of Slimme Vuilnisbak still works and shows the same tree.
  await stage(resolve(root, "../slimme_vuilnisbak/4 - HTML-bestanden/index.html"), html => place(html, "nl", "slimme_vuilnisbak"));
}
// The social media site is built from another project: --social=<its landing.html> updates the Dutch tree there.
const social = process.argv.find(arg => arg.startsWith("--social="))?.slice(9);
if (social) await stage(resolve(social), html => {
  if (!html.includes("<!-- generated:tree -->")) throw Error("Unexpected page " + social);
  return html.replace(/<!-- generated:tree -->[\s\S]*?<!-- \/generated:tree -->/,
    () => "<!-- generated:tree -->\n" + renderTree(trees.nl, "projectsocialmedia") + "\n<!-- /generated:tree -->");
});
for (const { path, after } of changes) {
  console.log(path);
  if (process.argv.includes("--write")) await writeFile(path, after);
  else process.exitCode = 1;
}
console.log(changes.length + " changed files");
