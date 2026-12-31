import { ogImageUrl } from "../../../constants";
import { entryPath } from "../../../i18n/content";
import { getDictionary } from "../../../i18n/dictionaries";
import { feedUrl, localizedUrl } from "../../../i18n/languages";
import { pageMetadata } from "../../../i18n/metadata";

import { getEntry } from "./lib/getEntry";

import type { Lang } from "../../../i18n/dictionaries";
import type { Metadata } from "next";

export const entryMetadata = (lang: Lang, slug: string): Metadata => {
  const post = getEntry(slug, lang);
  const path = entryPath(slug);
  const title = `${post.title} - ${getDictionary(lang).site.title}`;
  // frontmatter で description を指定していればそれを使い、未設定時はタイトルからフォールバック生成する。
  const description =
    typeof post.description === "string" && post.description.length > 0
      ? post.description
      : `${post.title} - 鹿野壮のポートフォリオ`;
  // 記事のサムネ（メインビジュアル）を OG 画像にする。未設定時はサイト既定にフォールバック。
  const ogImage = post.thumbnail.length > 0 ? post.thumbnail : ogImageUrl;
  const base = pageMetadata(lang, path, { description, title });

  return {
    ...base,
    // 片方の言語にしかない記事では hreflang を出さない（存在しない URL を指してしまうため）
    alternates: post.hasTranslation
      ? base.alternates
      : {
        canonical: localizedUrl(lang, path),
        types: { "application/rss+xml": feedUrl(lang) },
      },
    openGraph: {
      ...base.openGraph,
      authors: ["https://x.com/tonkotsuboy_com"],
      images: [{ alt: post.title, height: 630, url: ogImage, width: 1200 }],
      publishedTime: post.date,
      type: "article",
    },
    twitter: { ...base.twitter, images: [ogImage] },
  };
};
