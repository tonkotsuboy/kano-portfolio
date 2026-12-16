import { Rss } from "lucide-react";
import { siGithub, siX } from "simple-icons";

import { Linkedin } from "../../../components/ui/icons/BrandIcons";
import { SimpleIcon } from "../../../components/ui/icons/SimpleIcon";
import { getDictionary } from "../../../i18n/dictionaries";
import { feedPath } from "../../../i18n/languages";

import styles from "./Footer.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { FC } from "react";

const socialLinks = [
  {
    href: "https://x.com/tonkotsuboy_com",
    icon: (
      <SimpleIcon
        path={siX.path}
        className={styles.socialIcon}
        aria-hidden
        title="X"
      />
    ),
    isExternal: true,
    label: "X",
  },
  {
    href: "https://github.com/tonkotsuboy",
    icon: (
      <SimpleIcon
        path={siGithub.path}
        className={styles.socialIcon}
        aria-hidden
        title="GitHub"
      />
    ),
    isExternal: true,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/tonkotsuboy/",
    icon: <Linkedin className={styles.socialIcon} aria-hidden />,
    isExternal: true,
    label: "LinkedIn",
  },
];

// RSS はページの言語のフィードへ向ける
const rssLink = (lang: Lang) => ({
  href: feedPath(lang),
  icon: <Rss className={styles.socialIcon} aria-hidden />,
  isExternal: false,
  label: "RSS",
});

type FooterProps = {
  lang: Lang;
};

export const Footer: FC<FooterProps> = ({ lang }) => {
  const dictionary = getDictionary(lang);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.copyright}>{dictionary.footer.copyright}</p>

          <nav className={styles.socialLinks} aria-label={dictionary.footer.socialLabel}>
            {[...socialLinks, rssLink(lang)].map((social) => (
              <a
                key={social.label}
                href={social.href}
                className={styles.socialLink}
                aria-label={social.label}
                {...(social.isExternal && { target: "_blank" })}
              >
                {social.icon}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
