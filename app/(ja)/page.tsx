import { basicDescription, SiteUrl } from "../constants";
import { HomePage } from "../features/pages/HomePage/HomePage";
import { getDictionary } from "../i18n/dictionaries";

import type { Metadata } from "next";
import type { FC } from "react";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: SiteUrl,
  },
  description: basicDescription,
  title: getDictionary("ja").home.title,
};

const Page: FC = () => <HomePage lang="ja" />;

export default Page;
