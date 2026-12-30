// connpass やレバテックはボットを遮断し、X は og:image を返さないため、取得だけでは画像が出ない。

import { fetchOgImage } from "./ogImage";

import type { Post } from "@/.velite";

type LinkedPost = Pick<Post, "linkUrl" | "thumbnail">;

export const createCardImageResolver =
  (posts: LinkedPost[], fetchOg: (_url: string) => Promise<null | string> = fetchOgImage) =>
    async (url: string): Promise<null | string> => {
      const thumbnail = posts.find((post) => post.linkUrl === url)?.thumbnail;
      if (thumbnail) {
        return thumbnail;
      }

      return fetchOg(url);
    };
