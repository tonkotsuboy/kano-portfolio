import { metadata as jaMetadata, viewport as jaViewport } from "../../(ja)/layout";
import { RootDocument } from "../../features/layout/RootDocument/RootDocument";
import { getDictionary } from "../../i18n/dictionaries";

import type { Metadata, Viewport } from "next";
import type { JSX, ReactNode } from "react";

const { site } = getDictionary("en");

// アイコン、URL の基点、View Transitions の opt-in は言語によらないので日本語の layout と共有する
const { icons, metadataBase, other } = jaMetadata;

export const metadata: Metadata = {
  description: site.description,
  icons,
  metadataBase,
  other,
  title: {
    default: site.title,
    template: `%s - ${site.title}`,
  },
};

export const viewport: Viewport = jaViewport;

export default function RootLayout({ children }: { children: ReactNode }): JSX.Element {
  return <RootDocument lang="en">{children}</RootDocument>;
}
