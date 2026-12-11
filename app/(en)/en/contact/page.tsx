import { ContactPage } from "../../../features/pages/ContactPage/ContactPage";
import { getDictionary } from "../../../i18n/dictionaries";
import { pageMetadata } from "../../../i18n/metadata";

import type { Metadata } from "next";
import type { FC } from "react";

const dictionary = getDictionary("en");

export const metadata: Metadata = pageMetadata("en", "/contact", {
  description: dictionary.contact.description,
  title: `${dictionary.contact.title} - ${dictionary.site.title}`,
});

const Page: FC = () => <ContactPage lang="en" />;

export default Page;
