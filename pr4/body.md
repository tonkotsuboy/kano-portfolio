<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 4/8**（英語対応）· 前: #482（3/8 トップ・about・contact の文言） · 次: 5/8 言語の切り替え UI（作成後に追記）

## Why
海外の人が、登壇・記事・連絡先を英語で読めるようにします。この段で英語の辞書を足し、`/en`、`/en/about`、`/en/contact` に英語版を出します。日本語のページは変わりません。

## What changed
- `app/i18n/en.ts` を足しました。`satisfies Dictionary` で日本語と同じ形を強制するので、訳し漏れは型エラーになります。
- route group `app/(en)/en/` に root layout を置き、`<html lang="en">` で描きます。各ページは 3 段目の共通コンポーネントを `lang="en"` で描くだけです。
- `app/i18n/languages.ts` に、言語ごとの URL の接頭辞と Intl のロケールをまとめました。ヘッダーのリンクは `localizedPath` で言語の中にとどまります。
- 英語では日付を `Dec 12, 2026` の形にし、件数は `Intl.PluralRules` で `1 item` と `202 items` を出し分けます。
- エラー画面を `ErrorPage` にまとめ、両方の言語で使います。

## Scope
- hreflang、OGP、sitemap、構造化データの言語は 6 段目で扱います。この段では、英語ページの canonical を自分の `/en` の URL にしただけです。
- 記事と登壇のタイトル、書名、インタビュー記事のタイトル、記事の種類のフィルターは日本語のままです。記事まわりは 7 段目で扱います。
- `/en/` の下で合わない URL は、日本語の 404 になります。

## Tradeoffs
- 書名は原題のまま載せず、英訳した書名に「in Japanese」を添えました。英語の文の中に日本語の書名が入ると読みにくいためです。

## Blast Radius
- ヘッダー、Pickup、ArticleGrid は、日付と件数を言語から決めるようになりました。日本語の出力は変わりません。

## Verification
- `/verify` の各段（test 80 件）、`eslint`、`stylelint`、`tsc --noEmit` が通りました。`pnpm build` の route table には `/en`、`/en/about`、`/en/contact` が静的ページとして増え、ほかは変わりません。
- 日本語のページ 10 枚を 3 段目と画素で比べ、9 枚は差分 0、トップのモバイルは揺らぎの範囲（2,101 px）でした。
- 英語の 3 ページで `<html lang="en">`、`/en` へのリンク、ナビの選択状態、英語の日付と件数を確かめました。`/en/nope` は 404 です。
- 日本語と英語の対訳表：{{TABLE_LINK}}
- 英語版のキャプチャ（デスクトップのトップ、モバイルのトップ・about・contact）：
