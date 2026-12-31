import { Temporal } from "temporal-polyfill-lite";

import { localizeTitle } from "../../../i18n/content";
import { getDictionary } from "../../../i18n/dictionaries";
import { localizePost } from "../../../i18n/entries";
import { compareByDateDesc } from "../../../lib/dateCompare";
import { Footer } from "../../layout/Footer/Footer";
import { Header } from "../../layout/Header/Header";
import { buildPickupItems, buildUpcomingItems } from "../../pickup/buildPickupItems";
import { Pickup } from "../../pickup/Pickup";
import { ArticleGrid } from "../../posts/ArticleGrid/ArticleGrid";

import styles from "./HomePage.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { FC } from "react";

import { pickup, posts } from "@/.velite";

type HomePageProps = {
  lang: Lang;
};

export const HomePage: FC<HomePageProps> = ({ lang }) => {
  const dictionary = getDictionary(lang);
  const publishedPosts = posts
    .filter((post) => post.published)
    .sort(compareByDateDesc)
    .map((post) => localizePost(post, lang));
  // 英語版のない記事や登壇のカードに、リンク先が日本語であることを示す
  const { contentLanguage: contentLanguageLabel } = dictionary;

  const now = Temporal.Now.instant();
  const upcomingItems = buildUpcomingItems(
    pickup.map((talk) => localizeTitle(talk, lang)),
    now,
  );
  const pickupItems = buildPickupItems(publishedPosts);

  return (
    <div className={styles.root}>
      <Header currentPath="/" lang={lang} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <h1 className={styles.visuallyHidden}>{dictionary.home.heading}</h1>
        <Pickup
          eyebrow={dictionary.home.upcoming.eyebrow}
          headingId="upcoming-heading"
          contentLanguageLabel={contentLanguageLabel}
          items={upcomingItems}
          lang={lang}
          priority
          title={dictionary.home.upcoming.title}
        />
        <Pickup
          eyebrow={dictionary.home.pickup.eyebrow}
          headingId="pickup-heading"
          contentLanguageLabel={contentLanguageLabel}
          items={pickupItems}
          lang={lang}
          priority={upcomingItems.length === 0}
          title={dictionary.home.pickup.title}
        />
        <ArticleGrid
          contentLanguageLabel={contentLanguageLabel}
          labels={dictionary.articleGrid}
          lang={lang}
          posts={publishedPosts}
        />
      </main>
      <Footer lang={lang} />
    </div>
  );
};
