## 日本語と英語の対訳表（4/8）

`app/i18n/ja.ts` と `app/i18n/en.ts` から、スクリプトで書き出した全キーです。

直訳を避けたところ：
- `about.bio.*`：日本語は主語を省いた体言止めです。英語は三人称の文にし、「〜を担う」「〜を務める」を led や was に言い換えました。
- `about.bio.2`：「Claude Code にタスクを丸投げするおじさんへと転生」は、冗談の調子を残して reincarnated as a middle-aged guy who throws every task at Claude Code としました。
- `about.bio.3`：書名は日本語の本なので、英訳した書名に「in Japanese」を添えました。出版社は Gijutsu-Hyoron と書きました。
- `home.heading`：「鹿野壮のポートフォリオ - WORKS」は、見出しとして読める Works by Takeshi Kano にしました（画面には出ない h1 です）。
- `home.upcoming.eyebrow`、`home.pickup.eyebrow`：Upcoming と Pickup は見出しと意味が重なるため、Speaking と Featured に変えました。
- `contact.lead`：「お気軽にお問い合わせください」は Feel free to reach out about ... と、用件を同じ文に入れました。
- `header.navLabel`：スクリーンリーダーが「navigation」を足して読むので、Main だけにしました。
- `themeToggle.*`：メニューの中で Theme と並ぶので、Light、Dark、System だけにしました。

英語ページに残る日本語（意図どおり）：記事と登壇のタイトル、書名、インタビュー記事のタイトル、記事の種類のフィルター（執筆記事、書籍など）。記事まわりは 7 段目で扱います。

