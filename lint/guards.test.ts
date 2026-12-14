import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { Linter } from "eslint";
import react from "eslint-plugin-react";
import stylelint from "stylelint";
import tseslint from "typescript-eslint";
import { describe, expect, it } from "vitest";

import eslintConfig from "../eslint.config.mjs";

const lintCss = async (code: string, codeFilename = "app/features/posts/Card.module.css") => {
  const { results } = await stylelint.lint({ code, codeFilename, configFile: ".stylelintrc" });
  return (results[0]?.warnings ?? []).map((w) => w.rule);
};

describe("stylelint のデザインルール", () => {
  it.each([
    ["kano/oklch-only", ".a { color: #ffcc00; }"],
    ["kano/oklch-only", ".a { color: rgb(255 200 0); }"],
    ["kano/gradient-color-space", ".a { background: linear-gradient(90deg, red, blue); }"],
    ["kano/no-violet-hue", ".a { background: oklch(0.7 0.15 310); }"],
    ["kano/glow-focus-visible-only", ".a { box-shadow: var(--glow-yellow); }"],
    ["kano/glow-focus-visible-only", ".a:hover, .a:focus-visible { box-shadow: var(--glow-yellow); }"],
    ["kano/shadow-tokens", ".a { box-shadow: 0 4px 12px oklch(0.787 0.158 79 / 0.3); }"],
    ["kano/shadow-tokens", ".a { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9); }"],
    ["kano/shadow-tokens", ".a { box-shadow: 0 0 0 4px color-mix(in oklch, var(--liquid-primary) 20%, transparent); }"],
    ["kano/saturate-chrome-only", ".a { backdrop-filter: blur(12px) saturate(180%); }"],
    ["declaration-property-value-disallowed-list", ".a { text-wrap: balance; }"],
    ["media-feature-name-value-allowed-list", "@media (prefers-reduced-motion: reduce) { .a { color: red; } }"],
    ["selector-class-pattern", ".card-title { color: red; }"],
  ])("%s が違反を検出する: %s", async (rule, code) => {
    expect(await lintCss(code)).toContain(rule);
  });

  it.each([
    ".a { color: oklch(0.787 0.158 79); }",
    ".a { background: rgb(255 255 255 / 0.5); }",
    ".a { background: linear-gradient(in oklch 90deg, red, blue); }",
    ".a { color: oklch(0.704 0.005 286); }",
    ".a:focus-visible { box-shadow: var(--glow-yellow); }",
    ".a { box-shadow: var(--shadow-rest), inset 0 0 0 1px var(--thumbnail-hairline); }",
    ".a { box-shadow: 0 0 0 4px oklch(from var(--liquid-primary) l c h / 0.18); }",
    "@media (prefers-reduced-motion: no-preference) { .a { color: red; } }",
  ])("正しい書き方は通す: %s", async (code) => {
    expect(await lintCss(code)).toEqual([]);
  });

  it("saturate() はヘッダー系 chrome では許可する", async () => {
    expect(
      await lintCss(".a { backdrop-filter: blur(24px) saturate(180%); }", "app/features/layout/Header/Header.module.css"),
    ).toEqual([]);
  });
});

const projectRules = eslintConfig.find((c) => c.rules?.["no-restricted-syntax"])?.rules ?? {};
const linter = new Linter({ configType: "flat" });
const lintTsx = (code: string) =>
  linter
    .verify(
      code,
      [
        {
          files: ["**/*.tsx"],
          languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
          plugins: { react },
          rules: {
            "no-restricted-imports": projectRules["no-restricted-imports"],
            "no-restricted-syntax": projectRules["no-restricted-syntax"],
            "react/button-has-type": projectRules["react/button-has-type"],
          },
        },
      ],
      "app/Probe.tsx",
    )
    .map((m) => m.ruleId);

describe("ESLint のプロジェクトルール", () => {
  it.each([
    ["no-restricted-syntax", `export const A = () => <a href="https://x.com" target="_blank" rel="noreferrer">X</a>;`],
    ["no-restricted-syntax", `export const A = () => <a href="https://x.com" target="_blank" rel="noopener">X</a>;`],
    ["no-restricted-syntax", `export const A = () => <p>新着 🎉</p>;`],
    ["no-restricted-imports", `import { usePathname } from "next/navigation"; export const p = usePathname;`],
    ["react/button-has-type", `export const A = () => <button onClick={() => {}}>OK</button>;`],
  ])("%s が違反を検出する", (rule, code) => {
    expect(lintTsx(code)).toContain(rule);
  });

  it("正しい書き方は通す", () => {
    expect(
      lintTsx(`import { useRouter } from "next/navigation"; export const r = useRouter;
export const A = () => <><a href="https://x.com" target="_blank">X</a><button type="button">OK</button><p>© 2026 Kano™ ®</p></>;`),
    ).toEqual([]);
  });
});

// 評価で、候補がコードコメントの「DESIGN.md §7」などをそのまま書き写すことが繰り返し起きた。
// 文書は削除したので、参照が残ると読み手を存在しないファイルへ誘導する
describe("削除した文書への参照", () => {
  const listFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? listFiles(join(dir, entry.name)) : [join(dir, entry.name)],
    );

  it("app/ と lint/ と設定ファイルに DESIGN.md や .claude/rules への参照がない", () => {
    const files = [...listFiles("app"), ...listFiles("lint"), "next.config.js", "README.md"].filter(
      (file) => /\.(?:css|md|mjs|js|ts|tsx)$/.test(file) && !file.endsWith("guards.test.ts"),
    );
    const offenders = files.filter((file) =>
      /DESIGN\.md|\.claude\/(?:rules|skills)/.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });
});
