import Image from "next/image";
import Link from "next/link";

import { getDictionary } from "../../../i18n/dictionaries";
import { ThemeToggle } from "../../theme/ThemeToggle/ThemeToggle";

import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

import type { Dictionary, Lang } from "../../../i18n/dictionaries";
import type { FC } from "react";

type NavLinkItem = {
  href: string;
  key: keyof Dictionary["header"]["nav"];
}

type HeaderProps = {
  currentPath: string;
  lang: Lang;
}

const navLinks: NavLinkItem[] = [
  { href: "/", key: "works" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
];

export const Header: FC<HeaderProps> = ({ currentPath, lang }) => {
  const dictionary = getDictionary(lang);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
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
              key={link.href}
              href={link.href}
              isActive={currentPath === link.href}
              label={dictionary.header.nav[link.key]}
            />
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <ThemeToggle labels={dictionary.themeToggle} />
        </div>
      </div>
    </header>
  );
};
