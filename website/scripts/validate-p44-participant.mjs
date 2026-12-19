// Checks the source of every participant page and, given an output folder, the built result.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import YAML from "yaml";
import { load } from "cheerio";

const root = resolve(import.meta.dirname, "..");
const dir = join(root, "src/content/participant-pages");
const packages = join(root, "src/participant-packages");
const files = (await readdir(dir)).filter(name => name.endsWith(".md"));
const pages = [], findings = [], warnings = [];
const seen = new Map();
const unique = (value, file) => {
  if (seen.has(value)) findings.push(`${file} and ${seen.get(value)} share ${value}`);
  seen.set(value, file);
};
// Everything a sealed page may say in public. The real title and contents live in the package.
const publicText = {
  "nl-BE": ["Materiaal voor deelnemers", "Vul de toegangscode in die je tijdens de sessie kreeg."],
  en: ["Session materials", "Enter the code you received during the session."]
};

for (const file of files) {
  const source = (await readFile(join(dir, file), "utf8")).replaceAll("\r\n", "\n");
  const match = source.match(/^---\n([\s\S]*?)\n---([\s\S]*)$/);
  assert(match, `${file}: missing frontmatter`);
  const data = YAML.parse(match[1]);
  assert.match(data.slug ?? "", /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${file}: invalid slug`);
  const route = String(data.route_path ?? "").replace(/\/+$/, "").toLowerCase() || "/";
  unique("slug " + data.slug, file);
  unique("route " + route, file);
  pages.push({ slug: data.slug, route, sealed: data.sealed === true });

  if (data.sealed === true) {
    const extra = Object.keys(data).filter(key => !["id", "slug", "route_path", "title", "intro", "locale", "sealed"].includes(key));
    if (extra.length || match[2].trim()) findings.push(`${file}: a sealed page must not contain readable material (${extra.join(", ") || "body text"})`);
    const [title, intro] = publicText[data.locale] ?? [];
    if (data.title !== title || data.intro !== intro) findings.push(`${file}: a sealed page shows the neutral title and intro only`);
    const bytes = await readFile(join(packages, data.slug + ".bin")).catch(() => null);
    if (!bytes) findings.push(`${file}: missing encrypted package`);
    else if (bytes.length < 49 || bytes.subarray(0, 4).toString() !== "AIP1") findings.push(`${file}: invalid encrypted package`);
    if (existsSync(join(root, "src/assets/participant-pages", data.slug))) warnings.push(`${data.slug}: unencrypted images remain in src/assets/participant-pages/${data.slug}`);
    continue;
  }
  if (!data.blocks?.length) findings.push(`${file}: an open page needs blocks`);
  for (const block of data.blocks ?? []) {
    if (block.type === "image") {
      if (typeof block.image?.alt !== "string") findings.push(`${file}: missing alt decision`);
      if (!block.image?.src || !existsSync(resolve(dir, block.image.src))) findings.push(`${file}: missing asset ${block.image?.src}`);
    }
    if (block.type === "actions") for (const action of block.items ?? [])
      if (!/^(?:https:\/\/|\/(?!\/))/.test(action.href ?? "")) findings.push(`${file}: use a site path or HTTPS for "${action.label}"`);
  }
}
for (const name of existsSync(packages) ? await readdir(packages) : [])
  if (!pages.some(page => page.sealed && page.slug + ".bin" === name)) findings.push(`${name}: encrypted package without a page`);
assert.equal(findings.length, 0, findings.join("\n"));

if (process.argv[2]) {
  const output = resolve(process.argv[2]);
  const exposes = (href, route) => {
    const path = new URL(href, "https://example.invalid").pathname.replace(/\/+$/, "").toLowerCase();
    return path === route || path.endsWith(route);
  };
  for (const { slug, route, sealed } of pages) {
    const $ = load(await readFile(join(output, route.slice(1) + ".html"), "utf8"));
    assert.equal($("meta[name=robots]").attr("content"), "noindex, nofollow", `${route}: must not be indexed`);
    if (sealed) {
      assert.equal($("[data-participant-content]").html()?.trim(), "", `${route}: readable material in the page`);
      const url = $("[data-session-gate]").attr("data-url") ?? "";
      const built = await readFile(join(output, url.slice(url.indexOf("_astro/"))));
      assert.ok(built.equals(await readFile(join(packages, slug + ".bin"))), `${route}: built package differs`);
    }
    const home = load(await readFile(join(output, "index.html"), "utf8"));
    assert.ok(!home("a[href]").toArray().some(a => exposes(home(a).attr("href"), route)), `index.html exposes ${route}`);
    for (const name of ["sitemap.xml", "onderwijs/rss.xml", "education/rss.xml"]) {
      const feed = load(await readFile(join(output, name), "utf8"), { xmlMode: true });
      assert.ok(!feed("loc, link").toArray().map(node => feed(node).text().trim()).filter(Boolean).some(url => exposes(url, route)), `${name} exposes ${route}`);
    }
  }
  assert.ok(!(await readFile(join(output, "admin/content.json"), "utf8")).includes('"collection":"participantPages"'), "admin/content.json exposes the participant collection");
}
console.log(JSON.stringify({ pages, warnings, built: Boolean(process.argv[2]), status: "passed" }, null, 2));
