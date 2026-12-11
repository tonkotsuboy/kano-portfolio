import { describe, expect, test } from "vitest";

import { localizeTitle } from "./content";

describe("localizeTitle", () => {
  test("英語では英語のタイトルを出す", () => {
    expect(localizeTitle({ title: "登壇", titleEn: "Talk" }, "en").title).toBe("Talk");
  });

  test("日本語では日本語のタイトルを出す", () => {
    expect(localizeTitle({ title: "登壇", titleEn: "Talk" }, "ja").title).toBe("登壇");
  });

  test("英語訳がなければ日本語のタイトルのまま", () => {
    expect(localizeTitle({ title: "登壇" }, "en").title).toBe("登壇");
  });
});
