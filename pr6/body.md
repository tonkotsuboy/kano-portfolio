<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 6/8**（英語対応）· 前: #485（5/8 言語の切り替え） · 次: 7/8 記事・登壇の英語タイトル（作成後に追記）

## Why
英語版のページは検索エンジンから見ると、日本語版と無関係な別ページです。日英が同じページの言語違いだと伝え、英語で検索した人に英語版が出るようにします。

## What changed
- 各ページに canonical と hreflang（`ja` / `en` / `x-default`）を出します。`x-default` は日本語版に向けました。
- OGP の `og:locale`・`og:url`・`og:site_name` とタイトルを、ページの言語に合わせました。組み立ては `pageMetadata` にまとめ、6 つのページはこれを呼ぶだけです。
- JSON-LD の `WebSite` を言語ごとに出します。英語版は `inLanguage: en-US` と英語のサイト名・説明を持ち、`Person` は日英で共通です。
- sitemap に英語の 3 ページを足し、各 URL に日英の代替リンク（`xhtml:link`）を付けました。

## Scope
- 対象はトップ・自己紹介・連絡先の 3 ページです。記事の詳細ページは日本語だけなので hreflang を付けません。
- 画面の見た目は変えていません（`<head>` と sitemap だけ）。

## Tradeoffs
- 言語の自動判定やリダイレクトはしません。どちらの言語でも同じ URL が同じ内容を返すので、キャッシュと検索エンジンの扱いが単純です。

## Blast Radius
- 日本語ページの canonical は以前と同じ URL です（トップは末尾の `/` なし）。変わるのは hreflang・`og:locale`・`og:url` が増えることです。
- 不具合があっても検索の表示に関わるだけで、ページの表示や操作には影響しません。

## Verification
- `/verify` 相当（tcm、velite、ESLint、Stylelint、Markuplint、Vitest 82 件）、`tsc`、`next build` がすべて通りました。sitemap のテストに英語ページと代替 URL の確認を足しました。
- `next start` で `/`・`/about`・`/en`・`/en/contact`・`/entry/css_findy` の `<head>` を確認しました。`/en/about` の例です。

```html
<link rel="canonical" href="https://kano.codes/en/about"/>
<link rel="alternate" hrefLang="ja" href="https://kano.codes/about"/>
<link rel="alternate" hrefLang="en" href="https://kano.codes/en/about"/>
<link rel="alternate" hrefLang="x-default" href="https://kano.codes/about"/>
<meta property="og:url" content="https://kano.codes/en/about"/>
<meta property="og:locale" content="en_US"/>
```

- `/sitemap.xml` は日英 6 ページと記事 18 件を並べ、日英のページに代替リンクが付くことを確認しました。見た目は変わらないのでスクショはありません。

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01T6FD5SeAALWjKPrFcfArWw
