import "../../../styles/globals.css";

import clsx from "clsx";
import { Inter, Noto_Sans_JP } from "next/font/google";
import Script from "next/script";

import { PersonName, SiteUrl, TwitterId } from "../../../constants";
import { getDictionary } from "../../../i18n/dictionaries";
import { intlLocale, langs, localizedUrl } from "../../../i18n/languages";
import { WebVitals } from "../../analytics/WebVitals/WebVitals";
import { ServiceWorkerRegister } from "../../pwa/ServiceWorkerRegister";
import { ThemeProvider } from "../../theme/ThemeProvider/ThemeProvider";

import type { Lang } from "../../../i18n/dictionaries";
import type { FC, ReactNode } from "react";

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "900"],
});

const notoSansJP = Noto_Sans_JP({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  weight: ["300", "400", "500", "700"],
});

// Google ナレッジグラフに「鹿野壮」という人物エンティティを断定的に伝える構造化データ。
// Person（本体）と WebSite（サイト自体）を @graph で束ね、@id で相互参照させる。
// sameAs は別ドメインに散った同一人物のプロフィールを一本に束ねる線として最重要。
// 検証は Rich Results Test / Schema Markup Validator で行う。
const person = {
  "@id": `${SiteUrl}/#person`,
  "@type": "Person",
  alternateName: ["鹿野 壮", "かの たけし", "tonkotsuboy", "tonkotsuboy_com"],
  familyName: "鹿野",
  givenName: "壮",
  image: {
    "@type": "ImageObject",
    height: 1194,
    url: `${SiteUrl}/profile.jpg`,
    width: 1194,
  },
  jobTitle: "Staff Product Engineer",
  knowsAbout: [
    "CSS",
    "TypeScript",
    "JavaScript",
    "Webフロントエンド",
    "Web標準",
    "AIエージェント",
    "Claude Code",
  ],
  name: PersonName,
  sameAs: [
    `https://x.com/${TwitterId}`,
    "https://github.com/tonkotsuboy",
    "https://codepen.io/tonkotsuboy",
    "https://zenn.dev/tonkotsuboy_com",
    "https://qiita.com/tonkotsuboy_com",
    "https://speakerdeck.com/tonkotsuboy_com",
    "https://www.linkedin.com/in/tonkotsuboy/",
    "https://www.instagram.com/tonkotsuboy_com",
    "https://www.facebook.com/takeshikano",
    "https://note.com/tonkotsuboy_com",
    "https://techfeed.io/people/@tonkotsuboy_com",
    "https://youtrust.jp/users/tonkotsuboy_com",
    "https://67.org/ws/instructor/kano.html",
    "https://gihyo.jp/author/%E9%B9%BF%E9%87%8E%E5%A3%AE",
  ],
  url: SiteUrl,
  worksFor: {
    "@type": "Organization",
    name: "Ubie株式会社",
    url: "https://ubie.life",
  },
};

// WebSite は言語ごとに 1 つ。英語版は /en を URL に持つ別のサイトとして、同じ Person を publisher に指す。
const buildStructuredData = (lang: Lang) => {
  const { site } = getDictionary(lang);
  const url = localizedUrl(lang, "/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@id": `${url}/#website`,
        "@type": "WebSite",
        description: site.description,
        inLanguage: intlLocale(lang),
        name: site.title,
        publisher: { "@id": `${SiteUrl}/#person` },
        url,
      },
    ],
  };
};

// JSON-LD 文字列はモジュール読み込み時に言語ごと 1 度だけ生成する。SSR/SSG のたびに
// JSON.stringify + replace を再計算させない（XSS 対策として "<" を < にエスケープ）。
const structuredDataJson = Object.fromEntries(
  langs.map((lang) => [
    lang,
    JSON.stringify(buildStructuredData(lang)).replace(/</g, "\\u003c"),
  ]),
) as Record<Lang, string>;

type RootDocumentProps = {
  children: ReactNode;
  lang: Lang;
};

export const RootDocument: FC<RootDocumentProps> = ({ children, lang }) => {
  const dictionary = getDictionary(lang);

  return (
    <html lang={lang} className={clsx(inter.variable, notoSansJP.variable)} suppressHydrationWarning>
      <body>
        {/* 構造化データ（JSON-LD）。Next.js 公式推奨どおり <script> で出力する。
            文字列化はモジュールレベルで 1 度だけ行う（structuredDataJson 参照）。 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: structuredDataJson[lang],
          }}
        />
        {/* 描画前にテーマを確定させ FOUC を防ぐ。beforeInteractive で <head> 内に
            同期実行される。ThemeProvider（useEffect）より先に data-theme を設定。 */}
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <a href="#main-content" className="skip-nav">
          {dictionary.skipNav}
        </a>
        <ThemeProvider>{children}</ThemeProvider>
        <ServiceWorkerRegister />
        <WebVitals />
      </body>
    </html>
  );
};
