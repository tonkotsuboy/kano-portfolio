"use client";

import clsx from "clsx";
import { Languages, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Temporal } from "temporal-polyfill-lite";

import { SiteUrl } from "../../../constants";
import { formatCount, formatDate } from "../../../i18n/format";
import { getThumbnailUrl, isLogoLikeThumbnail } from "../../../lib/thumbnail";
import hoverStyles from "../../../styles/card-hover.module.css";

import styles from "./ArticleGrid.module.css";

import type { Dictionary, Lang } from "../../../i18n/dictionaries";
import type { Post } from "@/.velite";
import type { FC } from "react";

type Props = {
  /** リンク先が日本語であることを示す印。日本語のページでは渡さない */
  contentLanguageLabel?: string | undefined;
  labels: Dictionary["articleGrid"];
  lang: Lang;
  posts: Post[];
}

const INITIAL_COUNT = 20;
const LOAD_MORE_COUNT = 20;
const MONTH_LABELS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"] as const;

/** 種別やタグは日本語の値のまま持ち、表示だけ辞書で言語に合わせる */
function tagLabel(tagLabels: Dictionary["articleGrid"]["tagLabels"], tag: string): string {
  return (tagLabels as Record<string, string | undefined>)[tag] ?? tag;
}

function formatArticleDate(dateStr: string, lang: Lang): { day: string; full: string; month: string } {
  const zdt = Temporal.Instant.from(dateStr).toZonedDateTimeISO("Asia/Tokyo");
  const day = String(zdt.day).padStart(2, "0");
  const month = MONTH_LABELS[zdt.month - 1] ?? "";
  return { day, full: formatDate(lang, dateStr), month };
}

