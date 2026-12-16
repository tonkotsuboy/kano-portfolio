import clsx from "clsx";
import { ChevronRight, Mail } from "lucide-react";
import Link from "next/link";
import { siX } from "simple-icons";

import { Linkedin } from "../../../components/ui/icons/BrandIcons";
import { SimpleIcon } from "../../../components/ui/icons/SimpleIcon";
import { getDictionary } from "../../../i18n/dictionaries";
import hoverStyles from "../../../styles/card-hover.module.css";
import { Footer } from "../../layout/Footer/Footer";
import { Header } from "../../layout/Header/Header";

import styles from "./ContactPage.module.css";

import type { Lang } from "../../../i18n/dictionaries";
import type { FC } from "react";

const contacts = [
  {
    description: "t.kano.624@gmail.com",
    href: "mailto:t.kano.624@gmail.com",
    icon: <Mail size={20} aria-hidden />,
    iconStyle: "email" as const,
    label: "Email",
  },
  {
    description: "@tonkotsuboy_com",
    href: "https://x.com/tonkotsuboy_com",
    icon: <SimpleIcon path={siX.path} aria-hidden title="X" />,
    iconStyle: "x" as const,
    label: "X (Twitter)",
  },
  {
    description: "linkedin.com/in/tonkotsuboy",
    href: "https://www.linkedin.com/in/tonkotsuboy/",
    icon: <Linkedin size={20} aria-hidden />,
    iconStyle: "linkedin" as const,
    label: "LinkedIn",
  },
];

type ContactPageProps = {
  lang: Lang;
};

export const ContactPage: FC<ContactPageProps> = ({ lang }) => {
  const dictionary = getDictionary(lang);

  return (
    <div className={styles.shell}>
      <Header currentPath="/contact" lang={lang} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <div className={styles.page}>
          <div className={styles.hero}>
            <h1 className={styles.title}>{dictionary.contact.title}</h1>
            <p className={styles.description}>{dictionary.contact.lead}</p>
          </div>

          <div className={styles.links}>
            {contacts.map((contact) => (
              <Link
                key={contact.href}
                href={contact.href}
                className={clsx(styles.card, hoverStyles.card)}
                target="_blank"
              >
                <div className={clsx(styles.icon, styles[contact.iconStyle])}>
                  {contact.icon}
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.label}>{contact.label}</p>
                  <p className={clsx(styles.cardDescription, hoverStyles.title)}>{contact.description}</p>
                </div>
                <div className={hoverStyles.arrow}>
                  <ChevronRight size={20} aria-hidden />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
};
