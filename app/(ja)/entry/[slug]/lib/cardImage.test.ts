import { describe, expect, test } from "vitest";

import { createCardImageResolver } from "./cardImage";

const fetchOg = (url: string) => Promise.resolve(`${url}/og.png`);

describe("createCardImageResolver", () => {
  const resolve = createCardImageResolver(
    [
      { linkUrl: "https://example.connpass.com/event/1/", thumbnail: "/images/og/event.png" },
      { linkUrl: "https://zenn.dev/articles/a", thumbnail: "" },
    ],
    fetchOg,
  );

  test("実績に登録済みの URL は手元のサムネを返す", async () => {
    expect(await resolve("https://example.connpass.com/event/1/")).toBe("/images/og/event.png");
  });

  test("サムネ未設定の実績は og:image を取得する", async () => {
    expect(await resolve("https://zenn.dev/articles/a")).toBe("https://zenn.dev/articles/a/og.png");
  });

  test("実績にない URL は og:image を取得する", async () => {
    expect(await resolve("https://example.com")).toBe("https://example.com/og.png");
  });
});