| key | 日本語 | English |
|---|---|---|
| `about.bio.0` | Ubie株式会社のStaff Product Engineer。福岡県出身、現在は東京都日本橋を拠点に活動している。 | Takeshi Kano is a Staff Product Engineer at Ubie. Born in Fukuoka, he is now based in Nihonbashi, Tokyo. |
| `about.bio.1` | 九州大学芸術工学部音響設計学科を卒業後、ウェブ制作会社にてテックリードを務め、前職マネーフォワードでは開発部の副部長兼フロントエンドチームリーダーを担う。現在はUbie株式会社にて、フロントエンド開発、バックエンド開発、モバイルアプリ開発ド問わずフルスタックにプロダクト開発をしている。 | After studying acoustic design at Kyushu University's School of Design, he worked as a tech lead at a web agency. At his previous company, Money Forward, he was deputy head of the development department and led the frontend team. At Ubie he builds products across the whole stack: frontend, backend, and mobile apps. |
| `about.bio.2` | とくにTypeScript・CSSを軸としたWebプラットフォーム技術を好み、暇さえあればコードを書いている。近年はAIエージェントを中心とした開発をしており、2025年5月にはClaude Codeにタスクを丸投げするおじさんへと転生。 | He loves web platform technology, especially TypeScript and CSS, and writes code whenever he has a spare moment. Lately his work centers on AI agents, and in May 2025 he was reincarnated as a middle-aged guy who throws every task at Claude Code. |
| `about.bio.3` | 著書に『TypeScriptコードレシピ集』『JavaScript & TypeScript実力強化書』『JavaScriptコードレシピ集』（いずれも技術評論社）。これまでの登壇は50回を超え、CSS Niteベストセッションを受賞。単独でのイベントでは最大1,200名を集客。TechFeed Proプロダクトアドバイザー・公認エキスパートも務める。 | He has written three books in Japanese, all published by Gijutsu-Hyoron: TypeScript Code Recipes, JavaScript & TypeScript Skill-Up Guide, and JavaScript Code Recipes. He has given more than 50 talks, won a CSS Nite Best Session award, and drawn up to 1,200 people to a solo event. He is also a product advisor and certified expert for TechFeed Pro. |
| `about.bioHeading` | 鹿野 壮（かのたけし）とは | About Takeshi Kano |
| `about.description` | 鹿野壮（Takeshi Kano）のプロフィール。TypeScript・CSSを軸にプロダクト開発と執筆・登壇を行うStaff Product Engineer。著書・登壇・インタビュー情報を掲載。 | Profile of Takeshi Kano, a Staff Product Engineer who builds products, writes, and speaks with a focus on TypeScript and CSS. Includes his books, talks, and interviews. |
| `about.interviewsHeading` | インタビュー | Interviews |
| `about.name` | 鹿野 壮（たけし） | Takeshi Kano |
| `about.photoAlts.cssniteOsaka` | CSS Nite in Osaka vol.59 集合写真 | Group photo from CSS Nite in Osaka vol.59 |
| `about.photoAlts.fullThrottle` | Full Throttle but Safe イベントでの鹿野 壮 | Takeshi Kano at the Full Throttle but Safe event |
| `about.photoAlts.lectureHall` | 大規模勉強会で登壇中の様子 | Speaking at a large tech meetup |
| `about.photoAlts.profile` | 鹿野 壮の顔写真 | Portrait of Takeshi Kano |
| `about.photoAlts.speaking` | 登壇中の鹿野 壮 | Takeshi Kano giving a talk |
| `about.photoAlts.streaming` | 朝までマークアップに出演中の鹿野 壮 | Takeshi Kano on the livestream Asa made Markup |
| `about.publicationsHeading` | 著書 | Publications |
| `about.title` | 自己紹介 | About |
| `articleGrid.all` | すべて | All |
| `articleGrid.clearSearch` | 検索をクリア | Clear search |
| `articleGrid.empty` | 記事が見つかりませんでした。 | No results found. |
| `articleGrid.filterLabel` | 記事フィルター | Filter by tag |
| `articleGrid.resultCount.one` | {count} 件 | {count} item |
| `articleGrid.resultCount.other` | {count} 件 | {count} items |
| `articleGrid.searchAreaLabel` | 記事の検索とフィルター | Search and filter works |
| `articleGrid.searchLabel` | 記事を検索 | Search works |
| `articleGrid.searchPlaceholder` | 記事タイトル・タグで検索 | Search by title or tag |
| `articleGrid.title` | WORKS | WORKS |
| `contact.description` | 鹿野壮へのお問い合わせ。登壇・執筆・企業研修・アドバイザーなど、メール・X・LinkedInからお気軽にご連絡ください。 | Contact Takeshi Kano about speaking, writing, corporate training, or advisory work. Reach him by email, X, or LinkedIn. |
| `contact.lead` | 登壇・執筆・企業研修・アドバイザーなど、お気軽にお問い合わせください。 | Feel free to reach out about speaking, writing, corporate training, or advisory work. |
| `contact.title` | Contact | Contact |
| `error.description` | ページの読み込み中にエラーが発生しました。もう一度お試しください。 | This page failed to load. Please try again. |
| `error.retry` | もう一度試す | Try again |
| `error.title` | 問題が発生しました | Something went wrong |
| `footer.copyright` | © 2026 Takeshi Kano. All rights reserved. | © 2026 Takeshi Kano. All rights reserved. |
| `footer.socialLabel` | ソーシャルリンク | Social links |
| `header.avatarAlt` | Takeshi Kano | Takeshi Kano |
| `header.logoText` | 鹿野 壮 | Takeshi Kano |
| `header.nav.about` | ABOUT | ABOUT |
| `header.nav.contact` | CONTACT | CONTACT |
| `header.nav.works` | WORKS | WORKS |
| `header.navLabel` | メインナビゲーション | Main |
| `home.heading` | 鹿野壮のポートフォリオ - WORKS | Works by Takeshi Kano |
| `home.pickup.eyebrow` | Pickup | Featured |
| `home.pickup.title` | ピックアップ | Highlights |
| `home.title` | 鹿野壮 - CSS・TypeScript・Claude Codeが得意なエンジニア | Takeshi Kano - CSS, TypeScript, and Claude Code engineer |
| `home.upcoming.eyebrow` | Upcoming | Speaking |
| `home.upcoming.title` | 登壇予定 | Upcoming talks |
| `pickup.cta.apply` | 参加申し込み | Register |
| `pickup.cta.details` | 詳しく見る | See details |
| `pickup.cta.read` | 記事を読む | Read |
| `site.description` | Staff Product Engineer・鹿野壮のポートフォリオ。CSS・TypeScript・Claude Codeを活用したプロダクト開発、執筆、登壇情報を掲載。 | Portfolio of Takeshi Kano, Staff Product Engineer. Product development with CSS, TypeScript, and Claude Code, along with his writing and talks. |
| `site.title` | 鹿野壮 | Takeshi Kano |
| `skipNav` | メインコンテンツへスキップ | Skip to main content |
| `themeToggle.dark` | ダークテーマ | Dark |
| `themeToggle.light` | ライトテーマ | Light |
| `themeToggle.menuLabel` | テーマ選択 | Theme |
| `themeToggle.system` | システム | System |
| `themeToggle.toggleLabel` | テーマを切り替え | Change theme |
