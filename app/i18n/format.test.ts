import { describe, expect, test } from "vitest";

import { formatCount, formatDate, formatMessage } from "./format";

describe("formatMessage", () => {
  test("プレースホルダーを値で置き換える", () => {
    expect(formatMessage("{count} 件", { count: 12 })).toBe("12 件");
  });

  test("同じプレースホルダーが複数あればすべて置き換える", () => {
    expect(formatMessage("{a} / {b} / {a}", { a: "x", b: 0 })).toBe("x / 0 / x");
  });

  test("値のないプレースホルダーはそのまま残す", () => {
    expect(formatMessage("{count} of {total}", { count: 3 })).toBe("3 of {total}");
  });
});

describe("formatCount", () => {
  const resultCount = { one: "{count} 件", other: "{count} 件" };

  test("日本語は単複を区別せず件数を埋め込む", () => {
    expect(formatCount("ja", resultCount, 1)).toBe("1 件");
    expect(formatCount("ja", resultCount, 202)).toBe("202 件");
  });

  test("英語は 1 件だけ単数形、0 件と 2 件以上は複数形", () => {
    const messages = { one: "{count} item", other: "{count} items" };
    expect(formatCount("en", messages, 0)).toBe("0 items");
    expect(formatCount("en", messages, 1)).toBe("1 item");
    expect(formatCount("en", messages, 2)).toBe("2 items");
    expect(formatCount("en", messages, 202)).toBe("202 items");
  });
});

describe("formatDate", () => {
  test("日本語は東京の暦日で年月日を書く", () => {
    expect(formatDate("ja", "2026-12-12T00:00:00.000Z")).toBe("2026年12月12日");
  });

  test("UTC では前日でも東京で日付が変わっていれば翌日になる", () => {
    expect(formatDate("ja", "2025-01-05T15:30:00.000Z")).toBe("2025年1月6日");
  });

  test("英語は短い月名で月・日・年の順に書く", () => {
    expect(formatDate("en", "2026-12-12T00:00:00.000Z")).toBe("Dec 12, 2026");
    expect(formatDate("en", "2025-01-05T15:30:00.000Z")).toBe("Jan 6, 2025");
  });
});
