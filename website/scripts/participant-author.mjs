import { load } from "cheerio";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import sharp from "sharp";
import { seal, openPackage } from "./participant-package.mjs";

const root = resolve(import.meta.dirname, "..");
export const packagePath = slug => resolve(root, "src/participant-packages", slug + ".bin");
export const pagePath = slug => resolve(root, "src/content/participant-pages", slug + ".md");
export function checkSlug(slug) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? "") || ["admin","404"].includes(slug)) throw Error("Invalid session slug.");
}
export async function publish(slug, source, code, base, locale = "nl-BE") {
  checkSlug(slug);
  if (!["nl-BE","en"].includes(locale)) throw Error("Invalid locale");
  const processor = await createMarkdownProcessor();
  const $ = load(source.trimStart().startsWith("<") ? source : (await processor.render(source)).code, {}, false);
  if ($("h1").length !== 1 || !$("h1").text().trim()) throw Error("Provide one session title (# Title).");
  const title = $("h1").text().trim();
  $("h1").remove();
  $("script,style,iframe,object,embed,form").remove();
  for (const img of $("img").toArray()) {
    const src = $(img).attr("src");
    if (!src || $(img).attr("alt") == null) throw Error("Images require a path and alt text.");
    if (!src.startsWith("data:image/webp;base64,")) {
      if (/^(?:[a-z]+:|[/\\])/i.test(src)) throw Error("Use relative local image paths.");
      const bytes = await sharp(resolve(base,decodeURIComponent(src))).rotate().resize({width:1400,withoutEnlargement:true}).webp().toBuffer();
      $(img).attr("src","data:image/webp;base64,"+bytes.toString("base64"));
    }
  }
  for (const link of $("a").toArray()) {
    const href = $(link).attr("href") || "";
    if (!/^(?:https:\/\/|\/(?![/\\])|mailto:|#.)/i.test(href)) throw Error("Use a site path, HTTPS, email or fragment link.");
  }
  const doc = { title, html: $.html() };
  const bytes = await seal(slug,doc,code);
  const check = await openPackage(slug,bytes,code);
  if (check.html !== doc.html) throw Error("Session verification failed.");
  const text = locale === "en" ? ["Session materials","Enter the code you received during the session."] :
    ["Materiaal voor deelnemers","Vul de toegangscode in die je tijdens de sessie kreeg."];
  await mkdir(dirname(packagePath(slug)), {recursive:true});
  await writeFile(packagePath(slug),bytes);
  await writeFile(pagePath(slug),["---","id: "+slug,"slug: "+slug,"route_path: /"+slug,"title: "+text[0],
    "intro: "+text[1],"locale: "+locale,"sealed: true","---",""].join("\n"));
  return {slug,images:$("img").length,links:$("a").length,details:$("details").length};
}
export async function unpack(slug,code) {
  checkSlug(slug);
  const doc = await openPackage(slug,await readFile(packagePath(slug)),code);
  const $ = load(doc.html,{},false);
  $.root().prepend($("<h1>").text(doc.title));
  return $.html();
}
