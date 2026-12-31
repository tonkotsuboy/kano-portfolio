import { entryMetadata } from "../../../features/pages/EntryPage/entryMetadata";
import { EntryPage } from "../../../features/pages/EntryPage/EntryPage";

import type { Metadata } from "next";

import { posts } from "@/.velite";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return posts
    .filter((post) => post.hasDetail === true)
    .map((post) => ({
      slug: post.slug,
    }));
}

type Params = { params: Promise<{ slug: string }> }

export const generateMetadata = async ({ params }: Params): Promise<Metadata> =>
  entryMetadata("ja", (await params).slug);

const Page = async ({ params }: Params) => <EntryPage lang="ja" slug={(await params).slug} />;

export default Page;
