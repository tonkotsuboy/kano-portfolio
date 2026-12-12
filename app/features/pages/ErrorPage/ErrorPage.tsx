"use client";

import { useEffect } from "react";

import { getDictionary } from "../../../i18n/dictionaries";
import { Header } from "../../layout/Header/Header";

import styles from "./ErrorPage.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { FC } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  lang: Lang;
  reset: () => void;
};

/** 各言語の error.tsx が描くエラー画面 */
export const ErrorPage: FC<ErrorPageProps> = ({ error, lang, reset }) => {
  const dictionary = getDictionary(lang);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.shell}>
      <Header currentPath="" lang={lang} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <div className={styles.page}>
          <p className={styles.code}>Error</p>
          <h1 className={styles.title}>{dictionary.error.title}</h1>
          <p className={styles.description}>{dictionary.error.description}</p>
          <button type="button" className={styles.button} onClick={reset}>
            {dictionary.error.retry}
          </button>
        </div>
      </main>
    </div>
  );
};
