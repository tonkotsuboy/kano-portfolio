import { Temporal } from "temporal-polyfill-lite";

import { intlLocale } from "./languages";

import type { Lang } from "./dictionaries";

/** 辞書の文字列にある `{name}` を values の値で置き換える（例: "{count} 件" → "12 件"） */
export const formatMessage = (template: string, values: Record<string, number | string>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = values[name];
    return value === undefined ? placeholder : String(value);
  });

/** 単数形と複数形の文言。単複の区別がない日本語は両方に同じ文言を入れる */
type PluralMessages = {
  one: string;
  other: string;
};

/** 件数を、その言語の単複の規則で選んだ文言に埋め込む（例: en は "1 item" と "2 items"） */
export const formatCount = (lang: Lang, messages: PluralMessages, count: number): string => {
  const isOne = new Intl.PluralRules(intlLocale(lang)).select(count) === "one";
  return formatMessage(isOne ? messages.one : messages.other, { count });
};

/** 日付を東京の暦日で、その言語の短い月名を使って書く（例: ja は "2026年12月12日"、en は "Dec 12, 2026"） */
export const formatDate = (lang: Lang, isoDate: string): string =>
  Temporal.Instant.from(isoDate)
    .toZonedDateTimeISO("Asia/Tokyo")
    .toLocaleString(intlLocale(lang), { day: "numeric", month: "short", year: "numeric" });
