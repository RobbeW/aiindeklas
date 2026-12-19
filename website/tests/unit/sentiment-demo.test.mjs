import test from "node:test";
import assert from "node:assert/strict";
import { review, signed, total, verdict, words } from "../../src/data/sentiment-demo.ts";

test("the TropicalTwist demo keeps the notebook's text and adds up like the notebook", () => {
  assert.equal(review.map(part => typeof part === "string" ? part : part.text).join(""),
    "TropicalTwist heeft mij verrast met hun scala aan exotische drankjes. Ik waande me even in het Caribisch gebied met elke slok. Maar, een klein minpuntje, ze moeten echt overwegen om ook niet-alcoholische versies van hun specialiteiten aan te bieden. Zo kan iedereen, inclusief de chauffeur van de avond, genieten van hun unieke smaken.");
  const scores = words.map(word => word.score);
  assert.equal(total(scores), -0.13);
  assert.equal(verdict(total(scores)), "negative");
  // Correcting the one misread word turns the verdict around.
  assert.equal(verdict(total(scores.map((score, i) => words[i].lemma === "wanen" ? 1 : score))), "positive");
  assert.equal(signed(-0.13, "nl", 2), "−0,13");
  assert.equal(signed(1.2, "en"), "+1.2");
});
