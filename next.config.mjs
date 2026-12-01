/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // 商品画像を外部CDN/ECの公式画像URLで使う場合はここに許可ドメインを追加
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ]
  },
  async redirects() {
    // A8提携否認済みの食材宅配3社（パルシステム・コープデリ・オイシックス）が絡む
    // 比較ページは内部リンクから除外済み（lib/links.ts のゲート）。
    // 2026-06-05〜07-08に生成されていた旧URLをカテゴリページへ308リダイレクト。
    const retiredFoodDeliveryCompareSlugs = [
      "coopdeli-vs-oisix",
      "coopdeli-vs-palsystem",
      "coopdeli-vs-yoshikei",
      "oisix-vs-palsystem",
      "oisix-vs-yoshikei",
      "palsystem-vs-seikatsu-club",
    ];
    const retiredFan = "iris-dcf-jm151t-fan";
    const replacement = "iris-woozoo-stf-dc15tec";
    const fanRedirects = [{source:`/reviews/${retiredFan}`,destination:`/reviews/${replacement}`,permanent:true}];
    for (const partner of ["balmuda-egf1800-fan","balmuda-egf3400-cirq",replacement]) {
      for (const pair of [[retiredFan,partner],[partner,retiredFan]]) fanRedirects.push({source:`/compare/${pair.join("-vs-")}`,destination:partner===replacement?`/reviews/${replacement}`:`/compare/${[partner,replacement].sort().join("-vs-")}`,permanent:true});
    }
    const productRedirects = [
      {source: "/reviews/panasonic-nr-b14fw-fridge", destination: "/reviews/panasonic-nr-b16c3-fridge", permanent: true},
      {source: "/reviews/lenovo-ideapad-slim5i-gen9", destination: "/reviews/lenovo-ideapad-slim3-83ka006vjp", permanent: true},
    ];
    // 比較対象の見直し（2026-11-01）で作らなくなった比較ページの転送（permanent: true = 308）。
    // 両方の商品を扱う比較記事があればその記事へ、同じ種類の商品どうしならカテゴリへ送る
    const retiredComparisons = {
      "/reviews/biganki-koukai": ["rede-suhada-fm01a-vs-tria-frx-beautydevice"],
      "/reviews/hairdryer-koukai": [
        "brighte-shower-dryer-vs-kinujo-kh301-dryer",
        "brighte-shower-dryer-vs-panasonic-eh-na0k-dryer",
        "brighte-shower-dryer-vs-rede-hairdryplus-dr02a",
        "brighte-shower-dryer-vs-refa-beautech-dryer-splus",
        "kinujo-kh301-dryer-vs-panasonic-eh-na0k-dryer",
        "panasonic-eh-na0k-dryer-vs-rede-hairdryplus-dr02a",
        "panasonic-eh-na0k-dryer-vs-refa-beautech-dryer-splus",
      ],
      "/category/aircon": [
        "daikin-s223ates-aircon-vs-mitsubishi-msz-zw5625s-aircon",
        "daikin-s223ates-aircon-vs-panasonic-cs-635dex2-aircon",
      ],
      "/category/washer": [
        "iris-flk842-washer-vs-panasonic-na-lx129d-washer",
        "nitori-nd60ul1-washer-vs-panasonic-na-lx129d-washer",
      ],
      "/category/vacuum": ["irobot-roomba-j9plus-vs-makita-cl108fdshw-cleaner"],
      "/reviews/waterserver-koukai": ["aquaclara-vs-premium-water"],
      "/category/water-server": ["aquaclara-vs-cosmo-water"],
    };
    const comparisonRedirects = Object.entries(retiredComparisons).flatMap(([destination, slugs]) =>
      slugs.map((slug) => ({ source: `/compare/${slug}`, destination, permanent: true }))
    );
    return [...comparisonRedirects, ...productRedirects, ...fanRedirects, ...retiredFoodDeliveryCompareSlugs.map((slug) => ({
      source: `/compare/${slug}`,
      destination: "/category/food-delivery",
      permanent: true,
    }))];
  }
};
export default nextConfig;
