"use client";

import { useState } from "react";
import { getCatById } from "@/data/cats";
import { mapSpots, type CatMapSpot } from "@/data/mapSpots";
import { zones } from "@/data/zones";
import { CatMapModal } from "@/components/map/CatMapModal";

function markerSymbol(spot: CatMapSpot) {
  if (spot.id === "white-voice-yellow-bowl") return "◆";
  if (spot.id === "orange-white-safe-distance") return "●";
  return "♟";
}

export function PixelMapView() {
  const [selectedSpot, setSelectedSpot] = useState<CatMapSpot | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const selectedCat = selectedSpot ? getCatById(selectedSpot.catId) : undefined;
  const selectedZone = selectedSpot ? zones.find((zone) => zone.id === selectedSpot.zoneId) : undefined;

  return (
    <>
      <section className="pixel-map-scroll" aria-label="猫猫小镇地图，可点击猫猫出没点">
        <div className="pixel-map-view">
          {!imageFailed && <img className="pixel-map-view__image" src="/assets/maps/cat-town-map.webp" alt="" onError={() => setImageFailed(true)} />}
          {imageFailed && <FallbackTown />}
          <p className="pixel-map-view__stamp">CAT BUREAU<br />TOWN MAP</p>
          <p className="pixel-map-view__north">N ↑</p>
          {mapSpots.map((spot) => (
            <button
              className={`cat-map-marker cat-map-marker--${spot.zoneId}`}
              key={spot.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onClick={() => setSelectedSpot(spot)}
              aria-label={`查看 ${spot.label}`}
            >
              <span aria-hidden="true">{markerSymbol(spot)}</span>
              <b>{spot.label}</b>
            </button>
          ))}
        </div>
      </section>
      <section className="pixel-map-info" aria-live="polite">
        <p className="pixel-map-info__eyebrow">{selectedSpot ? "CURRENT OBSERVATION" : "AREA NOTES"}</p>
        <h2>{selectedZone?.name ?? "点击地图点位"}</h2>
        <p>{selectedZone?.description ?? "点位代表观察记录，不代表已确认的精确地点。"}</p>
        {selectedZone && <p className="pixel-map-info__note">{selectedZone.note}</p>}
      </section>
      {selectedSpot && selectedCat && <CatMapModal cat={selectedCat} spot={selectedSpot} onClose={() => setSelectedSpot(null)} />}
    </>
  );
}

function FallbackTown() {
  return (
    <div className="pixel-town-fallback" aria-hidden="true">
      <div className="pixel-town-fallback__river" />
      <div className="pixel-town-fallback__road pixel-town-fallback__road--main" />
      <div className="pixel-town-fallback__road pixel-town-fallback__road--side" />
      <div className="pixel-town-fallback__crosswalk" />
      <i className="pixel-building pixel-building--gate">猫猫门</i>
      <i className="pixel-building pixel-building--cafe">奶油站</i>
      <i className="pixel-building pixel-building--house-a">薄荷宅</i>
      <i className="pixel-building pixel-building--house-b">粉红屋</i>
      <i className="pixel-building pixel-building--bowl">黄碗</i>
      <i className="pixel-building pixel-building--garden">花园</i>
      <i className="pixel-tree pixel-tree--one" /><i className="pixel-tree pixel-tree--two" /><i className="pixel-tree pixel-tree--three" />
      <i className="pixel-bush pixel-bush--one" /><i className="pixel-bush pixel-bush--two" /><i className="pixel-bush pixel-bush--three" />
    </div>
  );
}
