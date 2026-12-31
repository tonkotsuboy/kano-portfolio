import fs from "node:fs";
import path from "node:path";

import Image from "next/image";

import { entryPath, tagLabel } from "../../../i18n/content";
import { getDictionary } from "../../../i18n/dictionaries";
import { formatDate } from "../../../i18n/format";
import { localizedUrl } from "../../../i18n/languages";
import { Footer } from "../../layout/Footer/Footer";
import { Header } from "../../layout/Header/Header";

import { ArticleInteractions } from "./components/ArticleInteractions";
import { EntryCover } from "./components/EntryCover";
import { EntryMeta } from "./components/EntryMeta";
import { ShareBar } from "./components/ShareBar";
import styles from "./EntryPage.module.css";
import { createCardImageResolver } from "./lib/cardImage";
import { getEntry } from "./lib/getEntry";
import { markdownToHtml } from "./lib/markdownToHtml";

import type { Lang } from "../../../i18n/dictionaries";

import { posts } from "@/.velite";

/** 本文の Markdown を置くディレクトリ */
const bodyDirs: Record<Lang, string> = {
  en: "content/posts-en",
  ja: "content/posts",
};

const loadMarkdownBody = (slug: string, lang: Lang): string => {
  const file = path.join(process.cwd(), bodyDirs[lang], `${slug}.md`);
  if (!fs.existsSync(file)) {
    return "";
  }
  const raw = fs.readFileSync(file, "utf8");
  const parts = raw.split(/^---\s*$/m);
  if (parts.length < 3) {
    return "";
  }

  return parts.slice(2).join("---");
};

type Props = {
  lang: Lang;
  slug: string;
};

export const EntryPage = async ({ lang, slug }: Props) => {
  const dictionary = getDictionary(lang);
  const post = getEntry(slug, lang);
  const bodyHtml = await markdownToHtml(loadMarkdownBody(slug, lang), createCardImageResolver(posts));
  const coverSrc = typeof post.thumbnail === "string" ? post.thumbnail : "";
  const isCoverAvailable = coverSrc.length > 0;
  const isLinkUrlAvailable = typeof post.linkUrl === "string" && post.linkUrl.trim().length > 0;

  return (
    <>
      <Header
        currentPath="/"
        lang={lang}
        languageSwitchPath={post.hasTranslation ? entryPath(slug) : "/"}
      />
      <main id="main-content" tabIndex={-1} className={styles.surface}>
        <div className={styles.progress} aria-hidden="true" />
        <article className={styles.article}>
          <EntryMeta
            date={post.date}
            formattedDate={formatDate(lang, post.date)}
            medium={tagLabel(dictionary.articleGrid.tagLabels, post.medium)}
            tags={post.tags.map((tag) => tagLabel(dictionary.articleGrid.tagLabels, tag))}
            title={post.title}
          />

          <ArticleInteractions>
            <EntryCover alt={post.title} coverSrc={coverSrc} />

            {bodyHtml ? (
              <div
                className={styles.body}
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            ) : null}

            {isLinkUrlAvailable ? (
              <a className={styles.linkCard} href={post.linkUrl} target="_blank">
                <div className={styles.linkThumb}>
                  {isCoverAvailable ? (
                    <Image
                      src={coverSrc}
                      alt={post.title}
                      width={120}
                      height={120}
                      sizes="120px"
                      className={styles.linkThumbImage}
                      unoptimized
                    />
                  ) : (
                    <span>{post.medium || "Link"}</span>
                  )}
                </div>
                <div className={styles.linkMeta}>
                  <div className={styles.linkTitle}>{post.title}</div>
                  <div className={styles.linkUrl}>{post.linkUrl}</div>
                </div>
              </a>
            ) : null}
          </ArticleInteractions>

          <div className={styles.footerShare}>
            <ShareBar labels={dictionary.share} title={post.title} url={localizedUrl(lang, entryPath(slug))} />
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
};
