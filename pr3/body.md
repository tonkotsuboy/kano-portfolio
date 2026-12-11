<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 3/8**（英語対応）· 前: {{PR2}}（2/8 ヘッダーとフッター） · 次: 4/8 英語の辞書と `/en`（作成後に追記）

## Why
次の段で `/en` の英語版を出すために、トップ、about、contact の文言を日本語のまま辞書に移します。英語版は、辞書と数行のルートファイルを足すだけで出せる形にします。見た目は変わりません。

## What changed
- ページの中身を `app/features/pages/` の `HomePage`、`AboutPage`、`ContactPage` に移しました。どれも `lang` を受け取ります。`app/(ja)/` のルートファイルは、metadata を持って `lang="ja"` で描くだけになりました。
- 辞書に `home`、`about`、`contact`、`pickup`、`articleGrid` を足しました。見出し、自己紹介の本文、写真の alt、検索とフィルターの文言、metadata の title と description が入っています。
- `ArticleGrid` は Client Component なので、自分の分の文言だけを `labels` で受け取ります。件数は `"{count} 件"` の形で持ち、`formatMessage` で埋めます。
- `PickupItem` は日本語の文言をやめ、ボタンの種類（`apply`、`details`、`read`）を持つようにしました。

## Scope
- 移さないもの：書名、出版社、インタビュー記事のタイトル、記事データ（`medium` の値を含む）、日付の書式（`ja-JP` のまま）。記事の英語版は 7 段目で扱います。

## Tradeoffs
- i18n ライブラリは入れませんでした。必要なのは文言の差し込みが 1 か所だけなので、小さな `formatMessage` で足ります。

## Blast Radius
- トップ、about、contact が対象です。CSS Modules を移したので、クラス名のハッシュが変わります。描画結果は変わりません。

## Verification
- `/verify` の各段（test は `formatMessage` の 3 件を足して 73 件）、`eslint`、`stylelint`、`tsc --noEmit` が通りました。`pnpm build` の route table は 2 段目と同じです。
- ページ 10 枚を 2 段目と画素で比べました。9 枚は差分 0、トップのモバイルは 2,101 px で、揺らぎの範囲に収まります。`<head>` の metadata も一致しました。
- ビルドしたトップで検索と絞り込みを操作し、件数、該当なしの表示、「検索をクリア」、書籍の絞り込みが 2 段目と同じに動くことを確かめました。
- Storybook のページ 3 件、Pickup、ArticleGrid 3 件を前後で撮り、差分はすべて揺らぎの範囲でした。
- 前後のキャプチャ（左が 2 段目、右がこの PR）：
