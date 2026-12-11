<!-- claude-projects-attribution: {"github_login":"tonkotsuboy"} -->
_Requested by **とんこつ** · [project thread](https://claude.ai/code/project/chan_01AesaREdqzqyiPqzokVmSqE?thread=cmsg_01AesaREdqzqyiPqzokVmSqEFFM3YvuYo1FJUGThs6DtoK)_

**Stack 1/8**（英語対応）· 前: なし（main の上） · 次: 2/8 ヘッダーとフッターの文言を辞書に移す

## Why
海外の人が登壇・記事・連絡先を英語で読めるようにします。日本語の URL はそのままにして、英語は `/en` の下に置きます。そのためには `<html lang>` を言語ごとに変える必要があります。この段では、その土台だけを入れます。画面の見た目は変わりません。

## What changed
- 日本語のページを route group `app/(ja)/` に移しました。URL は変わりません。
- `RootDocument` に、これまで `app/layout.tsx` が描いていた html と body をまとめました。`lang` を受け取ります。
- `app/i18n/` に辞書を置きました。`Lang` は辞書のキーから決まり、今は `"ja"` だけです。`Dictionary` は日本語の辞書の型です。
- root layout が今後 2 つになるため、どのルートにも合わない URL は `app/global-not-found.tsx` で 404 を出します。`experimental.globalNotFound` を有効にしました。

## Scope
- 入れたもの：ルーティングの構造、言語の型、辞書の読み込み。辞書の文言は skip link の 1 つだけです。
- 入れないもの：英語の辞書、`/en` のページ、文言の移動。これらは 2〜4 段目で入れます。

## Tradeoffs
- Next.js 公式の `app/[lang]` と proxy の rewrite は採りませんでした。ルートの日本語 URL を保つには、全リクエストで proxy が動きます。さらに `/ja/...` を閉じる手当ても要ります。route group なら、今と同じく全ページが静的なままです。
- 言語をまたぐ移動はフルロードになります。起きるのは言語を切り替えたときだけです。

## Blast Radius
- 全ページの root layout が変わります。CSS Modules と next/font のクラス名のハッシュが変わり、`error.module.css` が別の chunk に分かれました。描画結果は変わりません。
- 404 の出し方が `not-found.tsx` から `global-not-found.tsx` に変わります。`/entry/<存在しない slug>` も 404 のままです。

## Verification
- `/verify` の各段（tcm、velite、markuplint、test 70 件）、`eslint`、`stylelint`、`tsc --noEmit` が通りました。`pnpm lint` は main にも script がないため、eslint と stylelint を直接実行しました。
- `pnpm build` の route table は main と同じで、全ページが静的です。
- 変更の前後をヘッドレスの Chrome で撮り、画素で比べました（閾値 16/255）。10 枚中 9 枚は差分 0 です。トップのモバイルだけ 2,101 px 違い、すべて固定ヘッダーのぼかしの部分でした。main 同士で 2 回撮った場合も 2,695 px 違うので、揺らぎの範囲です。
- 前後のキャプチャ（左が main、右がこの PR）：
