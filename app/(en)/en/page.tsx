import { HomePage } from "../../features/pages/HomePage/HomePage";
import { getDictionary } from "../../i18n/dictionaries";
import { localizedPath } from "../../i18n/languages";

import type { Metadata } from "next";
import type { FC } from "react";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: localizedPath("en", "/"),
  },
  title: getDictionary("en").home.title,
};

const Page: FC = () => <HomePage lang="en" />;

export default Page;
