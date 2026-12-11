<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 5/8**（英語対応）· 前: #484（4/8 英語の辞書と `/en`） · 次: 6/8 SEO（作成後に追記）

## Why
4 段目で英語版はできましたが、日本語のページから英語版へたどる道がありません。ヘッダーに言語の切り替えを置き、見ているページのもう一方の言語へ移れるようにします。

## What changed
- `LanguageSwitch` を足し、ヘッダーのテーマ切り替えの左に置きました。日本語のページでは「EN」、英語のページでは「日本語」と出ます。
- リンク名は切り替え先の言語で書き、`lang` と `hrefLang` を付けました。スクリーンリーダーは「English」を英語の発音で読みます。
- 記事ページのように、もう一方の言語に同じページがないときは、その言語のトップへ移ります。
- 幅 480px 以下では、ThemeToggle と同じ丸いアイコンボタンになります。ヘッダーに収めるため、左右の余白も 24px から 16px に詰めました。
- Storybook に英語版のストーリーを足しました：`Features/Header` の EnglishAboutActive、`Features/Footer` の English、`Pages/Home`、`Pages/About`、`Pages/Contact` の English。
- 自己紹介の「モバイルアプリ開発ド問わず」の誤字を「開発を問わず」に直しました。別のコミットにしてあります。

## Tradeoffs
- 国旗のアイコンは使いませんでした。国旗は国を表し、言語を表さないためです。Lucide の `Languages` アイコンにしました。

## Blast Radius
- 全ページのヘッダーが対象です。480px 以下のヘッダーの左右の余白が変わります。

## Verification
- `/verify` の各段（test 81 件）、`eslint`、`stylelint`、`tsc --noEmit`、`pnpm build`、`pnpm build-storybook` が通りました。
- 切り替えのリンク先を確かめました：`/` から `/en`、`/about` から `/en/about`、`/en/contact` から `/contact`、`/entry/css_findy` から `/en`。
- 4 段目と画素で比べ、変わったのはヘッダーの範囲だけでした。about だけは誤字の修正で本文も変わります。
- 390px 幅で、日本語と英語のどちらのヘッダーも 1 行に収まることを確かめました。
- キャプチャ（Storybook の Header、日本語と英語。390px のヘッダー、日本語と英語）：
