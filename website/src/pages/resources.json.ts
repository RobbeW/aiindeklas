import type { APIRoute } from "astro";
import { catalogue, hubs } from "../data/tracks";
import { withBase } from "../lib/routing";

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(withBase(path), site).href;
  const locales = (["nl", "en"] as const).map(lang => ({
    lang, url: absolute(hubs[lang]),
    tracks: catalogue(lang).map(({ path, title, intro, items }) => ({
      url: absolute(path), title, intro,
      resources: items.map(({ href, pending, ...item }) => ({
        ...item, url: href ? absolute(href) : null, status: pending ? "coming-soon" : href ? "available" : "in-development"
      }))
    }))
  }));
  return Response.json({ author: "Robbe Wulgaert", locales });
};
