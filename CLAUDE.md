鹿野壮（@tonkotsuboy_com）のポートフォリオサイト kano.codes。

変更したら `pnpm check` を通すこと（CSS Module 型生成 → Velite → ESLint / Stylelint / Markuplint → 型チェック → Vitest）。

## デザイン

色・影・グラデーション・和文の折り返しなど機械的に判定できる規約は stylelint（`lint/kano-design.mjs`）が検査する。トークンは `app/styles/globals.css`。以下は lint で拾えない判断だけ。

- 雰囲気は Apple の Liquid Glass 風。静かで丁寧、情報密度は高め。派手な色面、3D 風アイコン、多色イラスト、反復パターン背景、本文以外の下線装飾は使わない
- `saturate()` 付きの強いガラス表現はヘッダー、ナビ、ThemeToggle などの chrome だけ。記事カードなど content 側の新しいカードは、既存の ArticleGrid のカード（`var(--glass-card-bg)` + `1px solid var(--glass-card-border)` + `var(--shadow-rest)`）を手本にする
- 黄色 `--liquid-primary` は背景、ボーダー、ホバー用。明るい背景の上の前景テキストは `--liquid-primary-accessible`、黄色背景の上の文字やアイコンは `--text-on-yellow` を使う（白は不可）
- 値を足す前に既存トークン（`--space-*` / `--radius-*` / `--shadow-*`）を使う
- アクティブ状態は背景色で区別し、影で深さを変えない
- 背景メッシュのオーブは 3 つまで
- タッチターゲットは主要アクションで 44×44px、高密度な pill やフィルターで 36×36px まで
- toggle 状態を持つボタンには `aria-pressed` を付ける
- 文言はです・ます調で短く。英字ラベルは大文字（WORKS / ABOUT）
- アイコンは lucide-react（汎用）と simple-icons（ブランド）だけ。独自アイコンは作らない
- 和文の本文は `line-height: 2`
