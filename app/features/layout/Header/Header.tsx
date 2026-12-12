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
}

const navLinks: NavLinkItem[] = [
  { key: "works", path: "/" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
];

export const Header: FC<HeaderProps> = ({ currentPath, lang }) => {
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
          <LanguageSwitch currentPath={currentPath} lang={lang} />
          <ThemeToggle labels={dictionary.themeToggle} />
        </div>
      </div>
    </header>
  );
};
