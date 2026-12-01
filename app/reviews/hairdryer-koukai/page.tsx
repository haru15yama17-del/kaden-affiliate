import { ArticleWelcome, ReadingPause } from "@/components/ReadingGuide";
import { GuideSchema } from "@/components/GuideSchema";
import Link from "next/link";
import { getAllProducts } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { reviewJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateButtons } from "@/components/AffiliateButtons";
import { ComparisonTable } from "@/components/ComparisonTable";
import type { ReactNode } from "react";
import type { Product } from "@/data/types";

/** 各商品の構造化データ（price不明のためoffers含めない） */
function productJsonLd(name: string, brand: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    brand: { "@type": "Brand", name: brand },
  };
}

const PATH = "/reviews/hairdryer-koukai";
const TITLE =
  "ヘアドライヤーおすすめ5台を比較【2026年】KINUJO KH301とKH302の違いも解説";

const featureTags: Record<string, string[]> = {
  "brighte-shower-dryer": ["ナノミスト", "美容液成分配合", "大風量", "速乾"],
  "refa-beautech-dryer-splus": ["センシングプログラム", "自動温度調整", "コンパクト", "速乾"],
  "kinujo-kh301-dryer": ["超遠赤外線", "超軽量", "大風量", "折りたたみ可"],
  "panasonic-eh-na0k-dryer": ["高浸透ナノイー", "大風量", "速乾", "小型軽量化"],
  "rede-hairdryplus-dr02a": ["超軽量280g", "風速53m/秒", "ハンズフリー", "受賞歴あり"],
};

/** 事実ベースの根拠がある商品のみ、カード上部に強調バッジを表示 */
const cardHighlights: Record<string, string> = {
  "rede-hairdryplus-dr02a": "5台中最軽量（約280g）・専用スタンドでハンズフリー使用可",
};

/** ざっくり比較表用に「風量・重量・最大の強み」だけへ絞ったスペック */
const compactSpecs: Record<string, { label: string; value: string }[]> = {
  "brighte-shower-dryer": [
    { label: "風量", value: "2.58㎥/分" },
    { label: "重量", value: "約357g" },
    { label: "最大の強み", value: "ナノミスト美容液成分" },
  ],
  "refa-beautech-dryer-splus": [
    { label: "風量", value: "非公表" },
    { label: "重量", value: "非公表" },
    { label: "最大の強み", value: "センシングプログラム自動温度調整" },
  ],
  "kinujo-kh301-dryer": [
    { label: "風量", value: "2.2㎥/分" },
    { label: "重量", value: "約348g" },
    { label: "最大の強み", value: "超遠赤外線・軽量・折りたたみ可" },
  ],
  "panasonic-eh-na0k-dryer": [
    { label: "風量", value: "1.6㎥/分" },
    { label: "重量", value: "約560g" },
    { label: "最大の強み", value: "高浸透ナノイー・シリーズの機能を確認" },
  ],
  "rede-hairdryplus-dr02a": [
    { label: "風速", value: "約53m/秒" },
    { label: "重量", value: "約280g" },
    { label: "最大の強み", value: "軽さ・デザイン性（受賞歴あり）" },
  ],
};

