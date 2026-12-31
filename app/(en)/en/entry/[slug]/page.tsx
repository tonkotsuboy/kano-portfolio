import { entryMetadata } from "../../../../features/pages/EntryPage/entryMetadata";
import { EntryPage } from "../../../../features/pages/EntryPage/EntryPage";

import type { Metadata } from "next";

import { postsEn } from "@/.velite";

export const revalidate = 3600;
export const dynamicParams = false;

// 英語版の本文がある記事だけを出す。ほかの記事は 404 になる
export function generateStaticParams() {
  return postsEn.map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> }

export const generateMetadata = async ({ params }: Params): Promise<Metadata> =>
  entryMetadata("en", (await params).slug);

const Page = async ({ params }: Params) => <EntryPage lang="en" slug={(await params).slug} />;

export default Page;
