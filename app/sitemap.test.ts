import { describe, expect, test, vi } from "vitest";

vi.mock("@/.velite", () => ({
  posts: [
    {
      categories: [],
      date: "2024-04-01T00:00:00.000Z",
      hasDetail: true,
      medium: "",
      permalink: "/entry/translated",
      published: true,
      slug: "translated",
      tags: [],
      thumbnail: "",
      title: "Translated",
    },
    {
      categories: [],
      date: "2024-01-01T00:00:00.000Z",
      hasDetail: true,
      medium: "",
      permalink: "/entry/published-with-detail",
      published: true,
      slug: "published-with-detail",
      tags: [],
      thumbnail: "",
      title: "Published with detail",
    },
    {
      categories: [],
      date: "2024-02-01T00:00:00.000Z",
      hasDetail: false,
      medium: "",
      permalink: "/entry/published-no-detail",
      published: true,
      slug: "published-no-detail",
      tags: [],
      thumbnail: "",
      title: "Published without detail",
    },
    {
      categories: [],
      date: "2024-03-01T00:00:00.000Z",
      hasDetail: true,
      medium: "",
      permalink: "/entry/unpublished",
      published: false,
      slug: "unpublished",
      tags: [],
      thumbnail: "",
      title: "Unpublished",
    },
  ],
  postsEn: [{ description: "Translated", slug: "translated" }],
}));

const { default: sitemap } = await import("./sitemap");

describe("sitemap", () => {
  test("静的ページ（トップ・about・contact）が含まれる", () => {
    const result = sitemap();
    const urls = result.map((entry) => entry.url);

    expect(urls).toContain("https://kano.codes");
    expect(urls).toContain("https://kano.codes/about");
    expect(urls).toContain("https://kano.codes/contact");
  });

  test("英語のページも含まれ、日英の代替 URL を持つ", () => {
    const result = sitemap();
    const englishAbout = result.find(
      (entry) => entry.url === "https://kano.codes/en/about",
    );

    expect(result.map((entry) => entry.url)).toContain("https://kano.codes/en");
    expect(englishAbout?.alternates?.languages).toEqual({
      en: "https://kano.codes/en/about",
      ja: "https://kano.codes/about",
      "x-default": "https://kano.codes/about",
    });
  });

  test("published かつ hasDetail の記事のみ含まれる", () => {
    const result = sitemap();
    const urls = result.map((entry) => entry.url);

    expect(urls).toContain("https://kano.codes/entry/published-with-detail");
    expect(urls).not.toContain("https://kano.codes/entry/published-no-detail");
    expect(urls).not.toContain("https://kano.codes/entry/unpublished");
  });

  test("英語版がある記事は両方の言語で並び、日英の代替 URL を持つ", () => {
    const entries = sitemap().filter((entry) => entry.url.endsWith("/entry/translated"));

    expect(entries.map((entry) => entry.url)).toEqual([
      "https://kano.codes/entry/translated",
      "https://kano.codes/en/entry/translated",
    ]);
    entries.forEach((entry) => {
      expect(entry.alternates?.languages).toEqual({
        en: "https://kano.codes/en/entry/translated",
        ja: "https://kano.codes/entry/translated",
        "x-default": "https://kano.codes/entry/translated",
      });
    });
  });

  test("英語版がない記事は日本語だけで、代替 URL を持たない", () => {
    const entries = sitemap().filter((entry) => entry.url.endsWith("/entry/published-with-detail"));

    expect(entries.map((entry) => entry.url)).toEqual(["https://kano.codes/entry/published-with-detail"]);
    expect(entries[0]?.alternates).toBeUndefined();
  });

  test("記事のURLが正しい形式で生成される", () => {
    const result = sitemap();
    const articleEntry = result.find((entry) =>
      entry.url.includes("published-with-detail"),
    );

    expect(articleEntry).toBeDefined();
    expect(articleEntry?.priority).toBe(0.7);
    expect(articleEntry?.changeFrequency).toBe("monthly");
  });
});
