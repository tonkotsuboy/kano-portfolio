import { HomePage } from "../features/pages/HomePage/HomePage";
import { getDictionary } from "../i18n/dictionaries";
import { pageMetadata } from "../i18n/metadata";

import type { Metadata } from "next";
import type { FC } from "react";

export const revalidate = 3600;

const dictionary = getDictionary("ja");

export const metadata: Metadata = pageMetadata("ja", "/", {
  description: dictionary.site.description,
  title: dictionary.home.title,
});

const Page: FC = () => <HomePage lang="ja" />;

export default Page;
