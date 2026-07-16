import Link from "next/link";
import { cats, Cat } from "@/data/cats";
import { PixelBadge, PixelStatBlocks } from "@/components/PixelUI";
import { PixelCatSprite } from "@/components/PixelCatSprite";

export function CatCard({ cat }: { cat: Cat }) {
  const fileNumber = String(cats.findIndex((entry) => entry.id === cat.id) + 1).padStart(2, "0");
  return (
    <Link href={`/cats/${cat.id}`} className="cat-card">
      <span className="cat-card__sparkle cat-card__sparkle--one" aria-hidden>✦</span>
      <span className="cat-card__sparkle cat-card__sparkle--two" aria-hidden>✦</span>
      <div className="cat-card-head"><span className="avatar"><PixelCatSprite id={cat.id} name={cat.name} /></span><div className="cat-card-badges"><PixelBadge tone="yellow">FILE #{fileNumber}</PixelBadge><PixelBadge tone="lilac">{cat.rarity}</PixelBadge></div></div>
      <p className="card-kicker">{cat.archetype}</p>
      <h2>{cat.name}</h2><p className="nickname">{cat.nickname}</p>
      <div className="status-line"><PixelBadge tone="mint">TODAY</PixelBadge><span>{cat.status}</span></div>
      <div className="mini-stats">
        <PixelStatBlocks label="CLOSE" value={cat.closeness} tone="closeness" />
        <PixelStatBlocks label="FEED" value={cat.feedingEase} tone="feeding" />
        <PixelStatBlocks label="RISK" value={cat.pettingRisk} tone="risk" />
      </div>
      <div className="cat-card-tags">{cat.personality.slice(0, 2).map((tag) => <PixelBadge key={tag} tone="pink">#{tag}</PixelBadge>)}</div>
      <span className="card-action">OPEN FILE <b>→</b></span>
    </Link>
  );
}
