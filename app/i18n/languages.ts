import { SiteUrl } from "../constants";

import type { Lang } from "./dictionaries";

/** 言語の接頭辞を付けないページのパス。記事の詳細（/entry/*）は英語版があるとは限らない */
export type PagePath = "/" | "/about" | "/contact" | `/entry/${string}`;

/** 言語ごとに Intl へ渡すロケールと、ページを置く URL の接頭辞（日本語はルート直下） */
const languages = {
  en: { intlLocale: "en-US", ogLocale: "en_US", pathPrefix: "/en" },
  ja: { intlLocale: "ja-JP", ogLocale: "ja_JP", pathPrefix: "" },
} satisfies Record<
  Lang,
  { intlLocale: string; ogLocale: string; pathPrefix: string }
>;

/** 全言語。日本語を先に並べる（hreflang や sitemap の出力順） */
export const langs = ["ja", "en"] as const satisfies readonly Lang[];

/** Open Graph の og:locale に渡す値（例: "ja_JP"） */
export const ogLocale = (lang: Lang): string => languages[lang].ogLocale;

/** 日付や複数形の整形で Intl に渡すロケール */
export const intlLocale = (lang: Lang): string => languages[lang].intlLocale;

/** ページのパスに言語の接頭辞を付ける（例: ("en", "/about") → "/en/about"、("en", "/") → "/en"） */
export const localizedPath = (lang: Lang, path: PagePath): string => {
  const { pathPrefix } = languages[lang];
  return path === "/" && pathPrefix !== ""
    ? pathPrefix
    : `${pathPrefix}${path}`;
};

/** ページの絶対 URL。日本語のトップは末尾の "/" を付けない（これまでの canonical と揃える） */
export const localizedUrl = (lang: Lang, path: PagePath): string => {
  const localized = localizedPath(lang, path);
  return localized === "/" ? SiteUrl : `${SiteUrl}${localized}`;
};

/** 言語ごとの RSS フィードのパス（例: "/en/feed.xml"） */
export const feedPath = (lang: Lang): string => `${languages[lang].pathPrefix}/feed.xml`;

/** 言語ごとの RSS フィードの絶対 URL */
export const feedUrl = (lang: Lang): string => `${SiteUrl}${feedPath(lang)}`;

/** 言語ごとの同じページの絶対 URL。hreflang の x-default は日本語に向ける */
export const alternateUrls = (
  path: PagePath,
): Record<"x-default" | Lang, string> => ({
  ...(Object.fromEntries(
    langs.map((lang) => [lang, localizedUrl(lang, path)]),
  ) as Record<Lang, string>),
  "x-default": localizedUrl("ja", path),
});

/** 言語の切り替え先。いまは日本語と英語の 2 つなので、もう一方を返す */
export const otherLang = (lang: Lang): Lang => (lang === "ja" ? "en" : "ja");
