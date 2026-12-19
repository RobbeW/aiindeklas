import { classicGames, gamePath } from "../data/classic-games";
import type { APIRoute } from "astro";
import { catalogue, hubs } from "../data/tracks";
import { withBase } from "../lib/routing";

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(withBase(path), site).href;
  const locales = (["nl", "en"] as const).map(lang => ({
    lang, url: absolute(hubs[lang]),
    classicGames: classicGames(lang).map(({ id, title, intro, play }) => ({ id, title, description: intro, url: absolute(gamePath(lang, id)), play })),
    tracks: catalogue(lang).map(({ path, title, intro, items }) => ({
      url: absolute(path), title, intro,
      resources: items.map(({ href, pending, ...item }) => ({
        ...item, url: href ? absolute(href) : null, status: pending ? "coming-soon" : href ? "available" : "in-development"
      }))
    }))
  }));
  return Response.json({ author: "Robbe Wulgaert", locales });
};
