import type { Dictionary, Lang } from "../../i18n/dictionaries";

/**
 * Pickup / Upcoming セクションのカード1枚を表す正規化型。
 * 登壇（外部の参加申し込みリンク）と書籍（内部の詳細ページ）を
 * 同じカード実装で描画できるよう、リンク先・遷移種別・CTA の種類を吸収する（CTA の文言は辞書から引く）。
 */
export type PickupItem = {
  /** リンク先の中身の言語 */
  contentLang: Lang;
  cta: keyof Dictionary["pickup"]["cta"];
  date: string;
  external: boolean;
  href: string;
  isLogoLikeThumbnail: boolean;
  slug: string;
  thumbnail: string;
  title: string;
};
