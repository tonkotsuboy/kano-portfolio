import { Temporal } from "temporal-polyfill-lite";

import { SiteUrl } from "../../constants";
import { entryHref } from "../../i18n/content";
import { getDictionary } from "../../i18n/dictionaries";
import { localizePost } from "../../i18n/entries";
import { feedUrl, localizedUrl } from "../../i18n/languages";
import { compareByDateDesc } from "../../lib/dateCompare";

import { toRfc2822 } from "./toRfc2822";

import type { LocalizedPost } from "../../i18n/content";
import type { Lang } from "../../i18n/dictionaries";

import { posts } from "@/.velite";

function resolveLink(post: LocalizedPost): string {
  if (post.hasDetail) {
    return `${SiteUrl}${entryHref(post)}`;
  }
  if (post.linkUrl) {
    return post.linkUrl;
  }
  if (post.targetUrl) {
    return post.targetUrl.startsWith("/")
      ? `${SiteUrl}${post.targetUrl}`
      : post.targetUrl;
  }
  return `${SiteUrl}/entry/${post.slug}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** 言語ごとの RSS。項目は同じ記事で、タイトルとチャンネルの情報だけ言語に合わせる（英語版がない記事のリンク先は日本語のまま） */
export function feedResponse(lang: Lang): Response {
  const { site } = getDictionary(lang);
  const publishedPosts = posts
    .filter((post) => post.published)
    .sort(compareByDateDesc)
    .slice(0, 50)
    .map((post) => localizePost(post, lang));

  const items = publishedPosts
    .map((post) => {
      const link = resolveLink(post);
      const pubDate = toRfc2822(Temporal.Instant.from(post.date));
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${localizedUrl(lang, "/")}</link>
    <description>${escapeXml(site.description)}</description>
    <language>${lang}</language>
    <atom:link href="${feedUrl(lang)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
