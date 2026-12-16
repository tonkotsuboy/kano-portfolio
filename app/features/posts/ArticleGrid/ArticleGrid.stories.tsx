import { expect, screen } from "storybook/test";
import { Temporal } from "temporal-polyfill-lite";

import { getDictionary } from "../../../i18n/dictionaries";

import { ArticleGrid } from "./ArticleGrid";

import type { Post } from "@/.velite";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const BASE_DATE = Temporal.ZonedDateTime.from({
  day: 28,
  month: 5,
  timeZone: "UTC",
  year: 2025,
});

const generatePosts = (count: number): Post[] =>
  Array.from({ length: count }, (_, i) => ({
    body: "",
    categories: [],
    date: BASE_DATE.subtract({ days: i }).toInstant().toString(),
    hasDetail: true,
    medium: ["Zenn", "Qiita", ""][i % 3] ?? "",
    permalink: `/entry/post-${String(i + 1)}`,
    published: true,
    slug: `post-${String(i + 1)}`,
    tags: [
      ["Next.js", "TypeScript"],
      ["React", "CSS"],
      ["JavaScript", "Node.js"],
    ][i % 3] ?? [],
    thumbnail: "",
    title: `サンプル記事タイトル ${String(i + 1)} - テスト用のダミー記事です`,
  }));

const meta = {
  args: {
    labels: getDictionary("ja").articleGrid,
    lang: "ja",
  },
  component: ArticleGrid,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/",
        searchParams: new URLSearchParams(),
      },
    },
  },
  title: "Features/ArticleGrid",
} satisfies Meta<typeof ArticleGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    posts: generatePosts(15),
  },
};

export const FewArticles: Story = {
  args: {
    posts: generatePosts(3),
  },
};

export const Empty: Story = {
  args: {
    posts: [],
  },
};

export const FilterByTag: Story = {
  args: {
    posts: generatePosts(9),
  },
  name: "タグで絞り込む",
  play: async ({ step, userEvent }) => {
    await step("最初は9件すべてが並ぶ", async () => {
      await expect(screen.getAllByRole("listitem")).toHaveLength(9);
    });

    await step("タグに記事の件数が出る", async () => {
      await expect(screen.getByRole("button", { name: "すべて 9" })).toBeVisible();
      await expect(screen.getByRole("button", { name: "Zenn 3" })).toBeVisible();
    });

    await step("Zennのタグを押す", async () => {
      await userEvent.click(screen.getByRole("button", { name: "Zenn 3" }));
    });

    await step("Zennの記事だけが残る", async () => {
      await expect(screen.getByRole("button", { name: "Zenn 3" })).toHaveAttribute("aria-pressed", "true");
      await expect(screen.getAllByRole("listitem")).toHaveLength(3);
      await expect(screen.getByText("3 件")).toBeVisible();
    });
  },
};
