import { ArticleWelcome, ReadingPause } from "@/components/ReadingGuide";
import { GuideSchema } from "@/components/GuideSchema";
import { getAllProducts } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { reviewJsonLd, faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateButtons } from "@/components/AffiliateButtons";
import { CampaignBanner } from "@/components/CampaignBanner";
import { ComparisonTable } from "@/components/ComparisonTable";
import Link from "next/link";
import type { Product } from "@/data/types";

// キャンペーン期間の判定をリクエスト時刻ベースにするため、ビルド時に固定されないよう定期再生成する
export const revalidate = 3600;

/** 各商品の Product 構造化データ（price不明のためoffersは含めない） */
function productJsonLd(name: string, brand: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    brand: { "@type": "Brand", name: brand },
  };
}

const PATH = "/reviews/waterserver-koukai";
const TITLE = "ウォーターサーバーは共働き世帯に必要？アクアクララ・フレシャス・プレミアムウォーターを比較";

/** 各社の公式サイトで確認した内容の出典（商品データの source）。計測を通らないリンクを作らないよう、URLは文字で示す */
function SourceLine({ p }: { p: Product }) {
  if (!p.source) return null;
  const all = [{ label: p.source.label, url: p.source.url }, ...(p.source.extra ?? [])];
  return (
    <ul className="not-prose mb-4 mt-1 space-y-1 text-xs leading-relaxed text-ink/50">
      {all.map((s) => (
        <li key={s.url} className="break-all">
          出典：{s.label} {s.url} （確認日 {p.source!.checkedAt}）
        </li>
      ))}
    </ul>
  );
}

/** ざっくり比較表用に「水の種類・電気代目安・卓上型の有無・最大の強み」だけへ絞ったスペック */
const compactSpecs: Record<string, { label: string; value: string }[]> = {
  "aquaclara": [
    { label: "水の種類", value: "RO水（純水にミネラル添加）" },
    { label: "電気代目安", value: "使用条件・電力契約により異なります" },
    { label: "卓上型の有無", value: "あり（AQUA SLIM S）" },
    { label: "特徴", value: "月々の注文ノルマがない（メーカー案内）" },
  ],
  "frecious": [
    { label: "水の種類", value: "天然水（軽量パック式）" },
    { label: "電気代目安", value: "使用条件・電力契約により異なります" },
    { label: "卓上型の有無", value: "あり（dewo mini）" },
    { label: "特徴", value: "軽量パック（使い捨て）方式。エコモードなどの省エネ機能あり（メーカー公表）" },
  ],
  "premium-water": [
    { label: "水の種類", value: "天然水" },
    { label: "電気代目安", value: "使用条件・電力契約により異なります" },
    { label: "卓上型の有無", value: "あり（スリムサーバー）" },
    { label: "特徴", value: "機種・契約プランが複数ある（総支払額・解約条件を確認）" },
  ],
};

const faq = [
  {
    q: "ウォーターサーバーの月額料金に含まれるものは何ですか？",
    a: "月額料金に何が含まれるかは、会社・プランによって異なります。電気代は機種・運転時間・電力契約によっても変わります。契約前に、料金の内訳と対象機種の消費電力や運転条件を各社公式サイトで確認してください。",
  },
  {
    q: "解約金はかかりますか？",
    a: "最低利用期間や解約金の有無は、会社・プランによって異なります。各社の公式サイトでは、プレミアムウォーターは「もっとPREMIUM」の最低利用期間を5年、フレシャスはレンタルプランで契約後3年未満に契約を終了すると解約金が発生すると案内しています。アクアクララは確認できていないため、契約前に最低利用期間・解約条件を公式サイトで確認してください。",
  },
  {
    q: "子育て向けプランは何を確認すればいいですか？",
    a: "対象となる子どもの年齢、機種、契約期間、特典の適用期間と終了後の費用を確認してください。子育て向けプランという名称だけで、すべての用途への適合を判断しないでください。",
  },
  {
    q: "卓上型と据え置き型、どちらを選べばいいですか？",
    a: "各社の公式サイトでは、アクアクララは AQUA SLIM S、フレシャスは dewo mini、プレミアムウォーターはスリムサーバー（ショートタイプ）が卓上型として案内されています。設置スペースや使う水の量に合わせて、卓上型か据え置き型かを検討してください。",
  },
];

export async function generateMetadata() {
  return buildMetadata({
    title: TITLE,
    description:
      "共働き・子育て世帯がウォーターサーバーを検討する際の悩み別に、アクアクララ・フレシャス・プレミアムウォーターを水の種類・電気代目安・卓上型の有無で比較します。",
    path: PATH,
    type: "article",
    modifiedTime: "2026-12-03",
  });
}

