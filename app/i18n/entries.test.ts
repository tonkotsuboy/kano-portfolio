import { describe, expect, test, vi } from "vitest";

import type { Post } from "@/.velite";

vi.mock("@/.velite", () => ({
  postsEn: [{ description: "Roundup", slug: "translated" }],
}));

const { localizePost } = await import("./entries");
const { entryHref } = await import("./content");

const makePost = (slug: string, hasDetail: boolean): Post => ({
  categories: [],
  date: "2026-12-30T00:00:00.000Z",
  hasDetail,
  medium: "",
  permalink: `/entry/${slug}`,
  published: true,
  slug,
  tags: [],
  thumbnail: "",
  title: "まとめ",
  titleEn: "Roundup",
});

describe("localizePost", () => {
  test("英語版がある記事は、英語のページから英語版へリンクする", () => {
    const post = localizePost(makePost("translated", true), "en");
    expect(post).toMatchObject({ contentLang: "en", title: "Roundup" });
    expect(entryHref(post)).toBe("/en/entry/translated");
  });

  test("英語版がない記事は、英語のページからも日本語の記事へリンクする", () => {
    const post = localizePost(makePost("ja-only", true), "en");
    expect(post).toMatchObject({ contentLang: "ja", title: "Roundup" });
    expect(entryHref(post)).toBe("/entry/ja-only");
  });

  test("日本語のページからは、英語版があっても日本語の記事へリンクする", () => {
    const post = localizePost(makePost("translated", true), "ja");
    expect(post).toMatchObject({ contentLang: "ja", title: "まとめ" });
    expect(entryHref(post)).toBe("/entry/translated");
  });
});
