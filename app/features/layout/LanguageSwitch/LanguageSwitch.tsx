import { Languages } from "lucide-react";
import Link from "next/link";

import { getDictionary } from "../../../i18n/dictionaries";
import { localizedPath, otherLang } from "../../../i18n/languages";

import styles from "./LanguageSwitch.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { PagePath } from "../../../i18n/languages";
import type { FC } from "react";

type Props = {
  /** 表示中のページ。もう一方の言語に同じページがなければ "" を渡し、トップへ移る */
  currentPath: "" | PagePath;
  lang: Lang;
};

/** もう一方の言語の同じページへのリンク。リンク名はその言語で書き、lang 属性で読み上げの言語も切り替える */
export const LanguageSwitch: FC<Props> = ({ currentPath, lang }) => {
  const target = otherLang(lang);
  const { languageSwitch } = getDictionary(target);

  return (
    <Link
      href={localizedPath(target, currentPath || "/")}
      hrefLang={target}
      lang={target}
      aria-label={languageSwitch.name}
      className={styles.switch}
    >
      <Languages className={styles.icon} size={16} aria-hidden />
      <span className={styles.label}>{languageSwitch.short}</span>
    </Link>
  );
};