const editorialNotes: Record<string, ReactNode> = {
  "brighte-shower-dryer": (
    <>
      <p>
        「ナノミスト」の名の通り、1μm以下に微粒子化した美容液成分を温風とともに噴射しながら乾かせるのが最大の特徴です。
        ブーストアタッチメント装着時（強）で2.58㎥/分という大風量も備えており、美容ケアと速乾を両立させたいコンセプトのドライヤーです。
        グラフェンによる遠赤外線効果も謳われています。
      </p>
      <p className="mt-2">
        <strong>気になる点：</strong>
        本体重量は約357gです。ミスト機構の使い方と合わせて、
        シンプルなドライヤーよりやや重めです。ナノミスト機能を使いこなしたい人向けの1台と言えます。
      </p>
    </>
  ),
  "refa-beautech-dryer-splus": (
    <>
      <p>
        「センシングプログラム」により、頭皮アンダー50℃・毛先アンダー60℃を目指して温風と冷風を自動で切り替える設計が特徴です。
        ハイドロイオン発生量は従来品から30%アップしているとされ、ワンタッチで使えるクールボタンも搭載しています。
        2024年10月16日発売のモデルです。
      </p>
      <p className="mt-2">
        <strong>気になる点：</strong>
        5商品の中で唯一、風量の具体的な数値（㎥/分）が公表されていません。
        また海外対応（マルチボルテージ）ではないため、海外旅行に持って行きたい人は注意が必要です。
      </p>
    </>
  ),
  "kinujo-kh301-dryer": (
    <>
      <p>
        「超遠赤外線」を発生させる特殊天然鉱石を採用し、髪の内部から熱を生み出す設計がコンセプトのモデルです。
        GLOSS/SCULP/SWINGの3モードとマイナスイオンを搭載し、約348gという軽量な本体重量と
        折りたたみ機構により、携帯性を重視したい人に向いています（重量はコード・付属品を含むかなど、計量条件も確認してください）。
      </p>
      <p className="mt-2">
        <strong>気になる点：</strong>
        ナノミストや美容液成分配合といった特殊なケア機能は無く、乾燥・速乾に特化したシンプル設計です。
        ミスト系の美容ケアを求める場合は他の選択肢を検討してください。
      </p>
    </>
  ),
  "panasonic-eh-na0k-dryer": (
    <>
      <p>
        高浸透ナノイーを搭載した、パナソニックの定番ヘアドライヤーです。
        大風量で速乾性が高く、前モデルより小型・軽量化されている点も特長です。
        使いたい機能と操作方法が自分に合うかを確認したいモデルです。
      </p>
      <p className="mt-2">
        <strong>気になる点：</strong>
        固定ノズルで折りたためないため携帯には不向きです。保証期間と修理対応は購入前に確認してください。
      </p>
    </>
  ),
  "rede-hairdryplus-dr02a": (
    <>
      <p>
        本体約280g（旧モデルDR01Aは約255g）という軽さと、最大風速約53m/秒の風力を両立させたモデルです。
        専用スタンドが付属し「ハンズフリー」で使えるため、置いたまま乾かしながら他の作業を同時に進められます。
        5モードを搭載しており、グッドデザイン賞など受賞歴のあるデザイン性の高さも特徴です。
      </p>
      <p className="mt-2">
        <strong>気になる点：</strong>
        風量が強いぶん、風向きによっては髪や周囲のものが乱れやすい場合があります。
        またモードによっては動作音がやや大きいと感じる声もあるため、静音性を最優先したい場合は注意してください。
      </p>
    </>
  ),
};

export async function generateMetadata() {
  return buildMetadata({
    title: TITLE,
    description:
      "Re・De Hairdry+、ブライト シャワードライヤー、ReFa ビューテック ドライヤー S+、KINUJO 絹女KH301/KH302、パナソニック ナノケア EH-NA0Kの5台を風量・重量・価格帯で比較。KH301とKH302の違い（カラー違い）や、悩み・優先度別の選び方も解説します。",
    path: PATH,
    type: "article",
    modifiedTime: "2026-11-01",
  });
}

