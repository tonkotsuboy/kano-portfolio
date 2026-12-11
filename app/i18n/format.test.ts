import { describe, expect, test } from "vitest";

import { formatMessage } from "./format";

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
