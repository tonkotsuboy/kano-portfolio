import Image from "next/image";
import Link from "next/link";

import { getDictionary } from "../../../i18n/dictionaries";
import { localizedPath } from "../../../i18n/languages";
import { ThemeToggle } from "../../theme/ThemeToggle/ThemeToggle";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";

import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

import type { Dictionary, Lang } from "../../../i18n/dictionaries";
import type { PagePath } from "../../../i18n/languages";
import type { FC } from "react";

type NavLinkItem = {
  key: keyof Dictionary["header"]["nav"];
  path: PagePath;
}

type HeaderProps = {
  /** 表示中のページ。言語の接頭辞を付けない形で渡す。該当がなければ "" */
  currentPath: "" | PagePath;
  lang: Lang;
  /** 言語の切り替え先が currentPath と違うときに渡す（例: 記事の詳細は WORKS の下だが、切り替え先は同じ記事） */
  languageSwitchPath?: PagePath;
}

const navLinks: NavLinkItem[] = [
  { key: "works", path: "/" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
];

export const Header: FC<HeaderProps> = ({ currentPath, lang, languageSwitchPath }) => {
  const dictionary = getDictionary(lang);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        {/* Logo */}
        <Link href={localizedPath(lang, "/")} className={styles.logo}>
          <div className={styles.avatar}>
            <Image
              src="/avatar.png"
              alt={dictionary.header.avatarAlt}
              width={36}
              height={36}
              priority
            />
          </div>
          <span className={styles.logoText}>{dictionary.header.logoText}</span>
        </Link>

        {/* Nav */}
        <nav className={styles.nav} aria-label={dictionary.header.navLabel}>
          {navLinks.map((link: NavLinkItem) => (
            <NavLink
              key={link.path}
              href={localizedPath(lang, link.path)}
              isActive={currentPath === link.path}
              label={dictionary.header.nav[link.key]}
            />
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <LanguageSwitch currentPath={languageSwitchPath ?? currentPath} lang={lang} />
          <ThemeToggle labels={dictionary.themeToggle} />
        </div>
      </div>
    </header>
  );
};
