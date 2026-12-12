import {
  basicDescription,
  ogImageUrl,
  SiteTitle,
  SiteUrl,
  TwitterId,
  WithSiteTitle,
} from "../constants";
import { RootDocument } from "../features/layout/RootDocument/RootDocument";

import type { Metadata, Viewport } from "next";
import type { JSX } from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: SiteUrl,
    types: {
      "application/rss+xml": `${SiteUrl}/feed.xml`,
    },
  },
  description: basicDescription,
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [
      { sizes: "any", url: "/favicon.ico" },
      { sizes: "16x16", type: "image/png", url: "/favicon-16x16.png" },
      { sizes: "32x32", type: "image/png", url: "/favicon-32x32.png" },
    ],
  },
  metadataBase: new URL(SiteUrl),
  openGraph: {
    description: basicDescription,
    images: [
      {
        alt: SiteTitle,
        height: 630,
        url: ogImageUrl,
        width: 1200,
      },
    ],
    locale: "ja_JP",
    siteName: SiteTitle,
    title: SiteTitle,
    type: "website",
    url: SiteUrl,
  },
  // Baseline 2026 視野: Cross-document View Transitions の opt-in。
  // 同一サイト内のページ遷移を滑らかに繋ぐ。対応ブラウザ（Chrome 126+, Safari 18.2+）でのみ有効、
  // 未対応ブラウザは普通の遷移にフォールバックする。Next.js の head hoisting に正しく乗せるため
  // 手書きの <meta> ではなく metadata.other 経由で出力する。
  other: {
    "view-transition": "same-origin",
  },
  title: {
    default: SiteTitle,
    template: `%s${WithSiteTitle}`,
  },
  twitter: {
    card: "summary_large_image",
    creator: `@${TwitterId}`,
    description: basicDescription,
    images: [ogImageUrl],
    site: `@${TwitterId}`,
    title: SiteTitle,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#f6f7fb", media: "(prefers-color-scheme: light)" },
    { color: "#0b1021", media: "(prefers-color-scheme: dark)" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return <RootDocument lang="ja">{children}</RootDocument>;
}
