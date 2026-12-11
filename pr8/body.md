<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 8/8**（英語対応）· 前: #487（7/8 記事・登壇の英語タイトル） · 次: なし（最後の段）

## Why
英語版を RSS で追いたい人に、英語のタイトルが並ぶフィードを渡します。あわせて、RSS リーダーがページからフィードを見つけられない状態を直します。

## What changed
- 英語のフィード `/en/feed.xml` を足しました。項目は日本語版と同じ 50 件で、タイトルは 7 段目の `titleEn`、チャンネル名・説明・`<language>` は英語です。
- フィードの組み立てを `feedResponse(lang)` にまとめ、`/feed.xml` と `/en/feed.xml` はこれを呼ぶだけです。
- RSS の自動検出リンク（`<link rel="alternate" type="application/rss+xml">`）を各ページに出します。page の `alternates` が layout のものを丸ごと置き換えるため、main でも 404 ページにしか出ていませんでした。
- フッターの RSS アイコンは、ページの言語のフィードへ向けます。

## Scope
- 記事の詳細ページも日本語のフィードを指すようにしました。フィードの項目のリンク先は日本語のままです。

## Tradeoffs
- 英語のフィードの項目は日本語の記事へのリンクです。英語の本文はないので、英語で出せるのはタイトルまでです。

## Blast Radius
- 日本語の `/feed.xml` は中身が変わりません。変わるのは各ページの `<head>` に自動検出リンクが 1 行増えることです。

## Verification
- `/verify` 相当（tcm、velite、ESLint、Stylelint、Markuplint、Vitest 85 件）、`tsc`、knip（main と同じ指摘のみ）、`next build` が通りました。
- ビルドした `/feed.xml` を 7 段目のものと `cmp` で比べ、1 バイトも違わないことを確かめました。
- `/en/feed.xml` は XML として読めて、50 件の英語タイトルが並びます。
- 自動検出リンクは `/`・`/about`・`/entry/css_findy` が `/feed.xml`、`/en`・`/en/about` が `/en/feed.xml` を指します。画面の変化はないのでスクショはありません。
