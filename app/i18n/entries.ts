import { localizeTitle } from "./content";

import type { LocalizedPost } from "./content";
import type { Lang } from "./dictionaries";
import type { Post } from "@/.velite";

import { postsEn } from "@/.velite";

/** 記事の英語版（content/posts-en）。なければ undefined */
export const findEnglishEntry = (slug: string) => postsEn.find((entry) => entry.slug === slug);

/** 一覧に出す記事のタイトルとリンク先を言語に合わせる。英語版がない記事や外部の記事のリンク先は日本語のまま */
export const localizePost = (post: Post, lang: Lang): LocalizedPost => ({
  ...localizeTitle(post, lang),
  contentLang: lang === "en" && post.hasDetail && findEnglishEntry(post.slug) !== undefined ? "en" : "ja",
});
