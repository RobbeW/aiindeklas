import assert from "node:assert/strict";
import test from "node:test";
import { aiTopics, topicPath, catalogue, hubs } from "../../src/data/tracks.ts";
import { productionSitemapPaths } from "../../src/lib/route-policy.ts";
import { localeForPath } from "../../src/lib/routing.ts";

for (const lang of ["nl", "en"]) {
  const tracks = catalogue(lang);
  const [coding, steam, ai] = tracks;
  const ids = track => track.items.map(item => item.id);
  test(lang + " pathways preserve sequence and distinguish the two learning paradigms", () => {
    assert.equal(tracks.length, 3);
    assert.deepEqual(ids(coding), ["Blockly", "arduino", "jsindeklas", "htmlindeklas", "gamesindeklas", "delphi", "dodona"]);
    assert.equal(coding.items[1].href, "");
    assert.equal(coding.items[4].href, "");
    assert.deepEqual(ids(steam), ["smartplants", "robothand", "projectwind", "slimme_vuilnisbak", "projectfijnstof"]);
    assert.deepEqual(ids(ai), ["projectsocialmedia", "games", "slimme_vuilnisbak", "sentiment", "voice", "emperors", "tacitus", "aeneas"]);
    assert.match(ai.items[1].detail, /reinforcement learning/i);
    assert.match(ai.items[2].detail, /supervised learning/i);
    assert.equal(ai.items[2].href, steam.items[3].href);
  });
  test(lang + " pathways expose localized routes and indexable articles", () => {
    const paths = new Set(productionSitemapPaths());
    for (const route of [hubs[lang], ...tracks.map(track => track.path)]) {
      assert.ok(paths.has(route), route);
      assert.equal(localeForPath(route), lang === "en" ? "en" : "nl-BE");
    }
    for (const { href, title, pending } of tracks.flatMap(track => track.items)) {
      if (href.startsWith("/")) assert.equal(paths.has(href), !pending, href);
      if (lang === "en" && href.startsWith("https://robbew.github.io/") && !title.endsWith("(NL)")) assert.ok(href.endsWith("/en.html"), href);
      if (lang === "en" && (href.startsWith("/onderwijs/") || href.includes("dodona.be/nl/"))) assert.match(title, /\(NL\)/);
    }
  });
}

test("verified AI lessons have descriptions and indexable bilingual routes", () => {
  const paths = new Set(productionSitemapPaths());
  for (const id of aiTopics) for (const lang of ["nl", "en"]) {
    const path = topicPath(lang, id);
    const resource = catalogue(lang)[2].items.find(item => item.id === id);
    assert.equal(resource.href, path);
    assert.ok(!resource.pending);
    assert.ok(resource.detail.length > 50);
    assert.equal(paths.has(path), true);
    assert.equal(localeForPath(path), lang === "en" ? "en" : "nl-BE");
  }
});
