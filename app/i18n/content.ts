import { localizedPath } from "./languages";

import type { Dictionary, Lang } from "./dictionaries";
import type { PagePath } from "./languages";
import type { Post } from "@/.velite";

/** 一覧に出すタイトルを言語に合わせる。英語訳がないものは日本語のタイトルのまま出す */
export const localizeTitle = <T extends { title: string; titleEn?: string | undefined }>(item: T, lang: Lang): T =>
  lang === "en" && item.titleEn !== undefined ? { ...item, title: item.titleEn } : item;

/** 種別やタグは日本語の値のまま持ち、表示だけ辞書で言語に合わせる */
export const tagLabel = (tagLabels: Dictionary["articleGrid"]["tagLabels"], tag: string): string =>
  (tagLabels as Record<string, string | undefined>)[tag] ?? tag;

/** 言語の接頭辞を付けない、記事の詳細ページのパス */
export const entryPath = (slug: string): PagePath => `/entry/${slug}`;

/** 一覧に出すために言語を合わせた記事 */
export type LocalizedPost = Post & {
  /** リンク先の中身の言語。ページの言語と違えば、一覧に印を出す */
  contentLang: Lang;
};

/** 記事の詳細ページへのリンク。リンク先の中身の言語に合わせる */
export const entryHref = ({ contentLang, slug }: Pick<LocalizedPost, "contentLang" | "slug">): string =>
  localizedPath(contentLang, entryPath(slug));
