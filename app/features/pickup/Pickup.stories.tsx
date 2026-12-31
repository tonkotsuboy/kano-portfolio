import { Pickup } from "./Pickup";

import type { PickupItem } from "./PickupItem";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const SAMPLE_ITEMS: PickupItem[] = [
  {
    contentLang: "ja",
    cta: "details",
    date: "2026-05-25T00:00+09:00",
    external: false,
    href: "/entry/ts-code-recipe",
    isLogoLikeThumbnail: false,
    slug: "ts-code-recipe",
    thumbnail: "/images/og/ts-code-recipe.jpg",
    title: "『TypeScriptコードレシピ集』を執筆しました。TypeScript/JavaScript逆引き入門書",
  },
  {
    contentLang: "ja",
    cta: "read",
    date: "2026-05-20T00:00+09:00",
    external: true,
    href: "https://zenn.dev/ubie_dev/articles/modern-web-guidance",
    isLogoLikeThumbnail: true,
    slug: "modern-web-guidance",
    thumbnail: "/images/og/zenn-default.svg",
    title: "GoogleのModern Web Guidanceスキル登場。AIが古いCSS・JSを書く問題を解決する",
  },
  {
    contentLang: "ja",
    cta: "apply",
    date: "2026-06-03T21:00:00+09:00",
    external: true,
    href: "https://cssnite.doorkeeper.jp/events/197436",
    isLogoLikeThumbnail: false,
    slug: "cssnite-20260603",
    thumbnail: "/images/og/cssnite-20260603.png",
    title: "『TypeScriptコードレシピ集』で始める、2026年のTypeScript・JavaScript",
  },
];

const meta = {
  component: Pickup,
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
  },
  title: "Features/Pickup",
} satisfies Meta<typeof Pickup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "Pickup",
    headingId: "pickup-heading",
    items: SAMPLE_ITEMS,
    lang: "ja",
    title: "ピックアップ",
  },
};
