import { HomePage } from "../../features/pages/HomePage/HomePage";
import { getDictionary } from "../../i18n/dictionaries";
import { pageMetadata } from "../../i18n/metadata";

import type { Metadata } from "next";
import type { FC } from "react";

export const revalidate = 3600;

const dictionary = getDictionary("en");

export const metadata: Metadata = pageMetadata("en", "/", {
  description: dictionary.site.description,
  title: dictionary.home.title,
});

const Page: FC = () => <HomePage lang="en" />;

export default Page;