export default async function HairdryerKoukaiPage() {
  const all = await getAllProducts();
  const brighte = all.find((p) => p.slug === "brighte-shower-dryer")!;
  const refa = all.find((p) => p.slug === "refa-beautech-dryer-splus")!;
  const kinujo = all.find((p) => p.slug === "kinujo-kh301-dryer")!;
  const naZeroK = all.find((p) => p.slug === "panasonic-eh-na0k-dryer")!;
  const rede = all.find((p) => p.slug === "rede-hairdryplus-dr02a")!;
  const items = [rede, brighte, refa, kinujo, naZeroK];
  const cv = brighte;
  const compactItems = items.map((p) => ({
    ...p,
    rating: undefined,
    specs: compactSpecs[p.slug] ?? [],
  }));

  function ProductCard({ p }: { p: Product }) {
    return (
      <div className="rounded-2xl border border-ink/15 bg-white p-5 shadow-card">
        {cardHighlights[p.slug] && (
          <p className="mb-2 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
            {cardHighlights[p.slug]}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {(featureTags[p.slug] ?? []).map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="mt-2 text-base font-bold text-ink">{p.name}</h3>
        <p className="mt-1 text-sm font-bold text-accent">{p.priceRange}</p>
        <ul className="mt-3 space-y-1 text-sm text-ink/75">
          {p.specs
            .filter((s) => s.label !== "特徴タグ" && s.value !== "")
            .map((s, i) => (
              <li key={i}>
                <span className="text-ink/50">{s.label}：</span>
                {s.value}
              </li>
            ))}
        </ul>

        <div className="mt-4 rounded-xl border-2 border-ok/30 bg-ok/10 p-3.5">
          <p className="mb-1.5 text-sm font-bold text-ink">🎯 こんな人におすすめ</p>
          <ul className="space-y-1 text-sm text-ink/80">
            {p.bestFor.map((x, i) => (
              <li key={i}>・{x}</li>
            ))}
          </ul>
        </div>
        <div className="mt-2 rounded-lg bg-ink/5 p-3">
          <p className="mb-1 text-xs font-bold text-ink/50">⚠️ こんな人には向かないかも</p>
          <ul className="space-y-0.5 text-xs text-ink/55">
            {p.notFor.map((x, i) => (
              <li key={i}>・{x}</li>
            ))}
          </ul>
        </div>

        <div className="not-prose mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-bold text-ink/60">良い点</p>
            <ul className="space-y-1 text-sm text-ink/75">
              {p.pros.map((x, i) => (
                <li key={i}>・{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 text-xs font-bold text-ink/60">気になる点</p>
            <ul className="space-y-1 text-sm text-ink/75">
              {p.cons.map((x, i) => (
                <li key={i}>・{x}</li>
              ))}
            </ul>
          </div>
        </div>

        {editorialNotes[p.slug] && (
          <div className="mt-4 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/75">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ink/40">編集部解説</p>
            {editorialNotes[p.slug]}
          </div>
        )}

        <div className="mt-4">
          <AffiliateButtons aff={p.affiliate} productName={p.name} />
        </div>
      </div>
    );
  }

  return (
    <article className="prose-article max-w-none pb-20">
      <GuideSchema title={TITLE} path={PATH} modified="2026-11-01" />
      {/* ── 構造化データ ── */}
      <JsonLd data={reviewJsonLd(cv, PATH, { includeReview: false })} />
      {items.map((p) => (
        <JsonLd key={p.slug} data={productJsonLd(p.name, p.brand)} />
      ))}

      <Breadcrumbs
        items={[
          { name: "トップ", path: "/" },
          { name: "パーソナルケア", path: "/category/personal-care" },
          { name: "ヘアドライヤー比較", path: PATH },
        ]}
      />

      <h1 className="font-serif text-3xl font-bold leading-tight">{TITLE}</h1>
      <ArticleWelcome category="personal-care" slug="hairdryer-koukai" products={compactItems} />
      <p className="mt-2 text-sm text-ink/55">更新日：2026-11-01</p>
      <details className="edit-history"><summary>更新・修正の記録</summary><p>修正履歴：2026-11-01 比較・利用条件の説明を見直しました。体験談と店頭での会話は当時の記録として掲載しており、個人の感想は性能や現在の契約条件を保証するものではありません。</p></details>
      <details className="edit-history"><summary>更新・修正の記録</summary><p>修正履歴：2026-11-01 固定の価格表示を最新条件の確認案内へ変更。使用体験・店頭での記録は保持しています。</p></details>

      {/* ── 結論ファースト：悩み・優先度別の振り分け案内 ── */}
      <div className="not-prose my-5 rounded-xl border-2 border-accent/40 bg-blush/60 p-4">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-accent/70">
          悩み・優先度で選ぶなら
        </p>
        <ul className="space-y-2 text-sm font-medium text-ink">
          <li>
            🤳 <strong>とにかく軽さ重視＆ハンズフリーで使いたい</strong>　→{" "}
            <span className="text-accent">Re・De Hairdry+</span>
          </li>
          <li>
            💧 <strong>髪のダメージケア・美容液成分も欲しい</strong>　→{" "}
            <span className="text-accent">ブライト シャワードライヤー</span>
          </li>
          <li>
            🌡️ <strong>熱ダメージを抑えて自動で温度管理したい</strong>　→{" "}
            <span className="text-accent">ReFa ビューテック ドライヤー S+</span>
          </li>
          <li>
            🪶 <strong>とにかく軽さ・携帯性重視</strong>　→{" "}
            <span className="text-accent">KINUJO 絹女 KH301/KH302</span>
          </li>
          <li>
            🛡️ <strong>定番の安心感・コスパ重視</strong>　→{" "}
            <span className="text-accent">パナソニック ナノケア EH-NA0K</span>
          </li>
        </ul>
        <p className="mt-3 text-xs text-ink/55">
          価格は時期・ストアにより変動するため、各商品とも購入前に最新価格をご確認ください。違いは下の比較で詳しく解説します。
        </p>
      </div>

      <section className="reading-section">
<h2>5台をざっくり比較</h2>
      <ComparisonTable items={compactItems} highlightBest={false} />
      <p className="text-sm text-ink/55">
        ※この記事は「優劣」ではなく「悩み・優先度別にどれを選ぶか」を軸にしているため、おすすめバッジは表示していません。
        風量・重量はメーカー公表値、非公表の項目は「非公表」と記載しています。詳しい仕様は各商品の見出し以降で解説します。
        なお<strong>Re・De Hairdry+のみ「風速」（m/秒）で公表</strong>されており、他4商品の「風量」（㎥/分）とは測定単位が異なるため、数値だけで単純比較はできません。
      </p>

      <p>
        ヘアドライヤーは風量・重量・機能によって毎日の使い心地が大きく変わります。
        この記事では、軽さとデザイン性が特徴の<strong>Re・De Hairdry+</strong>、
        美容液成分を配合した<strong>ブライト シャワードライヤー</strong>、
        自動温度管理が特徴の<strong>ReFa ビューテック ドライヤー S+</strong>、
        軽さと携帯性に優れた<strong>KINUJO 絹女</strong>、
        定番の安心感がある<strong>パナソニック ナノケア EH-NA0K</strong>の5台を比較します。
      </p>
      <p>
        スペックはメーカー公表値のみを記載しています。価格・在庫は時期によって変動するため、最新情報は各ストアでご確認ください。
      </p>

      {/* ── 商品1：Re・De ── */}
      </section>
<section className="reading-section">
<h2>Re・De Hairdry+（DR02A）</h2>
      <ProductCard p={rede} />

      {/* ── 商品2：ブライト ── */}
      </section>
<ReadingPause category="personal-care" slug="hairdryer-koukai" />
<section className="reading-section">
<h2>ブライト シャワードライヤー BRT-SD173</h2>
      <ProductCard p={brighte} />

      {/* ── 商品3：ReFa ── */}
      </section>
<section className="reading-section">
<h2>ReFa ビューテック ドライヤー S+</h2>
      <ProductCard p={refa} />

      {/* ── 商品4：KINUJO ── */}
      </section>
<section className="reading-section">
<h2>KINUJO ヘアドライヤー 絹女 KH301/KH302</h2>
      <ProductCard p={kinujo} />

      <h3>KH301とKH302の違いは？</h3>
      <p>
        KH301（ホワイト）とKH302（モカ）は<strong>カラーが異なるだけ</strong>で、風量・重量・モード構成などのスペックは同一です。性能に差はないため、インテリアや好みに合わせてカラーを選んで問題ありません。
      </p>

      {/* ── 商品5：パナソニック ── */}
      </section>
<section className="reading-section">
<h2>パナソニック ヘアードライヤー ナノケア EH-NA0K</h2>
      <ProductCard p={naZeroK} />

      {/* ── 比較の軸 ── */}
      </section>
<section className="reading-section">
<h2>比較の軸：風量・重量・価格帯</h2>
      <p>
        掲載している風量はブライト2.58㎥/分（ブーストアタッチメント装着時）、KINUJO2.2㎥/分、パナソニック EH-NA0K1.6㎥/分です。付属品や測定条件をそろえた比較ではないため、数値の大小だけで乾く速さを順位づけできません。ReFa S+の同条件の風量データは未確認です。
        Re・De Hairdry+は風量ではなく<strong>風速（約53m/秒）</strong>で公表されており、測定単位が異なるため他4商品の風量とは単純比較できない点にご注意ください。
      </p>
      <p>
        掲載重量はRe・De Hairdry+約280g、KINUJO約348g、ブライト約357gです。コードや付属品を含むかなど計量対象が異なるため、同条件の重量順位としては扱っていません。
        特にKINUJOは折りたたみ機構、Re・De Hairdry+は専用スタンドによるハンズフリー機能を備えており、
        携帯性・使い勝手を重視するなら有力候補です。EH-NA0Kは約560gとやや重めで、固定ノズルのため持ち運びには不向きです。
      </p>
      <p>
        各商品の価格は要確認（時期により変動）です。
        Re・De Hairdry+は販売時期・ストアにより価格が変動するため、購入前に各ストアで最新価格をご確認ください。
      </p>

      <div className="not-prose my-5 overflow-x-auto rounded-xl border border-ink/15 shadow-card">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="bg-ink/5 text-left text-xs font-semibold text-ink/50">
              <th className="p-3">比較項目</th>
              <th className="p-3 text-ink">Re・De Hairdry+</th>
              <th className="p-3 text-ink">ブライト</th>
              <th className="p-3 text-ink">ReFa S+</th>
              <th className="p-3 text-ink">KINUJO</th>
              <th className="p-3 text-ink">EH-NA0K</th>
            </tr>
          </thead>
          <tbody className="text-ink/75">
            <tr className="border-t border-ink/10">
              <td className="p-3 font-medium text-ink/60">風量（㎥/分）</td>
              <td className="p-3">同条件の値は未確認</td>
              <td className="p-3">2.58㎥/分（ブースト時）</td>
              <td className="p-3">この記事では未確認</td>
              <td className="p-3">2.2㎥/分</td>
              <td className="p-3">1.6㎥/分</td>
            </tr>
            <tr className="border-t border-ink/10">
              <td className="p-3 font-medium text-ink/60">風速（m/秒）</td>
              <td className="p-3">約53m/秒</td>
              <td className="p-3">未確認</td>
              <td className="p-3">未確認</td>
              <td className="p-3">未確認</td>
              <td className="p-3">未確認</td>
            </tr>
            <tr className="border-t border-ink/10">
              <td className="p-3 font-medium text-ink/60">掲載重量（計量対象は各社で確認）</td>
              <td className="p-3">約280g</td>
              <td className="p-3">約357g</td>
              <td className="p-3">この記事では未確認</td>
              <td className="p-3">約348g</td>
              <td className="p-3">約560g</td>
            </tr>
            <tr className="border-t border-ink/10">
              <td className="p-3 font-medium text-ink/60">価格帯</td>
              <td className="p-3">{rede.priceRange}</td>
              <td className="p-3">{brighte.priceRange}</td>
              <td className="p-3">{refa.priceRange}</td>
              <td className="p-3">{kinujo.priceRange}</td>
              <td className="p-3">{naZeroK.priceRange}</td>
            </tr>
            <tr className="border-t border-ink/10">
              <td className="p-3 font-medium text-ink/60">最大の強み</td>
              <td className="p-3">軽さ・デザイン性（受賞歴あり）</td>
              <td className="p-3">ナノミストによる美容液ケア</td>
              <td className="p-3">センシングプログラムによる自動温度管理</td>
              <td className="p-3">軽さ・折りたたみによる携帯性</td>
              <td className="p-3">搭載機能と使い勝手</td>
            </tr>
          </tbody>
        </table>
        <p className="px-3 pb-3 pt-1 text-xs text-ink/45">
          ※メーカー公表値をもとにした比較表です。詳細な仕様・最新情報は各メーカーの公式ページでご確認ください。
          Re・De Hairdry+のみ「風速」（m/秒）表記のため、他4商品の「風量」（㎥/分）とは測定単位が異なり数値の直接比較はできません。
        </p>
      </div>

      <div className="not-prose my-5 rounded-xl border border-accent/25 bg-blush/40 p-4 text-sm text-ink/75">
        <p className="font-bold text-accent">5者5様の強み</p>
        <p className="mt-1">
          「軽さとデザイン性のRe・De Hairdry+」「美容液ミストのブライト」「自動温度管理のReFa」
          「軽さのKINUJO」「実績と評判のEH-NA0K」——
          5台はそれぞれ違う優先順位に応える設計になっています。
          風量・重量・価格帯だけでなく、自分がどの悩みを一番解消したいかで選ぶのがポイントです。
        </p>
      </div>

      {/* ── まとめ ── */}
      </section>
<section className="reading-section">
<h2>まとめ：優先したい悩みから逆算して選ぶ</h2>
      <p>
        軽さに加えてデザイン性も重視したいなら<strong>Re・De Hairdry+</strong>、
        乾かしながら髪の保湿・美容ケアもしたいなら<strong>ブライト シャワードライヤー</strong>、
        熱ダメージを抑えたいなら<strong>ReFa ビューテック ドライヤー S+</strong>、
        軽さ・携帯性を最優先するなら<strong>KINUJO 絹女</strong>、
        定番の安心感とコスパを重視するなら<strong>パナソニック ナノケア EH-NA0K</strong>という選び分けになります。
        価格・在庫は変動するため、購入前に各ストアで最新情報をご確認ください。
      </p>

      {/* ── あわせて読みたい ── */}
      </section>
<section className="reading-section">
<h2>あわせて読みたい——毎日のセルフケアをもっとラクに</h2>
      <ul>
        <li>
          ▶{" "}
          <Link href="/reviews/biganki-koukai" className="font-bold text-accent hover:underline">
            トリア 美顔器 FRXは後悔する？Re・De Suhadaとの違いとデメリット・選び方
          </Link>
          （ヘアケアに続いて、スキンケア家電も見直したい方に）
        </li>
      </ul>
    </section>
</article>
  );
}
