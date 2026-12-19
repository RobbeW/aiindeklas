// The TropicalTwist review from notebook 1, scored with the notebook's own rule: look up each word's lemma and
// word type in sentimentsanalyse/new_lexicondict.pickle and add up the polarities. spaCy cannot run in the browser,
// so lemmas and word types were annotated by hand. The total can therefore differ slightly from the notebook.
import type { Language } from "./tracks.ts";

export type Word = {
  text: string; lemma: string; gloss: string;
  /** Lexicon polarity; null when the word does not count. */
  score: number | null;
  /** Why a word does not count: unknown to the lexicon, or listed under another word type only. */
  why?: "unknown" | "type";
};
const w = (text: string, lemma: string, score: number | null, gloss: string, why?: Word["why"]): Word =>
  ({ text, lemma, score, gloss, ...(score === null && { why: why ?? "unknown" }) });

export const review: ReadonlyArray<string | Word> = [
  "TropicalTwist heeft mij ", w("verrast", "verrassen", null, "surprised", "type"), " met hun ", w("scala", "scala", null, "range"), " aan ",
  w("exotische", "exotisch", 1.2, "exotic"), " ", w("drankjes", "drankje", null, "drinks"), ". Ik ", w("waande", "wanen", -2, "imagined"), " me even in het ",
  w("Caribisch", "caribisch", null, "Caribbean"), " ", w("gebied", "gebied", null, "region"), " met elke ", w("slok", "slok", null, "sip"), ". Maar, een ",
  w("klein", "klein", -0.7333, "small"), " ", w("minpuntje", "minpuntje", -1, "downside"), ", ze ", w("moeten", "moeten", null, "should", "type"), " ",
  w("echt", "echt", 0.2, "really"), " ", w("overwegen", "overwegen", 0, "consider"), " om ook ", w("niet-alcoholische", "niet-alcoholisch", null, "non-alcoholic"), " ",
  w("versies", "versie", null, "versions"), " van hun ", w("specialiteiten", "specialiteit", null, "specialities"), " aan te ", w("bieden", "bieden", 0, "offer"),
  ". Zo ", w("kan", "kunnen", null, "can", "type"), " iedereen, inclusief de ", w("chauffeur", "chauffeur", null, "driver"), " van de ", w("avond", "avond", 0, "evening"), ", ",
  w("genieten", "genieten", 1, "enjoy"), " van hun ", w("unieke", "uniek", 1.2, "unique"), " ", w("smaken", "smaak", 0, "flavours"), "."
];
export const words = review.filter((part): part is Word => typeof part !== "string");

export const total = (scores: ReadonlyArray<number | null>) =>
  Math.round(scores.reduce<number>((sum, score) => sum + (score ?? 0), 0) * 100) / 100;
export const verdict = (sum: number) => sum > 0 ? "positive" : sum < 0 ? "negative" : "neutral";
export const signed = (value: number, lang: Language, digits = 1) =>
  (value > 0 ? "+" : value < 0 ? "−" : "") + Math.abs(value).toFixed(digits).replace(".", lang === "en" ? "." : ",");
