<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 7/8**（英語対応）· 前: #486（6/8 SEO） · 次: 8/8 言語ごとの RSS（作成後に追記）

## Why
英語版のトップは見出しこそ英語ですが、記事・登壇・書籍のカードは日本語のタイトルのままで、海外の人には何の発信か分かりません。タイトルと種別を英語で出し、リンク先が日本語であることも先に伝えます。

## What changed
- Velite の posts と pickup に任意の `titleEn` を足し、206 件すべてに英語のタイトルを書きました。直訳ではなく、英語の見出しとして自然な形にしています。
- `localizeTitle` で、英語のページだけタイトルを `titleEn` に差し替えます。差し替えは `HomePage` で一度だけ行い、カードの部品はタイトルの言語を知りません。
- 「執筆記事」「登壇」などの種別とタグは、値は日本語のまま、表示だけ辞書の `tagLabels` で英語にします。英語のページでは英語の種別名でも検索できます。
- 英語のページのカードには、日付の横に「Japanese」の印を出します（Lucide の `Languages`）。

## Scope
- 本文（`hasDetail` の詳細ページ）とリンク先の外部記事は訳しません。
- 訳語表は長いので、コメントに分けました（下のリンク）。

## Tradeoffs
- `titleEn` は必須にしていません。新しい記事で書き忘れても、英語のページに日本語のタイトルが出るだけで、ビルドは落ちません。

## Blast Radius
- 日本語のページは見た目も挙動も変わりません。カードの日付行を flex で包み直したので、そこに不具合があればカードの日付に出ます。

## Verification
- `/verify` 相当（tcm、velite、ESLint、Stylelint、Markuplint、Vitest 85 件）、`tsc`、knip（main と同じ指摘のみ）、`next build` が通りました。
- 日本語の `/` と `/about` を 5 段目と画素で比べ、デスクトップ・モバイルとも差分 0 でした。
- Playwright で `/en` を操作しました。「Talks」で 62 件（日本語の「登壇」と同じ）、「books」の検索で 7 件に絞れます。
- 訳語表: （作成後にコメントへのリンクを追記）
- 英語版のトップ（デスクトップ）と、WORKS のカード（モバイル）です。
