import { describe, expect, test } from "vitest";

import { localizedPath } from "./languages";

describe("localizedPath", () => {
  test("日本語のページはルート直下のパスのまま", () => {
    expect(localizedPath("ja", "/")).toBe("/");
    expect(localizedPath("ja", "/about")).toBe("/about");
    expect(localizedPath("ja", "/contact")).toBe("/contact");
  });
});
