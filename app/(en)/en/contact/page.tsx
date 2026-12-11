import { ContactPage } from "../../../features/pages/ContactPage/ContactPage";
import { getDictionary } from "../../../i18n/dictionaries";
import { localizedPath } from "../../../i18n/languages";

import type { Metadata } from "next";
import type { FC } from "react";

const { contact } = getDictionary("en");

export const metadata: Metadata = {
  alternates: {
    canonical: localizedPath("en", "/contact"),
  },
  description: contact.description,
  title: contact.title,
};

const Page: FC = () => <ContactPage lang="en" />;

export default Page;
