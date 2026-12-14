import stylelint from "stylelint";

const {
  createPlugin,
  utils: { report, ruleMessages },
} = stylelint;

const LEGACY_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb)\(([^)]*)\)/gi;
const OKLCH = /\boklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)/gi;
const GRADIENT = /\b(?:repeating-)?(?:linear|radial|conic)-gradient\(\s*([^,]*)/gi;
const SHADOW_COLOR_LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|color|color-mix)\(|\boklch\((?!\s*from\s+var\()/i;
const CHROME_FILE = /\/features\/(?:layout|theme)\//;

const isWhiteOrBlack = (args) => {
  const channels = args
    .split(/[\s,/]+/)
    .filter(Boolean)
    .slice(0, 3);
  return channels.length === 3 && channels.every((c) => c === channels[0]) && (channels[0] === "0" || channels[0] === "255");
};

const rule = (name, message, check) => {
  const ruleName = `kano/${name}`;
  const messages = ruleMessages(ruleName, { rejected: message });
  const ruleFunction = (enabled) => (root, result) => {
    if (!enabled) {
      return;
    }
    check(root, (node, word) => report({ message: messages.rejected, node, result, ruleName, word }), result);
  };
  ruleFunction.ruleName = ruleName;
  ruleFunction.messages = messages;
  return createPlugin(ruleName, ruleFunction);
};

export default [
  rule(
    "oklch-only",
    "色相を持つ色は oklch() で書く。hex / rgb() / hsl() は白黒の透過 rgba(255,255,255,a) / rgba(0,0,0,a) だけ許可",
    (root, reject) => {
      root.walkDecls((decl) => {
        for (const match of decl.value.matchAll(LEGACY_COLOR)) {
          if (match[1] === undefined || !isWhiteOrBlack(match[1])) {
            reject(decl, match[0]);
          }
        }
      });
    },
  ),
  rule(
    "gradient-color-space",
    "グラデーションは補間色空間を明示する: linear-gradient(in oklch 90deg, ...)",
    (root, reject) => {
      root.walkDecls((decl) => {
        for (const match of decl.value.matchAll(GRADIENT)) {
          if (!/^in\s/.test(match[1] ?? "")) {
            reject(decl, match[0]);
          }
        }
      });
    },
  ),
  rule(
    "no-violet-hue",
    "H=280–340（バイオレット／ピンク／マゼンタ）の有彩色は使わない。無彩色（C < 0.03）だけ許可",
    (root, reject) => {
      root.walkDecls((decl) => {
        for (const match of decl.value.matchAll(OKLCH)) {
          const chroma = Number(match[2]);
          const hue = Number(match[3]);
          if (chroma >= 0.03 && hue >= 280 && hue <= 340) {
            reject(decl, match[0]);
          }
        }
      });
    },
  ),
  rule(
    "glow-focus-visible-only",
    "var(--glow-yellow) は :focus-visible のルールでだけ使う。静止状態は var(--shadow-rest)",
    (root, reject) => {
      root.walkDecls((decl) => {
        if (!decl.value.includes("--glow-yellow") || decl.prop.startsWith("--")) {
          return;
        }
        // セレクタリストは全部が :focus-visible のときだけ許可する（`.a:hover, .a:focus-visible` を通さない）
        const selectors = decl.parent?.selectors ?? [];
        if (selectors.length === 0 || !selectors.every((s) => s.includes(":focus-visible"))) {
          reject(decl, "--glow-yellow");
        }
      });
    },
  ),
  rule(
    "shadow-tokens",
    "box-shadow に色をベタ書きしない。var(--shadow-rest) / var(--shadow-elevated) / var(--glow-yellow) / var(--thumbnail-hairline) を使う（テーマ連動のため）",
    (root, reject) => {
      root.walkDecls(/^box-shadow$/i, (decl) => {
        if (SHADOW_COLOR_LITERAL.test(decl.value)) {
          reject(decl, decl.value);
        }
      });
    },
  ),
  rule(
    "saturate-chrome-only",
    "backdrop-filter の saturate() はヘッダー系 chrome（features/layout, features/theme）専用。カードは blur(12px) だけ",
    (root, reject) => {
      const file = root.source?.input.file ?? "";
      if (CHROME_FILE.test(file)) {
        return;
      }
      root.walkDecls(/^(?:-webkit-)?backdrop-filter$/i, (decl) => {
        if (/saturate\(/i.test(decl.value)) {
          reject(decl, "saturate(");
        }
      });
    },
  ),
];
