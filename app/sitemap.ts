import { Temporal } from "temporal-polyfill-lite";

import { entryPath } from "./i18n/content";
import { findEnglishEntry } from "./i18n/entries";
import { alternateUrls, langs, localizedUrl } from "./i18n/languages";

import type { PagePath } from "./i18n/languages";
import type { MetadataRoute } from "next";

import { posts } from "@/.velite";

const staticPages = [
  { changeFrequency: "weekly", path: "/", priority: 1 },
  { changeFrequency: "monthly", path: "/about", priority: 0.8 },
  { changeFrequency: "monthly", path: "/contact", priority: 0.5 },
] as const satisfies readonly {
  changeFrequency: "monthly" | "weekly";
  path: PagePath;
  priority: number;
}[];

export default function sitemap(): MetadataRoute.Sitemap {
  const nowIso = Temporal.Now.instant().toString();

  // 言語ごとに同じページを並べ、各 URL に hreflang の代替を添える
  const localizedPages: MetadataRoute.Sitemap = staticPages.flatMap(
    ({ changeFrequency, path, priority }) =>
      langs.map((lang) => ({
        alternates: { languages: alternateUrls(path) },
        changeFrequency,
        lastModified: nowIso,
        priority,
        url: localizedUrl(lang, path),
      })),
  );

  // 記事の詳細は、英語版があるものだけ両方の言語で並べる
  const articlePages: MetadataRoute.Sitemap = posts
    .filter((post) => post.published && post.hasDetail)
    .flatMap((post) => {
      const path = entryPath(post.slug);
      const hasTranslation = findEnglishEntry(post.slug) !== undefined;
      return (hasTranslation ? langs : (["ja"] as const)).map((lang) => ({
        ...(hasTranslation && { alternates: { languages: alternateUrls(path) } }),
        changeFrequency: "monthly" as const,
        lastModified: Temporal.Instant.from(post.date).toString(),
        priority: 0.7,
        url: localizedUrl(lang, path),
      }));
    });

  return [...localizedPages, ...articlePages];
}
