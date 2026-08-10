"use client";

import { useRouter } from "next/navigation";
import type { Cat } from "@/data/cats";
import type { CatMapSpot } from "@/data/mapSpots";
import { PixelCatSprite } from "@/components/PixelCatSprite";

type CatMapModalProps = {
  cat: Cat;
  spot: CatMapSpot;
  onClose: () => void;
};

export function CatMapModal({ cat, spot, onClose }: CatMapModalProps) {
  const router = useRouter();

  return (
    <div className="cat-map-modal__backdrop" role="presentation" onMouseDown={onClose}>
      <section className="cat-map-modal" role="dialog" aria-modal="true" aria-labelledby="map-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="cat-map-modal__close" onClick={onClose} aria-label="Close field card">×</button>
        <p className="cat-map-modal__status">{spot.status}</p>
        <h2 id="map-modal-title">{cat.name}</h2>
        <div className={`cat-map-modal__avatar cat-map-modal__avatar--${cat.id}`}><PixelCatSprite id={cat.id} name={cat.name} /></div>
        <p className="cat-map-modal__meow">MEOW! MEOW!</p>
        <p className="cat-map-modal__note">{spot.note}</p>
        <button className="cat-map-modal__view" onClick={() => router.push(`/cats/${cat.id}`)}>VIEW</button>
      </section>
    </div>
  );
}
