import { describe, expect, test } from "vitest";

import { localizedPath, otherLang } from "./languages";

describe("localizedPath", () => {
  test("日本語のページはルート直下のパスのまま", () => {
    expect(localizedPath("ja", "/")).toBe("/");
    expect(localizedPath("ja", "/about")).toBe("/about");
    expect(localizedPath("ja", "/contact")).toBe("/contact");
  });

  test("英語のページは /en の下に置き、トップは末尾のスラッシュを付けない", () => {
    expect(localizedPath("en", "/")).toBe("/en");
    expect(localizedPath("en", "/about")).toBe("/en/about");
    expect(localizedPath("en", "/contact")).toBe("/en/contact");
  });
});

describe("otherLang", () => {
  test("日本語と英語を入れ替える", () => {
    expect(otherLang("ja")).toBe("en");
    expect(otherLang("en")).toBe("ja");
  });
});
