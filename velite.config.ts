import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { defineConfig, s } from "velite";

export default defineConfig({
  collections: {
    pickup: {
      name: "Talk",
      pattern: "pickup/**/*.md",
      schema: s.object({
        date: s.isodate(),
        eventName: s.string(),
        published: s.boolean().default(true),
        registerUrl: s.string(),
        slug: s.string(),
        thumbnail: s.string().default(""),
        title: s.string(),
        titleEn: s.string().optional(),
      }),
    },
    posts: {
      name: "Post",
      pattern: "posts/**/*.md",
      schema: s
        .object({
          body: s.markdown().optional(),
          categories: s.array(s.string()).default([]),
          date: s.isodate(),
          description: s.string().optional(),
          hasDetail: s.boolean().default(false),
          linkUrl: s.string().optional(),
          medium: s.string().default(""),
          published: s.boolean().default(true),
          slug: s.string(),
          tags: s.array(s.string()).default([]),
          targetUrl: s.string().optional(),
          thumbnail: s.string().default(""),
          title: s.string().max(200),
          titleEn: s.string().max(200).optional(),
        })
        .transform((data) => ({
          ...data,
          permalink: data.targetUrl ?? `/entry/${data.slug}`,
        })),
    },
    // 記事の英語版。タイトルは日本語の記事の titleEn を使う
    postsEn: {
      name: "PostEn",
      pattern: "posts-en/*.md",
      schema: s.object({
        description: s.string(),
        slug: s.string(),
      }),
    },
  },
  markdown: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          keepBackground: false,
          theme: "github-dark",
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          behavior: "wrap",
        },
      ],
    ],
  },
  output: {
    assets: "public/static",
    base: "/static/",
    clean: false, // Avoid rmdir conflicts during Next dev (watcher keeps the dir in use)
    data: ".velite",
    name: "[name]-[hash:6].[ext]",
  },
  root: "content",
});
