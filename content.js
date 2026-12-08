/* ==========================================================
   FantaStick サイト設定ファイル
   ----------------------------------------------------------
   毎年更新が必要な情報は、すべてこの1ファイルにまとめてあります。
   HTML/CSSを直接触らなくても、この中の "" や数値を書き換えて
   保存するだけで、サイトの表示が自動的に変わります。

   基本ルール：
   - confirmed（確定）を true にすると、「要確定」バッジが消えます。
     日程・会場・タイムテーブルが決まったら true に変えてください。
   - フォームのURLは、空文字 "" のままだとボタンが
     「準備中」の非活性表示のままになります。URLを入れると
     自動でリンクが有効になります。
   - 文字列は必ず "（半角ダブルクォート）で囲んでください。
   - 各項目の末尾に , （カンマ）を忘れないでください。
   ========================================================== */

const SITE_CONTENT = {

  // ---- 開催日 ----
  eventDate: "2027年2月27日（土）",
  eventDateConfirmed: true,   // 決まったら true に

  // ---- 今年の会場（決まるまでは空のままでOK）----
  venue: {
    confirmed: true,          // 今年の会場が決まったら true に
    name: "かながわアートホール",
    address: "〒240-0017　横浜市保土ケ谷区花見台4番2号（県立保土ケ谷公園内）",
    access: [
      "相鉄線「星川駅」より徒歩20分",
      "市営バス「明神台」下車 徒歩3分"
    ]
  },

  // ---- 前回の実績（会場が未確定の間、参考情報として表示されます）----
  lastYear: {
    name: "かながわアートホール",
    address: "〒240-0017　横浜市保土ケ谷区花見台4番2号（県立保土ケ谷公園内）",
    access: [
      "相鉄線「星川駅」より徒歩20分",
      "市営バス「明神台」下車 徒歩3分"
    ],
    // 前回大会のダイジェスト動画（YouTubeの埋め込み用URL）
    // 新しい年の動画ができたら、このURLを差し替えてください
    highlightVideoUrl: "https://www.youtube.com/embed/fUqUXEWFuS0"
  },

  // ---- 参加費（去年と同額なら変更不要）----
  tickets: {
    generalAdvance: 1000,   // イベント参加：事前フォーム申し込み
    generalDoor: 1500,      // イベント参加：当日
    juniorEntry: 3000,      // SticKING ジュニア部門 出場料
    seniorEntry: 4000       // SticKING シニア・フリー部門 出場料
  },
  ticketFormUrl: "https://docs.google.com/forms/d/1BnvnNvY8ARONMXW4JUH20cIWFjmRhNRBeaf7ku_ckaM/viewform",   // イベント参加申込フォームのURL（空なら「準備中」表示）
  entryFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdTc5-ufuFD2SAOY4vGkDzmtj8G1j_hS2XzA6wNOscMt74pBg/viewform",    // SticKINGエントリーフォーム（二次抽選）のURL（空なら「準備中」表示）

  // ---- 当日タイムテーブル ----
  programConfirmed: false,   // タイムテーブルが決まったら true に（false の間は「準備中」表示で、下の programFlow は表示されません）
  programFlow: [
    "開場・受付",
    "開会",
    "SticKING ジュニア部門",
    "SticKING シニア部門",
    "フリーパフォーマンス",
    "結果発表・表彰式",
    "閉会"
  ],

  // ---- お知らせ・更新履歴 ----
  // 新しいお知らせは配列の先頭に追加してください（上から新しい順に表示されます）。
  // date は表示用の文字列で構いません。例: "2026年3月1日"
  news: [
    // { date: "2026年3月1日", text: "公式サイトを公開しました。" },
  ],

  // ---- 入場画面に表示する画像（画像のパス。空なら何も表示しません）----
  introImage: "images/intro-logo.png",   // 例: "images/intro.png"

  // ---- 協賛企業・団体（空のままなら「準備中」表示）----
  // name は必須。url（https://…）と logo（画像のURLまたはパス）は省略できます。
  sponsors: [
    // { name: "株式会社〇〇", url: "https://example.com", logo: "images/sponsor1.png" },
  ],

  // 協賛のお申し込み・ご相談フォームのURL（空なら「お問い合わせ」への案内のみ表示）
  sponsorFormUrl: "https://forms.gle/nW7GAbELQYGAGCnt7",

  // ---- お問い合わせフォームの送信先メールアドレス ----
  contactEmail: "juggling.fantastick@gmail.com",

  // ---- SNS ----
  snsUrl: "https://x.com/fantastickjug",
  snsHandle: "@fantastickjug"
};
