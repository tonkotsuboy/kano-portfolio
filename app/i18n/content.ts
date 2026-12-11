import type { Lang } from "./dictionaries";

/** 記事・登壇・書籍の中身の言語。英語版でもリンク先は日本語のまま */
export const contentLang: Lang = "ja";

/** 一覧に出すタイトルを言語に合わせる。英語訳がないものは日本語のタイトルのまま出す */
export const localizeTitle = <T extends { title: string; titleEn?: string | undefined }>(item: T, lang: Lang): T =>
  lang === "en" && item.titleEn !== undefined ? { ...item, title: item.titleEn } : item;
