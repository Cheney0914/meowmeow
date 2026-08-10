"use client";

import { useRouter } from "next/navigation";
import { PixelCatSprite } from "@/components/PixelCatSprite";
import { PixelButton } from "@/components/PixelUI";
import { cats } from "@/data/cats";

export function KusamaSpotlight() {
  const router = useRouter();

  return (
    <section className="kusama-spotlight mewmew-intro" aria-labelledby="mewmew-title">
      <header className="kusama-spotlight__header">
        <p>MEWMEW · CAT OBSERVATION ATLAS</p>
        <span aria-hidden="true">✦</span>
      </header>
      <div className="mewmew-intro__content">
        <section className="mewmew-cast" aria-label="Eight resident cats">
          <p className="mewmew-cast__label">RESIDENTS / 08</p>
          {cats.map((cat) => (
            <div className={`mewmew-cast__cat mewmew-cast__cat--${cat.id}`} key={cat.id}>
              <PixelCatSprite id={cat.id} name={cat.name} />
            </div>
          ))}
        </section>
        <div className="kusama-spotlight__story">
          <p className="mewmew-intro__eyebrow">ARCHIVE / RESIDENT CATS</p>
          <h1 id="mewmew-title">MewMew</h1>
          <p className="mewmew-intro__subtitle">A tiny observation atlas for the cats living around the garden.</p>
          <p className="mewmew-intro__description">Track personalities, favorite places, feeding habits, and relationships between neighborhood cats.</p>
          <div className="mewmew-intro__actions">
            <PixelButton variant="lilac" onClick={() => router.push("/map")}>VIEW MAP</PixelButton>
            <PixelButton variant="mint" onClick={() => router.push("/cats")}>VIEW CATS</PixelButton>
          </div>
        </div>
      </div>
    </section>
  );
}
