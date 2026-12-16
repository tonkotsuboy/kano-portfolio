import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import noBarrelFiles from "eslint-plugin-no-barrel-files";
import perfectionist from "eslint-plugin-perfectionist";
import testingLibrary from "eslint-plugin-testing-library";
import vitest from "@vitest/eslint-plugin";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import nextPlugin from "@next/eslint-plugin-next";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stripConfigs = (plugin) => {
    const clone = { ...plugin };
    delete clone.configs;
    return clone;
};

const reactPlugin = stripConfigs(react);
const reactHooksPlugin = stripConfigs(reactHooks);

const nextCoreWebVitals = nextPlugin.configs?.["core-web-vitals"] ?? {};
if (nextCoreWebVitals.plugins?.["@next/next"]?.configs) {
    nextCoreWebVitals.plugins["@next/next"] = stripConfigs(nextCoreWebVitals.plugins["@next/next"]);
}

export default defineConfig([
    { ignores: [
        "app/@types",
        ".next/**/*",
        ".velite/**/*",
        "**/*.d.ts",
        ".storybook/**/*",
        "storybook-static/**/*",
        "public/**/*",
        "node-scripts/**/*",
        "next.config.js",
        "eslint.config.mjs",
        "check-unused-css.mjs",
        "lint/*.mjs",
        "postcss.config.mjs",
        ".claude/**/*",
    ] },
    js.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    testingLibrary.configs["flat/react"],
    vitest.configs.recommended,
    nextCoreWebVitals,
    {
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                project: path.resolve(__dirname, "./tsconfig.json"),
                tsconfigRootDir: __dirname,
            },
            ecmaVersion: "latest",
            sourceType: "module",
        },
        plugins: {
            import: importPlugin,
            "no-barrel-files": noBarrelFiles,
            perfectionist,
            react: reactPlugin,
            "react-hooks": reactHooksPlugin,
        },
        rules: {
            "array-bracket-spacing": ["error", "never"],
            "array-callback-return": "error",
            "arrow-spacing": "error",
            "comma-dangle": ["error", "always-multiline"],
            "comma-spacing": "error",
            "comma-style": ["error", "last"],
            curly: ["error", "all"],
            "eol-last": "error",
            "jsx-quotes": ["error", "prefer-double"],
            "func-call-spacing": ["error", "never"],
            indent: ["error", 2],
            "key-spacing": ["error", { beforeColon: false, afterColon: true }],
            "keyword-spacing": "error",
            "linebreak-style": ["error", "unix"],
            "lines-between-class-members": ["error", "always"],
            "max-depth": ["error", 4],
            "no-else-return": "error",
            "no-multi-spaces": "error",
            "no-param-reassign": "error",
            "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
            "no-prototype-builtins": "error",
            radix: ["error", "always"],
            quotes: ["error", "double", { avoidEscape: true, allowTemplateLiterals: true }],
            semi: ["error", "always"],
            "no-lonely-if": "error",
            "no-multiple-empty-lines": ["error", { max: 1, maxBOF: 0, maxEOF: 0 }],
            "no-tabs": "error",
            "no-trailing-spaces": ["error", { skipBlankLines: true }],
            "no-whitespace-before-property": "error",
            "object-curly-spacing": ["error", "always"],
            "semi-spacing": "error",
            "space-before-blocks": "error",
            "space-before-function-paren": ["error", { anonymous: "never", named: "never", asyncArrow: "always" }],
            "space-in-parens": ["error", "never"],
            "space-infix-ops": "error",
            "prefer-const": "error",
            "prefer-rest-params": "error",
            "prefer-spread": "error",
            "template-curly-spacing": ["error", "never"],
            "sort-imports": ["error", { ignoreCase: true, ignoreDeclarationSort: true }],
            "import/first": "error",
            "import/newline-after-import": "error",
            "import/no-useless-path-segments": "error",
            "import/no-extraneous-dependencies": "error",
            "import/order": ["error", {
                alphabetize: { order: "asc", caseInsensitive: true },
                groups: ["builtin", "external", "internal", "parent", "sibling", "index", "object", "type"],
                "newlines-between": "always",
            }],
            "no-barrel-files/no-barrel-files": "error",
            "perfectionist/sort-objects": ["error", { order: "asc", type: "natural", ignoreCase: true }],
            "perfectionist/sort-interfaces": ["error", { order: "asc", type: "natural", ignoreCase: true }],
            "perfectionist/sort-union-types": ["error", { order: "asc", type: "natural", ignoreCase: true }],
            "perfectionist/sort-enums": ["error", { order: "asc", type: "natural", ignoreCase: true }],
            // React best practices
            "react/self-closing-comp": "error",
            "react/jsx-boolean-value": "error",
            "react/jsx-no-useless-fragment": ["error", { allowExpressions: true }],
            "react-hooks/exhaustive-deps": "error",
            // TypeScript strict rules
            "@typescript-eslint/consistent-type-definitions": ["error", "type"],
            "@typescript-eslint/no-non-null-assertion": "error",
            // Code quality
            "no-console": ["error", { allow: ["error"] }],
            eqeqeq: ["error", "always", { null: "ignore" }],
            "object-shorthand": "error",
            "no-restricted-syntax": ["error", {
                selector: "JSXAttribute[name.name='className'] TemplateLiteral",
                message: "Use clsx() instead of template literals for className",
            }, {
                selector: "JSXAttribute[name.name='rel'] > Literal[value=/noopener|noreferrer/]",
                message: "外部リンクは target=\"_blank\" だけにする。noopener はブラウザが自動付与し、noreferrer は kano.codes 由来のリファラ計測を消す（機密 URL へのリンクだけは eslint-disable で理由を書いて例外にする）",
            }, {
                selector: "JSXText[value=/(?![©®™])\\p{Extended_Pictographic}/u]",
                message: "絵文字を UI 装飾に使わない。アイコンは lucide-react / simple-icons を使う",
            }],
            "no-restricted-imports": ["error", {
                paths: [{
                    importNames: ["usePathname"],
                    message: "アクティブなナビ判定は Server Component で確定させ、<Header currentPath> で渡す（usePathname は SSG/ISR で null になり pill が消える）",
                    name: "next/navigation",
                }],
            }],
            "react/button-has-type": "error",
        },
    },
]);
