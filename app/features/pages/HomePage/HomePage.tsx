import { Temporal } from "temporal-polyfill-lite";

import { getDictionary } from "../../../i18n/dictionaries";
import { compareByDateDesc } from "../../../lib/dateCompare";
import { Footer } from "../../layout/Footer/Footer";
import { Header } from "../../layout/Header/Header";
import { buildPickupItems, buildUpcomingItems } from "../../pickup/buildPickupItems";
import { Pickup } from "../../pickup/Pickup";
import { ArticleGrid } from "../../posts/ArticleGrid/ArticleGrid";

import styles from "./HomePage.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { Post } from "@/.velite";
import type { FC } from "react";

import { pickup, posts } from "@/.velite";

type HomePageProps = {
  lang: Lang;
};

export const HomePage: FC<HomePageProps> = ({ lang }) => {
  const dictionary = getDictionary(lang);
  const publishedPosts: Post[] = posts.filter((post) => post.published).sort(compareByDateDesc);

  const now = Temporal.Now.instant();
  const upcomingItems = buildUpcomingItems(pickup, now);
  const pickupItems = buildPickupItems(publishedPosts);

  return (
    <div className={styles.root}>
      <Header currentPath="/" lang={lang} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <h1 className={styles.visuallyHidden}>{dictionary.home.heading}</h1>
        <Pickup
          eyebrow={dictionary.home.upcoming.eyebrow}
          headingId="upcoming-heading"
          items={upcomingItems}
          lang={lang}
          priority
          title={dictionary.home.upcoming.title}
        />
        <Pickup
          eyebrow={dictionary.home.pickup.eyebrow}
          headingId="pickup-heading"
          items={pickupItems}
          lang={lang}
          priority={upcomingItems.length === 0}
          title={dictionary.home.pickup.title}
        />
        <ArticleGrid labels={dictionary.articleGrid} lang={lang} posts={publishedPosts} />
      </main>
      <Footer lang={lang} />
    </div>
  );
};
