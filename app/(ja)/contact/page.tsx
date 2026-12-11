import { ogImageUrl, WithSiteTitle } from "../../constants";
import { ContactPage } from "../../features/pages/ContactPage/ContactPage";
import { getDictionary } from "../../i18n/dictionaries";

import type { Metadata } from "next";
import type { FC } from "react";

const { contact } = getDictionary("ja");

export const metadata: Metadata = {
  alternates: {
    canonical: "/contact",
  },
  description: contact.description,
  openGraph: {
    description: contact.description,
    images: [{ alt: WithSiteTitle, height: 630, url: ogImageUrl, width: 1200 }],
    title: `${contact.title}${WithSiteTitle}`,
    type: "website",
  },
  // title.template の二重適用を absolute で防ぐ（og/twitter は template 対象外なので連結のまま）
  title: { absolute: `${contact.title}${WithSiteTitle}` },
  twitter: {
    description: contact.description,
    images: [ogImageUrl],
    title: `${contact.title}${WithSiteTitle}`,
  },
};

const Page: FC = () => <ContactPage lang="ja" />;

export default Page;
