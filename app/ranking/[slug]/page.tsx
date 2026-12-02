import { ArticleWelcome, ProductGlance } from "@/components/ReadingGuide";
import { notFound } from "next/navigation";
import { categories, categoryMap } from "@/data/categories";
import { getRanking } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { itemListJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateButtons } from "@/components/AffiliateButtons";
import { CampaignBanner } from "@/components/CampaignBanner";
import Link from "next/link";

// キャンペーン期間の判定をリクエスト時刻ベースにするため、ビルド時に固定されないよう定期再生成する
export const revalidate = 3600;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = categoryMap[params.slug];
  if (!c) return {};
  return buildMetadata({
    title: `${c.name}の比較一覧｜掲載商品を並べて確認`,
    description: `${c.name}の掲載商品を、主要スペック・購入前の確認点・向き不向きの観点で並べて紹介します。掲載順は優劣を示すものではありません。`,
    path: `/ranking/${c.slug}`,
  });
}

export default async function RankingPage({ params }: { params: { slug: string } }) {
  const c = categoryMap[params.slug];
  if (!c) notFound();
  const items = await getRanking(c.slug);

  return (
    <div>
      <JsonLd data={itemListJsonLd(items.map((p) => ({ name: p.name, path: `/reviews/${p.slug}` })))} />
      <Breadcrumbs
        items={[
          { name: "トップ", path: "/" },
          { name: c.name, path: `/category/${c.slug}` },
          { name: "比較一覧", path: `/ranking/${c.slug}` },
        ]}
      />

      <h1 className="font-serif text-3xl font-bold">{c.name}の比較一覧</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink/65">
        選び方のポイント：{c.selectionPoints.join("・")}。掲載順は優劣を示すものではありません。
      </p>

      <ArticleWelcome category={c.slug}/>
      {/* Selection checklist */}
      <div className="my-6 rounded-xl border border-sub/25 bg-sub/5 p-4">
        <p className="mb-2.5 text-sm font-bold text-sub">✅ 選び方のチェックポイント</p>
        <ul className="flex flex-wrap gap-2">
          {c.selectionPoints.map((s) => (
            <li key={s} className="rounded-full border border-sub/20 bg-white px-3 py-1 text-xs text-ink/70">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <ul className="space-y-5">
        {items.map((p) => {
          return (
            <li
              key={p.slug}
              className="overflow-hidden rounded-2xl border-2 border-ink/10 bg-white transition-shadow hover:shadow-card-hover"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Content */}
                <div className="flex-1 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink/55">
                        <span className="rounded-full bg-sub/10 px-2 py-0.5 text-sub font-medium">{p.brand}</span>
                        <span>更新: {p.updatedAt}</span>
                      </div>
                      <Link
                        href={`/reviews/${p.slug}`}
                        className="mt-1 block font-serif text-lg font-bold text-ink transition-colors hover:text-accent"
                      >
                        {p.name}
                      </Link>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        <span className="text-sm font-bold text-accent">{p.priceRange}</span>
                      </div>
                    </div>
                    <Link
                      href={`/reviews/${p.slug}`}
                      className="shrink-0 rounded-lg border border-accent px-3 py-1.5 text-sm font-bold text-accent transition-all hover:bg-accent hover:text-white"
                    >
                      詳細を見る
                    </Link>
                  </div>

                  <ProductGlance p={p}/>
                  {/* Quick pros */}
                  <div className="mt-3 grid gap-1 sm:grid-cols-2">
                    {p.pros.slice(0, 2).map((pro, pi) => (
                      <p key={pi} className="flex items-start gap-1.5 text-sm">
                        <span className="mt-0.5 shrink-0 font-bold text-ok">✓</span>
                        <span className="text-ink/80">{pro.replace(/（※編集部記述）/g, "")}</span>
                      </p>
                    ))}
                    {p.cons[0] && (
                      <p className="flex items-start gap-1.5 text-sm">
                        <span className="mt-0.5 shrink-0 font-bold text-ng">✗</span>
                        <span className="text-ink/65">{p.cons[0].replace(/（※編集部記述）/g, "")}</span>
                      </p>
                    )}
                  </div>

                  {/* Buy buttons */}
                  <div className="mt-4">
                    <AffiliateButtons aff={p.affiliate} productName={p.name} />
                  </div>
                  <CampaignBanner slug={p.slug} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
