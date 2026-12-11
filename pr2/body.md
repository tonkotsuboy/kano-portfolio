<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 2/8**（英語対応）· 前: #480（1/8 土台） · 次: {{PR3}}（3/8 トップ・about・contact の文言）

## Why
英語版でヘッダーとフッターを英語にするには、文言がコードに直書きされていては困ります。この段では、ヘッダーとフッターの文言を日本語のまま辞書に移します。見た目は変わりません。

## What changed
- `Header` と `Footer` が `lang` を受け取り、`getDictionary(lang)` から文言を読みます。呼び出し元はすべて `lang="ja"` を渡します。
- 辞書 `app/i18n/ja.ts` に `header`、`themeToggle`、`footer` を足しました。ナビの表示名、aria-label、ロゴの文字、alt、コピーライトが入っています。
- `ThemeToggle` は Client Component なので、辞書は読ませずに、必要な文言だけを `labels` で受け取ります。

## Scope
- 移したもの：人が読む文言と、支援技術に渡す文言。
- 移さないもの：X、GitHub、LinkedIn、RSS といったブランド名と URL。リンク先の `href` もこの段では変えません。

## Tradeoffs
- `ThemeToggle` に辞書をまるごと import させる案は採りませんでした。言語が増えるたびに、全言語の辞書がクライアントの JS に載るためです。

## Blast Radius
- ヘッダーとフッターを使う全ページ（トップ、about、contact、記事、404、エラー）が対象です。
- RSC の payload に `ThemeToggle` の `labels` が入り、1 ページあたり約 280 バイト増えます。

## Verification
- `/verify` の各段（tcm、velite、markuplint、test 70 件）、`eslint`、`stylelint`、`tsc --noEmit` が通りました。`pnpm build` の route table は 1 段目と同じです。
- ページ 10 枚を 1 段目と画素で比べました。9 枚は差分 0、トップのモバイルは 594 px で、揺らぎの範囲（main 同士で 2,695 px）に収まります。
- Storybook の Header 3 件、Footer、ThemeToggle を前後で撮り、5 件とも差分 0 でした。表示テキストと aria 属性も DOM で比べ、すべて一致しました。
- 前後のキャプチャ（左が 1 段目、右がこの PR）：
