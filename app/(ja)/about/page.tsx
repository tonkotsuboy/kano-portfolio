import { ogImageUrl, WithSiteTitle } from "../../constants";
import { AboutPage } from "../../features/pages/AboutPage/AboutPage";
import { getDictionary } from "../../i18n/dictionaries";

import type { Metadata } from "next";
import type { FC } from "react";

const { about } = getDictionary("ja");

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
  description: about.description,
  openGraph: {
    description: about.description,
    images: [{ alt: WithSiteTitle, height: 630, url: ogImageUrl, width: 1200 }],
    title: `${about.title}${WithSiteTitle}`,
    type: "website",
  },
  // title.template の二重適用を absolute で防ぐ（og/twitter は template 対象外なので連結のまま）
  title: { absolute: `${about.title}${WithSiteTitle}` },
  twitter: {
    description: about.description,
    images: [ogImageUrl],
    title: `${about.title}${WithSiteTitle}`,
  },
};

const Page: FC = () => <AboutPage lang="ja" />;

export default Page;