export const ArticleGrid: FC<Props> = ({ contentLanguageLabel, labels, lang, posts }) => {
  const { tagLabels } = labels;

  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [keyword, setKeyword] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const resolveLink = useCallback((post: Post) => {
    const linkUrl = post.linkUrl ?? "";
    const targetUrl = post.targetUrl ?? "";
    const href = post.hasDetail ? `/entry/${post.slug}` : linkUrl || targetUrl || "#";
    const isExternal = !post.hasDetail && Boolean(linkUrl || targetUrl);
    return { href, isExternal } as const;
  }, []);

  const { allTags, tagCounts } = useMemo(() => {
    // 絞り込みと同じ条件（tags か medium に含まれる）で、1 記事を 1 回だけ数える
    const counts = new Map<string, number>();
    posts.forEach((post) => {
      new Set([...post.tags, post.medium].filter(Boolean)).forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      });
    });
    const preferredOrder = ["執筆記事", "書籍", "インタビュー"];
    const ordered = preferredOrder.filter((tag) => counts.has(tag));
    const rest = Array.from(counts.keys())
      .filter((tag) => !preferredOrder.includes(tag))
      .sort();
    return { allTags: [...ordered, ...rest], tagCounts: counts };
  }, [posts]);

  const filteredPosts: Post[] = useMemo(() => {
    const q = keyword.trim().toLowerCase();

    const narrowed =
      selectedTag === "all"
        ? posts
        : posts.filter(
          (post) =>
            post.tags.includes(selectedTag) || post.medium === selectedTag,
        );

    if (!q) {
      return narrowed;
    }

    return narrowed.filter((post) => {
      const haystack = [post.title, post.medium, tagLabel(tagLabels, post.medium), ...post.tags, ...post.tags.map((tag) => tagLabel(tagLabels, tag))]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [keyword, posts, selectedTag, tagLabels]);

  const visiblePosts: Post[] = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
  }, [selectedTag, keyword]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) { return; }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => prev + LOAD_MORE_COUNT);
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [filteredPosts.length]);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{labels.title}</h2>
        </div>

        {/* Search & Filter
            Baseline 2023: <search> 要素で検索領域をセマンティックにマークアップ。
            role="search" 相当のランドマークを HTML だけで提供する。
            Active 判定は `aria-pressed` をそのまま CSS セレクタで使い、クラスの二重管理を排除。 */}
        <search className={styles.filterArea} aria-label={labels.searchAreaLabel}>
          <div className={styles.searchBox}>
            <Search size={16} aria-hidden className={styles.searchIcon} />
            <input
              type="search"
              value={keyword}
              onChange={(event) => {
                setKeyword(event.target.value);
              }}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchLabel}
            />
          </div>

          {allTags.length > 0 && (
            <div className={styles.tagsContainer} role="group" aria-label={labels.filterLabel}>
              <button
                type="button"
                aria-pressed={selectedTag === "all"}
                className={styles.tagButton}
                onClick={() => {
                  setSelectedTag("all");
                }}
              >
                {labels.all} <span className={styles.tagCount}>{posts.length}</span>
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selectedTag === tag}
                  className={styles.tagButton}
                  onClick={() => {
                    setSelectedTag(tag);
                  }}
                >
                  {tagLabel(tagLabels, tag)} <span className={styles.tagCount}>{tagCounts.get(tag)}</span>
                </button>
              ))}
            </div>
          )}
        </search>

        {/* Article List */}
        {filteredPosts.length > 0 ? (
          <ul className={styles.list} role="list">
            {visiblePosts.map((post: Post) => {
              const { href, isExternal } = resolveLink(post);
              const { day, full, month } = formatArticleDate(post.date, lang);
              const thumbnailUrl = getThumbnailUrl(post.thumbnail, href, SiteUrl);
              const isLogoLike = isLogoLikeThumbnail(post.thumbnail, href, SiteUrl);
              const category = post.medium || (post.tags[0] ?? "");

              const cardContent = (
                <article className={clsx(styles.card, hoverStyles.card)}>
                  {/* Date Column */}
                  <div className={styles.dateColumn}>
                    <span className={styles.dateDay}>{day}</span>
                    <span className={styles.dateMonth}>{month}</span>
                  </div>

                  {/* Thumbnail */}
                  <div className={styles.thumbnail}>
                    <Image
                      src={thumbnailUrl}
                      alt={post.title}
                      fill
                      className={isLogoLike ? styles.thumbnailContain : undefined}
                      sizes="(max-width: 768px) 100vw, 192px"
                      onLoad={(e) => {
                        e.currentTarget.dataset["loaded"] = "true";
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className={styles.cardContent}>
                    <div className={styles.cardMeta}>
                      {category && (
                        <span className={styles.category}>{tagLabel(tagLabels, category)}</span>
                      )}
                      <span className={styles.dateMobile}>{full}</span>
                      {contentLanguageLabel !== undefined && (
                        <span className={styles.contentLanguage}>
                          <Languages aria-hidden size={12} />
                          {contentLanguageLabel}
                        </span>
                      )}
                    </div>
                    <h2 className={clsx(styles.cardTitle, hoverStyles.title)}>{post.title}</h2>
                  </div>

                  {/* Arrow */}
                  <div className={clsx(styles.arrow, hoverStyles.arrow)}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      strokeWidth={2}
                      stroke="currentColor"
                      width={20}
                      height={20}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.25 4.5l7.5 7.5-7.5 7.5"
                      />
                    </svg>
                  </div>
                </article>
              );

              if (isExternal) {
                return (
                  <li key={post.slug}>
                    <a
                      href={href}
                      target="_blank"
                      className={styles.cardLink}
                    >
                      {cardContent}
                    </a>
                  </li>
                );
              }

              return (
                <li key={post.slug}>
                  <Link
                    href={href}
                    className={styles.cardLink}
                  >
                    {cardContent}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={styles.emptyState}>
            <p>{labels.empty}</p>
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => {
                setKeyword("");
                setSelectedTag("all");
              }}
            >
              {labels.clearSearch}
            </button>
          </div>
        )}

        {/* Infinite Scroll Sentinel */}
        {hasMore && (
          <div ref={sentinelRef} className={styles.sentinel} aria-hidden />
        )}

        <div className={styles.resultCount}>
          {formatCount(lang, labels.resultCount, filteredPosts.length)}
        </div>
      </div>
    </section>
  );
};
