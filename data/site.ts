export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shufu-kaden.com",
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "主婦の家電と暮らし研究室",
  description:
    "主婦目線で家電・暮らしのサービスを比べるメディア。ウォーターサーバー・食材宅配から白物家電まで、忖度なしの比較と評価で失敗しない選び方をお届けします。",
  // E-E-A-T: 運営者情報
  operator: {
    name: "主婦の家電と暮らし研究室 編集部",
    profile:
      "家電販売・暮らし改善の実務経験をもとに、主婦の日々の暮らしをラクにする家電とサービスを忖度なしで比較・評価しています。",
    contactPath: "/contact"
  },
  // 「編集部評価」の★は、採点の根拠となる記録がないため表示しない（2026-12-03）。商品データの rating は消さずに残す。
  // 根拠を示せるようになったら true に戻す（lib/publication.ts がこの値を見て、掲載用の商品データから rating を外す）。
  showEditorialRating: false,
  // 掲載内容の方針（about・OG画像で使う文言）
  ratingPolicy: "掲載内容は、公式サイトなどで確認できた情報にもとづいています。"
};
