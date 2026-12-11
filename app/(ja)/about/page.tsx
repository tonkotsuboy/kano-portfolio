import { AboutPage } from "../../features/pages/AboutPage/AboutPage";
import { getDictionary } from "../../i18n/dictionaries";
import { pageMetadata } from "../../i18n/metadata";

import type { Metadata } from "next";
import type { FC } from "react";

const dictionary = getDictionary("ja");

export const metadata: Metadata = pageMetadata("ja", "/about", {
  description: dictionary.about.description,
  title: `${dictionary.about.title} - ${dictionary.site.title}`,
});

const Page: FC = () => <AboutPage lang="ja" />;

export default Page;
