import { getActiveCampaign } from "@/data/campaigns";

/** 記事内の期間限定セール欄。data/campaigns.ts の期間外は何も描画しない（呼び出し側のページは revalidate が必要）。 */
export function ArticleSaleBox({ slug }: { slug: string }) {
  const campaign = getActiveCampaign(slug);
  if (!campaign) return null;

  return (
    <aside className="not-prose my-6 rounded-2xl border-2 border-gold/50 bg-gradient-to-br from-gold/10 via-blush/40 to-white p-5" aria-label={campaign.title}>
      <div className="mb-2 flex items-center">
        <span className="ml-auto rounded border border-ink/20 px-1.5 py-0.5 text-[10px] font-bold text-ink/40">PR</span>
      </div>
      <h2 className="font-serif text-lg font-bold leading-snug text-ink">{campaign.title}</h2>
      <ul className="mt-3 space-y-1.5">
        {campaign.points.map((pt) => (
          <li key={pt} className="text-sm text-ink/80">・{pt}</li>
        ))}
      </ul>
      {campaign.notes?.map((note) => (
        <p key={note} className="mt-2.5 break-all text-xs leading-relaxed text-ink/55">{note}</p>
      ))}
    </aside>
  );
}
