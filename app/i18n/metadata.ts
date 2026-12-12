import { ogImageUrl, TwitterId } from "../constants";

import { getDictionary } from "./dictionaries";
import { alternateUrls, feedUrl, localizedUrl, ogLocale } from "./languages";

import type { Lang } from "./dictionaries";
import type { PagePath } from "./languages";
import type { Metadata } from "next";

type PageMetadataInput = {
  description: string;
  /** そのまま <title> に入る完成形のタイトル。layout の title.template は通さない */
  title: string;
};

/**
 * 各言語のページが共通で持つ metadata。canonical、hreflang、OGP、Twitter カードを言語に合わせて組む。
 * page の openGraph / twitter は layout のものを丸ごと置き換えるので、ここで全項目を書く。
 */
export const pageMetadata = (
  lang: Lang,
  path: PagePath,
  { description, title }: PageMetadataInput,
): Metadata => {
  const { site } = getDictionary(lang);
  const url = localizedUrl(lang, path);
  const images = [
    { alt: site.title, height: 630, url: ogImageUrl, width: 1200 },
  ];

  return {
    alternates: {
      canonical: url,
      languages: alternateUrls(path),
      // page の alternates は layout のものを置き換えるので、RSS の自動検出もここで出す
      types: { "application/rss+xml": feedUrl(lang) },
    },
    description,
    openGraph: {
      description,
      images,
      locale: ogLocale(lang),
      siteName: site.title,
      title,
      type: "website",
      url,
    },
    title: { absolute: title },
    twitter: {
      card: "summary_large_image",
      creator: `@${TwitterId}`,
      description,
      images: [ogImageUrl],
      site: `@${TwitterId}`,
      title,
    },
  };
};
