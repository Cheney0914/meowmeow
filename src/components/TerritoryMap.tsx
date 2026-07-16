"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { getCatById } from "@/data/cats";
import { zones, Zone } from "@/data/zones";
import { PixelBadge, PixelPanel } from "@/components/PixelUI";

const placement: Record<string, string> = { "black-cat-area": "gate", "white-cat-area": "store", "feeding-conflict-zone": "flower", "unknown-observation-zone": "parking" };

export function TerritoryMap() {
  const [selected, setSelected] = useState<Zone | null>(zones[0]);
  return <div className="map-layout reference-map-layout"><section className="schematic reference-map" aria-label="Cat observation zones; select an area for intelligence"><p className="map-title">CAT BUREAU / OBSERVATION ZONES</p>{zones.map((zone) => <button onClick={() => setSelected(zone)} className={`map-zone reference-zone ${placement[zone.id]} ${selected?.id === zone.id ? "active" : ""}`} key={zone.id} aria-label={`查看 ${zone.name} 的观察情报`}><span className="zone-mark">✦</span><span>{zone.name}</span></button>)}</section>
  {selected && <PixelPanel className="zone-detail reference-zone-detail" title="LOCATION INTEL" tone="yellow"><button onClick={() => setSelected(null)} className="close-button" aria-label="Close location detail"><X size={17} /></button><p className="eyebrow">{selected.id.toUpperCase()}</p><h2>{selected.name}</h2><p>{selected.description}</p><div className="detail-rule" /><p className="detail-label">FREQUENT VISITORS</p><div className="cat-chips">{selected.cats.map((id) => { const cat = getCatById(id)!; return <PixelBadge tone="mint" key={id}>{cat.name}</PixelBadge>; })}</div><p className="detail-label">BEST WATCH TIME</p><strong>{selected.bestTime}</strong><p className="map-note">{selected.note}</p></PixelPanel>}</div>;
}
