import clsx from "clsx";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Temporal } from "temporal-polyfill-lite";

import { getDictionary } from "../../i18n/dictionaries";
import hoverStyles from "../../styles/card-hover.module.css";

import styles from "./Pickup.module.css";

import type { PickupItem } from "./PickupItem";
import type { Lang } from "../../i18n/dictionaries";
import type { FC, ReactNode } from "react";

function formatDate(dateStr: string): string {
  const zdt = Temporal.Instant.from(dateStr).toZonedDateTimeISO("Asia/Tokyo");
  // 手組みの `${year}年${month}月${day}日` ではなく Intl に寄せる（ArticleGrid と同じ組み方）。
  // ja-JP の month: "short" は手組みと同一出力（1 桁・2 桁とも実測で一致）。
  return zdt.toLocaleString("ja-JP", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type CardProps = {
  ctaLabel: string;
  item: PickupItem;
  priority?: boolean;
}

const PickupCard: FC<CardProps> = ({ ctaLabel, item, priority = false }) => {
  const hasThumbnail = item.thumbnail.length > 0;
  const className = clsx(styles.card, hoverStyles.card);

  const content: ReactNode = (
    <>
      {/* Row 1: Thumbnail */}
      <div className={styles.thumb}>
        {hasThumbnail ? (
          <Image
            src={item.thumbnail}
            alt=""
            fill
            className={clsx(styles.thumbImg, item.isLogoLikeThumbnail && styles.thumbImgContain)}
            sizes="(max-width: 768px) 100px, 50vw"
            priority={priority}
          />
        ) : (
          <div className={styles.thumbPlaceholder} />
        )}
      </div>

      {/* Row 2: Date chip */}
      <time className={styles.date} dateTime={item.date}>
        {formatDate(item.date)}
      </time>

      {/* Row 3: Title */}
      <h3 className={clsx(styles.title, hoverStyles.title)}>{item.title}</h3>

      {/* Row 4: Footer */}
      <div className={styles.footRow}>
        <span className={styles.ctaBtn}>
          {ctaLabel}
          {item.external ? (
            <ArrowUpRight aria-hidden size={12} />
          ) : (
            <ArrowRight aria-hidden size={12} />
          )}
        </span>
      </div>
    </>
  );

  // 外部（登壇の参加申し込み）は別タブ、内部（書籍の詳細ページ）は Link で遷移する
  return item.external ? (
    <a href={item.href} target="_blank" className={className}>
      {content}
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {content}
    </Link>
  );
};

type Props = {
  eyebrow: string;
  headingId: string;
  items: PickupItem[];
  lang: Lang;
  /** 先頭カードの画像を優先読み込みするか。ページ内で最初に表示されるセクションだけ true にする */
  priority?: boolean;
  title: string;
}

export const Pickup: FC<Props> = ({ eyebrow, headingId, items, lang, priority = false, title }) => {
  if (items.length === 0) {
    return null;
  }

  const dictionary = getDictionary(lang);

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span className={styles.eyebrow}>{eyebrow}</span>
          </div>
          <h2 id={headingId} className={styles.sectionTitle}>{title}</h2>
        </div>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <PickupCard
              key={item.slug}
              ctaLabel={dictionary.pickup.cta[item.cta]}
              item={item}
              priority={priority && index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
