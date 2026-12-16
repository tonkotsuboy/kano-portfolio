import { createLucideIcon } from "lucide-react";

// lucide-react 1.0 でブランドアイコンが削除され、Simple Icons にも LinkedIn / CodePen は収録されていない。
// 見た目を変えないよう、lucide-react 0.556.0 の定義（ISC License）をそのまま移植している。

export const Linkedin = createLucideIcon({
  name: "linkedin",
  node: [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { height: "12", key: "mk3on5", width: "4", x: "2", y: "9" }],
    ["circle", { cx: "4", cy: "4", key: "bt5ra8", r: "2" }],
  ],
});

export const Codepen = createLucideIcon({
  name: "codepen",
  node: [
    [
      "polygon",
      { key: "srzb37", points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" },
    ],
    ["line", { key: "1t73f2", x1: "12", x2: "12", y1: "22", y2: "15.5" }],
    ["polyline", { key: "ajlxae", points: "22 8.5 12 15.5 2 8.5" }],
    ["polyline", { key: "susrui", points: "2 15.5 12 8.5 22 15.5" }],
    ["line", { key: "2cldga", x1: "12", x2: "12", y1: "2", y2: "8.5" }],
  ],
});