export default async function WaterserverKoukaiPage() {
  const all = await getAllProducts();
  const servers = ["aquaclara", "frecious", "premium-water"]
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);

  const [aquaclara, frecious, premiumWater] = servers;
  const cv = servers[0];

  const compactItems = servers.map((p) => ({
    ...p,
    rating: undefined,
    specs: compactSpecs[p.slug] ?? [],
  }));

  return (
    <article className="prose-article max-w-none pb-20">
      <GuideSchema title={TITLE} path={PATH} modified="2026-12-03" />
      {/* ── 構造化データ ── */}
      <JsonLd data={reviewJsonLd(cv, PATH, { includeReview: false })} />
      <JsonLd data={faqJsonLd(faq)} />
      {servers.map((p) => (
        <JsonLd key={p.slug} data={productJsonLd(p.name, p.brand)} />
      ))}

      <Breadcrumbs
        items={[
          { name: "トップ", path: "/" },
          { name: "ウォーターサーバー", path: "/category/water-server" },
          { name: "ウォーターサーバー徹底比較", path: PATH },
        ]}
      />

      <h1 className="font-serif text-3xl font-bold leading-tight">{TITLE}</h1>
      <ArticleWelcome category="water-server" slug="waterserver-koukai" products={compactItems} />
      <p className="mt-2 text-sm text-ink/55">更新日：2026-12-03</p>
      <details className="edit-history"><summary>更新・修正の記録</summary><p>修正履歴：2026-11-01 比較・利用条件の説明と、固定の価格表示を見直しました。2026-12-03 出典のない感想・評判の表現を削除し、公式サイトで確認できた内容には出典（URL・確認日）を付けました。筆者の体験談と店頭レポートは、確認のため一時的に削除しています。</p></details>

      <p>
        ウォーターサーバーは、月額費用や解約条件が会社・プランによって異なります。水の交換方法や置き場所と合わせて、ご家庭で続けられる条件を確認しましょう。
      </p>
      <p>
        この記事では、注文ノルマの有無・パックやボトルの扱い・契約条件とデザインという3つの悩みを軸に、
        アクアクララ・フレシャス・プレミアムウォーターの3社を比較します。各社の公式サイトで確認できた内容には、メーカーの公表として出典（URL・確認日）を付けています。
        確認できなかった内容は載せていません。検討の材料としてお使いください。
      </p>

      {/* ── 診断ブロック：3つの悩みから選ぶ ── */}
      <div className="not-prose my-5 rounded-xl border-2 border-accent/40 bg-blush/60 p-4">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-accent/70">
          3つの悩みから選ぶ
        </p>
        <ul className="space-y-2 text-sm font-medium text-ink">
          <li>
            📦 <strong>月々の注文ノルマがない会社を選びたい</strong>
            　→ <span className="text-accent">アクアクララ</span>
          </li>
          <li>
            🪶 <strong>軽量パックで天然水を選びたい</strong>
            　→ <span className="text-accent">フレシャス</span>
          </li>
          <li>
            💰 <strong>契約条件とデザインを比較したい</strong>
            　→ <span className="text-accent">プレミアムウォーター</span>
          </li>
        </ul>
      </div>

      <section className="reading-section">
<h2>3社をざっくり比較</h2>
      <ComparisonTable items={compactItems} highlightBest={false} />
      <p className="text-sm text-ink/55">
        ※「優劣」ではなく「どの悩みを解決したいか」を軸にしているため、おすすめバッジは表示していません。
        電気代は、機種や使用状況によって変動します。
        価格は変動するため、各社公式サイトで最新情報をご確認ください。
      </p>

      {/* ================================================================
          各社詳細セクション
      ================================================================ */}
      </section>
<section className="reading-section">
<h2>① アクアクララ——月々の注文ノルマがない会社を選びたい方に</h2>
      <p>
        アクアクララは、RO膜でろ過した水のミネラルを調整した水とメーカーが公表しています。お試しを希望する場合は、実施状況・対象地域・期間・終了後の条件を公式サイトで確認してください。
        <strong>月々の注文ノルマはない</strong>とメーカーが案内しています。ただし、1回の注文には最低本数があります（メーカーの案内）。
      </p>

      <div className="mt-4 rounded-xl border-2 border-ok/30 bg-ok/10 p-3.5">
        <p className="mb-1.5 text-sm font-bold text-ink">🎯 こんな人におすすめ</p>
        <ul className="space-y-1 text-sm text-ink/80">
          {aquaclara.bestFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>
      <div className="mt-2 rounded-lg bg-ink/5 p-3">
        <p className="mb-1 text-xs font-bold text-ink/50">⚠️ こんな人には向かないかも</p>
        <ul className="space-y-0.5 text-xs text-ink/55">
          {aquaclara.notFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>

      <SourceLine p={aquaclara} />

      <AffiliateButtons aff={aquaclara.affiliate} productName={aquaclara.name} />

      </section>
<ReadingPause category="water-server" slug="waterserver-koukai" />
<section className="reading-section">
<h2>② フレシャス——軽量パックで天然水を選びたい方に</h2>
      <p>
        フレシャスは、富士・朝霧高原・木曽の天然水を、軽量パック（使い捨てのワンウェイ方式）で届けるとメーカーが公表しています。
        <strong>静音設計</strong>のモデルがあり、メーカーは寝室にも置けると案内しています。
      </p>

      <div className="mt-4 rounded-xl border-2 border-ok/30 bg-ok/10 p-3.5">
        <p className="mb-1.5 text-sm font-bold text-ink">🎯 こんな人におすすめ</p>
        <ul className="space-y-1 text-sm text-ink/80">
          {frecious.bestFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>
      <div className="mt-2 rounded-lg bg-ink/5 p-3">
        <p className="mb-1 text-xs font-bold text-ink/50">⚠️ こんな人には向かないかも</p>
        <ul className="space-y-0.5 text-xs text-ink/55">
          {frecious.notFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>

      <SourceLine p={frecious} />

      <AffiliateButtons aff={frecious.affiliate} productName={frecious.name} />
      <CampaignBanner slug={frecious.slug} />

      </section>
<section className="reading-section">
<h2>③ プレミアムウォーター——契約条件とデザインを比較したい方に</h2>
      <p>
        プレミアムウォーターは、非加熱処理の天然水を、使い切りのペットボトル（ワンウェイ方式）で届けるとメーカーが公表しています。nendoとのコラボモデル（AURA Water Server）も案内されています。
        <strong>機種・契約プラン・子育て向けの条件の違い</strong>もあり、
        月々の費用だけでなく、最低利用期間・想定する利用期間の総支払額・途中解約時の費用を比較してください。
      </p>

      <div className="mt-4 rounded-xl border-2 border-ok/30 bg-ok/10 p-3.5">
        <p className="mb-1.5 text-sm font-bold text-ink">🎯 こんな人におすすめ</p>
        <ul className="space-y-1 text-sm text-ink/80">
          {premiumWater.bestFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>
      <div className="mt-2 rounded-lg bg-ink/5 p-3">
        <p className="mb-1 text-xs font-bold text-ink/50">⚠️ こんな人には向かないかも</p>
        <ul className="space-y-0.5 text-xs text-ink/55">
          {premiumWater.notFor.map((x, i) => (
            <li key={i}>・{x}</li>
          ))}
        </ul>
      </div>

      <SourceLine p={premiumWater} />

      <AffiliateButtons aff={premiumWater.affiliate} productName={premiumWater.name} />

      {/* ================================================================
          まとめ
      ================================================================ */}
      </section>
<section className="reading-section">
<h2>まとめ：悩みの種類で選べば後悔しにくい</h2>
      <p>
        ウォーターサーバーは「どれが一番良いか」ではなく、<strong>何を一番解決したいか</strong>で選ぶと後悔しにくくなります。
      </p>
      <ul>
        <li>
          <strong>月々の注文ノルマがない会社を選びたい</strong> → アクアクララ
        </li>
        <li>
          <strong>軽量パックで天然水を選びたい</strong> → フレシャス
        </li>
        <li>
          <strong>契約条件とデザインを比較したい</strong> → プレミアムウォーター
        </li>
      </ul>
      <p>
        3社とも、卓上型の機種が公式サイトで案内されています（出典は各社の項目に記載）。設置スペースに不安がある場合は、卓上型の機種も確認してください。
        価格・キャンペーン内容は変動するため、契約前に各社公式サイトで最新情報をご確認ください。
      </p>

      </section>
<section className="reading-section">
<h2>よくある質問</h2>
      <div className="not-prose space-y-3">
        {faq.map((x, i) => (
          <div key={i} className="rounded-xl border border-ink/15 bg-white p-4 shadow-card">
            <p className="font-bold text-sm text-ink">Q. {x.q}</p>
            <p className="mt-1.5 text-sm text-ink/75 leading-relaxed">A. {x.a}</p>
          </div>
        ))}
      </div>

      </section>
<section className="reading-section">
<h2>あわせて読みたい——調理や食材準備の負担も見直したい方へ</h2>
      <p>
        ウォーターサーバーと合わせて、調理や食材準備の負担も見直したい方は、こちらもご覧ください。
      </p>
      <ul>
        <li>
          ▶{" "}
          <Link href="/reviews/hotcook-koukai" className="font-bold text-accent hover:underline">
            ホットクックで後悔しない？店頭で聞いた5つのデメリットと選び方
          </Link>
          （火のそばに立たずに調理を済ませたい方に）
        </li>
        <li>
          ▶{" "}
          <Link href="/reviews/yoshikei" className="font-bold text-accent hover:underline">
            ヨシケイのレビュー記事はこちら
          </Link>
          （毎日届くミールキットで買い物を減らしたい方に）
        </li>
      </ul>
    </section>
</article>
  );
}
