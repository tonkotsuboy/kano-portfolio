import { AboutPage } from "../../../features/pages/AboutPage/AboutPage";
import { getDictionary } from "../../../i18n/dictionaries";
import { pageMetadata } from "../../../i18n/metadata";

import type { Metadata } from "next";
import type { FC } from "react";

const dictionary = getDictionary("en");

export const metadata: Metadata = pageMetadata("en", "/about", {
  description: dictionary.about.description,
  title: `${dictionary.about.title} - ${dictionary.site.title}`,
});

const Page: FC = () => <AboutPage lang="en" />;

export default Page;
