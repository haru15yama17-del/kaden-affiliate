export interface Article {
  slug: string;
  title: string;
  category: string;
  description: string;
}

export const articles: Article[] = [
  {
    slug: "hotcook-koukai",
    title: "ホットクックで後悔しない？型番別の選び方",
    category: "cooking",
    description: "KN-HW24H/16H/10Gの3型番を比較し、後悔しやすい5つのポイントを主婦目線で解説",
  },
  {
    slug: "atsuryokunabe-koukai",
    title: "電気圧力鍋とホットクックを徹底比較",
    category: "cooking",
    description: "アイリスオーヤマ KPC-MA4の弱点と、ホットクックとの調理方式の違いを正直に解説",
  },
  {
    slug: "personal-dishwasher-koukai",
    title: "工事不要のパーソナル食洗機を比較",
    category: "cooking",
    description: "パナソニックSOLOTA NP-TML1とサンコー ラクアmini colorをスペックで比較",
  },
  {
    slug: "joshitsuki-koukai",
    title: "除湿機おすすめ4台を比較",
    category: "seasonal",
    description: "コンプレッサー式・デシカント式・ハイブリッド式の違いと部屋干し向け4選",
  },
  {
    slug: "senpuki-koukai",
    title: "扇風機とサーキュレーターの違いを比較",
    category: "seasonal",
    description: "バルミューダ2機種とアイリスWOOZOOを主婦目線で比較",
  },
  {
    slug: "futon-dryer-koukai",
    title: "布団乾燥機は後悔する？カラリエとcadoの違い",
    category: "seasonal",
    description: "アイリスオーヤマ カラリエFK-D2とcado FOEHN PROを据置き型・スティック型の違いで比較",
  },
  {
    slug: "robot-cleaner-koukai",
    title: "ロボット掃除機は後悔する？DEEBOTとルンバ205の違い",
    category: "vacuum",
    description: "エコバックス DEEBOT N20 PRO PLUSとルンバ205 DustCompactor Comboをステーション付き/不要の違いで比較",
  },
  {
    slug: "drum-washer-koukai",
    title: "ドラム式洗濯機おすすめ5選を比較",
    category: "washer",
    description: "アイリス・ニトリ・パナソニック・シャープ・東芝を乾燥方式と設置条件で比較",
  },
  {
    slug: "aircon-2027-koukai",
    title: "エアコン2027年問題とおすすめ5機種",
    category: "aircon",
    description: "2027年の省エネ基準引き上げを踏まえ、工事費込みで選べるモデルを比較",
  },
  {
    slug: "hairdryer-koukai",
    title: "ヘアドライヤーおすすめ5台を比較",
    category: "personal-care",
    description: "ブライト・ReFa・KINUJO・パナソニックEH-NA0K・Re・De Hairdry+を風量・重量・価格帯で比較",
  },
  {
    slug: "biganki-koukai",
    title: "トリア 美顔器 FRXは後悔する？Re・De Suhadaとの違いとデメリット・選び方",
    category: "beauty",
    description: "トリア FRX（フラクショナルレーザー）とRe・De Suhada（EMS・LED・温熱）を方式・価格・使用条件で比較",
  },
  {
    slug: "waterserver-koukai",
    title: "ウォーターサーバー3社を比較",
    category: "water-server",
    description: "アクアクララ・フレシャス・プレミアムウォーターを注文ノルマ・水交換・お得さで比較",
  },
];
