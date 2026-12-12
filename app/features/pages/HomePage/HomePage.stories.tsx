import { HomePage } from "./HomePage";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  args: { lang: "ja" },
  component: HomePage,
  parameters: { layout: "fullscreen" },
  title: "Pages/Home",
} satisfies Meta<typeof HomePage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const English: Story = {
  args: { lang: "en" },
};
