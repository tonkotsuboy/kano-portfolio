import { notFound } from "next/navigation";

import { localizeTitle } from "../../../../i18n/content";
import { findEnglishEntry } from "../../../../i18n/entries";

import type { Lang } from "../../../../i18n/dictionaries";

import { posts } from "@/.velite";

/** 詳細ページを持つ記事を、その言語のタイトルと説明で返す。その言語の詳細がなければ 404 にする */
export const getEntry = (slug: string, lang: Lang) => {
  const post = posts.find((p) => p.slug === slug);
  const english = findEnglishEntry(slug);

  if (post?.hasDetail !== true || (lang === "en" && english === undefined)) {
    notFound();
  }

  return {
    ...localizeTitle(post, lang),
    description: lang === "en" ? english?.description : post.description,
    hasTranslation: english !== undefined,
  };
};
