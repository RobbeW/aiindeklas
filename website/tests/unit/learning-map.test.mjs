import assert from "node:assert/strict";
import test from "node:test";
import { learningMap, size, stops } from "../../src/data/learning-map.ts";
import { catalogue } from "../../src/data/tracks.ts";

test("the learning map shows every resource of the pathways, once per place", () => {
  for (const lang of ["nl", "en"]) {
    const lines = learningMap(lang);
    const ids = new Set(catalogue(lang).flatMap(track => track.items.map(item => item.id)));
    assert.deepEqual(new Set(Object.keys(stops)), ids, "no stop without a resource, no resource without a stop");
    const shared = lines.flatMap(line => line.stops.filter(stop => stop.also.length).map(stop => stop.id));
    assert.deepEqual(shared, ["slimme_vuilnisbak", "slimme_vuilnisbak"], "one transfer station");
    for (const stop of lines.flatMap(line => line.stops)) {
      assert.ok(stop.at[0] <= size[0] && stop.at[1] <= size[1]);
      if (stop.href) assert.ok(stop.needs && stop.skills, stop.id + " says what you need and what pupils practise");
    }
  }
  assert.equal(new Set(Object.values(stops).map(stop => stop.at.join())).size, Object.keys(stops).length);
});

test("ChatGPT is not part of the pathways", () => {
  for (const lang of ["nl", "en"]) assert.doesNotMatch(JSON.stringify(catalogue(lang)), /chatgpt|generative/i);
});
