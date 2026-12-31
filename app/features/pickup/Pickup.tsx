import clsx from "clsx";
import { ArrowRight, ArrowUpRight, Languages } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getDictionary } from "../../i18n/dictionaries";
import { formatDate } from "../../i18n/format";
import hoverStyles from "../../styles/card-hover.module.css";

import styles from "./Pickup.module.css";

import type { PickupItem } from "./PickupItem";
import type { Lang } from "../../i18n/dictionaries";
import type { FC, ReactNode } from "react";

type CardProps = {
  contentLanguageLabel: string | undefined;
  ctaLabel: string;
  dateLabel: string;
  item: PickupItem;
  priority?: boolean;
}

const PickupCard: FC<CardProps> = ({ contentLanguageLabel, ctaLabel, dateLabel, item, priority = false }) => {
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

      {/* Row 2: Date chip（英語版ではリンク先が日本語であることも添える） */}
      <div className={styles.date}>
        <time dateTime={item.date}>{dateLabel}</time>
        {contentLanguageLabel !== undefined && (
          <span className={styles.contentLanguage}>
            <Languages aria-hidden size={12} />
            {contentLanguageLabel}
          </span>
        )}
      </div>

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
  /** リンク先の言語がページの言語と違うカードに出す印 */
  contentLanguageLabel?: string | undefined;
  eyebrow: string;
  headingId: string;
  items: PickupItem[];
  lang: Lang;
  /** 先頭カードの画像を優先読み込みするか。ページ内で最初に表示されるセクションだけ true にする */
  priority?: boolean;
  title: string;
}

export const Pickup: FC<Props> = ({ contentLanguageLabel, eyebrow, headingId, items, lang, priority = false, title }) => {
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
              contentLanguageLabel={item.contentLang === lang ? undefined : contentLanguageLabel}
              ctaLabel={dictionary.pickup.cta[item.cta]}
              dateLabel={formatDate(lang, item.date)}
              item={item}
              priority={priority && index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
