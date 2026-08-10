import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { cats, getCatById } from "@/data/cats";
import { SiteShell } from "@/components/SiteShell";
import { PixelBadge, PixelPanel, PixelStatBlocks } from "@/components/PixelUI";
import { PixelCatSprite } from "@/components/PixelCatSprite";
import { CatFieldGallery } from "@/components/CatFieldGallery";
import { getCatPhotos } from "@/data/catGallery";

const labels = [
  ["CLOSENESS", "closeness"],
  ["FEEDING", "feedingEase"],
  ["PETTING RISK", "pettingRisk"],
  ["TERRITORY", "territory"],
] as const;

export function generateStaticParams() {
  return cats.map(({ id }) => ({ id }));
}

export default function CatProfile({ params }: { params: { id: string } }) {
  const cat = getCatById(params.id);
  if (!cat) notFound();

  const relationCandidates = [
    ...cat.relations.map((relation) => ({ relation, relatedId: relation.targetId })),
    ...cats.filter((source) => source.id !== cat.id).flatMap((source) =>
      source.relations
        .filter((relation) => relation.targetId === cat.id)
        .map((relation) => ({ relation, relatedId: source.id })),
    ),
  ];
  const relationKeys = new Set<string>();
  const relations = relationCandidates.filter(({ relation, relatedId }) => {
    const relationKey = [cat.id, relatedId].sort().join(":") + `:${relation.type}`;
    if (relationKeys.has(relationKey)) return false;
    relationKeys.add(relationKey);
    return true;
  });

  return (
    <SiteShell mainClassName="profile-main">
      <Link href="/cats" className="back-link"><ArrowLeft size={16} /> BACK TO CATDEX</Link>

      <section className="profile-hero">
        <div className="profile-avatar"><PixelCatSprite id={cat.id} name={cat.name} /></div>
        <div className="profile-hero__copy">
          <p className="profile-meta">MEWMEW CHARACTER · {cat.id.toUpperCase()}</p>
          <h1>{cat.name}</h1>
          {cat.englishLabel && <p className="profile-nickname">{cat.englishLabel}</p>}
          <p className="profile-nickname">{cat.nickname}</p>
          {(cat.alias ?? cat.nicknameEnglish) && <p className="profile-nickname">{cat.alias ?? cat.nicknameEnglish}</p>}
          <p className="profile-oneliner">{cat.description ?? cat.oneLiner}</p>
          <div className="profile-status"><PixelBadge tone="mint">TODAY</PixelBadge><span>{cat.status}</span></div>
        </div>
      </section>

      <section className="profile-grid">
        <PixelPanel className="profile-section stat-panel" title="RPG STATS" tone="surface">
          <h2>Ability Values</h2>
          <div className="profile-stats">
            {labels.map(([label, key], index) => (
              <PixelStatBlocks key={key} label={label} value={cat[key]} tone={index === 0 ? "closeness" : index === 1 ? "feeding" : index === 2 ? "risk" : "territory"} />
            ))}
          </div>
          <div className="rarity-row"><span>RARITY / ACTIVE TIME</span><PixelBadge tone="yellow">{cat.rarity}</PixelBadge><small>{cat.activeTime}</small></div>
        </PixelPanel>

        <PixelPanel className="profile-section personality" title="TRAITS" tone="surface">
          <h2>Personality Tags</h2>
          <div className="tags">{cat.personality.map((tag) => <PixelBadge tone="yellow" key={tag}>#{tag}</PixelBadge>)}</div>
          <p className="detail-label">USUAL LOCATIONS</p>
          <div className="location-list">{cat.locations.map((location) => <span key={location}><MapPin size={15} />{location}</span>)}</div>
        </PixelPanel>

        <PixelPanel className="profile-section advice" title="APPROACH" tone="surface">
          <h2>How to Approach</h2>
          <p className="distance-tip">{cat.distanceTip}</p>
          <div className="do-dont">
            <div><b>DO</b><ul>{cat.doTips.map((tip) => <li key={tip}>✓ {tip}</li>)}</ul></div>
            <div><b>DON’T</b><ul>{cat.dontTips.map((tip) => <li key={tip}>× {tip}</li>)}</ul></div>
          </div>
        </PixelPanel>

        <PixelPanel className="profile-section field-notes" title="FIELD NOTES" tone="surface">
          <h2>Observation Notes</h2>
          <ul>{cat.evidenceNotes.map((note) => <li key={note}>{note}</li>)}</ul>
        </PixelPanel>
      </section>

      <PixelPanel className="profile-section relations" title="SOCIAL TIES" tone="surface">
        <h2>Related Cats</h2>
        <div>
          {relations.length ? relations.map(({ relation, relatedId }) => {
            const target = getCatById(relatedId)!;
            return (
              <div className="relation-line" key={`${target.id}-${relation.type}`}>
                <strong>{cat.name}</strong><span aria-hidden="true">──</span><em>{relation.type}</em><span aria-hidden="true">──</span>
                <Link href={`/cats/${target.id}`}>{target.name}<ArrowRight size={12} aria-hidden="true" /></Link>
                {relation.description && <small>{relation.description}</small>}
              </div>
            );
          }) : <p className="relation-empty">No confirmed social ties yet. Keep observing.</p>}
        </div>
      </PixelPanel>

      <CatFieldGallery catId={cat.id} photos={getCatPhotos(cat.id)} />
    </SiteShell>
  );
}
