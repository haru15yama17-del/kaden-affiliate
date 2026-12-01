// 期間限定キャンペーン情報。CampaignBanner が対象ページでのみ表示する。
// 期間外になったら getActiveCampaign が undefined を返し、コード修正なしで自動的に非表示になる。

export interface Campaign {
  slug: string; // 対象商品の slug（data/products.seed.json の slug と一致させる）。記事だけに出す欄は記事の slug（商品ページには出ない）
  title: string;
  points: string[]; // 特典の箇条書き
  startDate: string; // "YYYY-MM-DD"（Asia/Tokyo基準・当日を含む）
  endDate: string; // "YYYY-MM-DD"（Asia/Tokyo基準・当日を含む）
  campaignUrl: string; // 参考表示用の公式キャンペーンページURL（A8計測のため実際のリンク遷移には使わない）
  notes?: string[]; // 出典・注意書き（記事内の欄 ArticleSaleBox で表示）
}

export const campaigns: Campaign[] = [
  {
    slug: "frecious",
    title: "フレシャス『水1箱分無料キャンペーン』",
    points: [
      "初回の天然水1箱を無料プレゼント",
      "抽選でアラジントースター（4枚焼き）が当たる",
      "オリジナルグッズを全員プレゼント",
      "Slat+cafeはさらにUCCドリップポッド2箱の初回特典付き",
    ],
    startDate: "2026-07-13",
    endDate: "2026-07-20",
    campaignUrl: "https://www.frecious.jp/campaign/present/",
  },
  {
    // 記事 biganki-koukai だけに出す欄。商品slugではないので、比較・ランキング・商品レビューには出ない
    slug: "biganki-koukai",
    title: "トリア年間最大セールとクーポン",
    points: [
      "公式サイトで使えるクーポンコード【TRIAFAN】：全品【20%OFF】",
      "セット（バンドル）商品は、セール中15%OFF＋クーポン20%OFFで、最大32%OFF",
      "セール期間：ブラックフライデー 2026年11月13日〜12月7日（独身の日 10/31〜11/12 は終了しました）",
    ],
    startDate: "2026-11-13",
    endDate: "2026-12-07",
    campaignUrl: "https://www.trialaser.co.jp/collections/black-friday-laser-hair-removal-deals",
    notes: [
      "出典：トリア（広告主）がA8.netで案内している内容（確認日 2026-12-01）",
      "公式サイトのブラックフライデーセールのページ：https://www.trialaser.co.jp/collections/black-friday-laser-hair-removal-deals （確認日 2026-12-01。セールの案内は確認できましたが、クーポンコード・割引率・期間の記載は確認できませんでした）",
      "セール内容は変更・終了する場合があります。購入前に公式サイトで最新の条件をご確認ください。",
    ],
  },
];

function jstDateString(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** 現在時刻（JST基準）が期間内のキャンペーンだけを返す。 */
export function getActiveCampaign(slug: string, now: Date = new Date()): Campaign | undefined {
  const today = jstDateString(now);
  return campaigns.find((c) => c.slug === slug && today >= c.startDate && today <= c.endDate);
}
