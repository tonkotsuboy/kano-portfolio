import type { Lang } from "./dictionaries";

/** 全言語にあるページのパス。言語の接頭辞は付けない */
export type PagePath = "/" | "/about" | "/contact";

/** 言語ごとに Intl へ渡すロケールと、ページを置く URL の接頭辞（日本語はルート直下） */
const languages = {
  en: { intlLocale: "en-US", pathPrefix: "/en" },
  ja: { intlLocale: "ja-JP", pathPrefix: "" },
} satisfies Record<Lang, { intlLocale: string; pathPrefix: string }>;

/** 日付や複数形の整形で Intl に渡すロケール */
export const intlLocale = (lang: Lang): string => languages[lang].intlLocale;

/** ページのパスに言語の接頭辞を付ける（例: ("en", "/about") → "/en/about"、("en", "/") → "/en"） */
export const localizedPath = (lang: Lang, path: PagePath): string => {
  const { pathPrefix } = languages[lang];
  return path === "/" && pathPrefix !== "" ? pathPrefix : `${pathPrefix}${path}`;
};

/** 言語の切り替え先。いまは日本語と英語の 2 つなので、もう一方を返す */
export const otherLang = (lang: Lang): Lang => (lang === "ja" ? "en" : "ja");
