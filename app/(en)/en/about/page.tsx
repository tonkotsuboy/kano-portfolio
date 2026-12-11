import { AboutPage } from "../../../features/pages/AboutPage/AboutPage";
import { getDictionary } from "../../../i18n/dictionaries";
import { localizedPath } from "../../../i18n/languages";

import type { Metadata } from "next";
import type { FC } from "react";

const { about } = getDictionary("en");

export const metadata: Metadata = {
  alternates: {
    canonical: localizedPath("en", "/about"),
  },
  description: about.description,
  title: about.title,
};

const Page: FC = () => <AboutPage lang="en" />;

export default Page;
