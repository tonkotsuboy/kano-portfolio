import { ContactPage } from "./ContactPage";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  args: { lang: "ja" },
  component: ContactPage,
  parameters: { layout: "fullscreen" },
  title: "Pages/Contact",
} satisfies Meta<typeof ContactPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const English: Story = {
  args: { lang: "en" },
};
