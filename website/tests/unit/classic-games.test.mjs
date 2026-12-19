import test from "node:test";
import assert from "node:assert/strict";
import { gameIds, gamePath, classicGames } from "../../src/data/classic-games.ts";
import { localeForPath } from "../../src/lib/routing.ts";
import { productionSitemapPaths } from "../../src/lib/route-policy.ts";

test("each classics game has two discoverable pages for the same playable game", () => {
  const paths = new Set(productionSitemapPaths());
  const seen = new Set();
  for (const lang of ["nl", "en"]) {
    const games = classicGames(lang);
    assert.deepEqual(games.map(game => game.id), gameIds);
    for (const game of games) {
      const path = gamePath(lang, game.id);
      assert.ok(paths.has(path), path);
      assert.equal(localeForPath(path), lang === "en" ? "en" : "nl-BE");
      assert.equal(game.play, classicGames("nl").find(g => g.id === game.id).play);
      assert.equal(new URL(game.play).protocol, "https:");
      assert.equal(game.steps.length, 3);
      seen.add(path);
    }
  }
  assert.equal(seen.size, 6);
});
