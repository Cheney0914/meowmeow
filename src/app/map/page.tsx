import { PixelMapView } from "@/components/map/PixelMapView";
import { PageIntro, SiteShell } from "@/components/SiteShell";

export default function MapPage() {
  return <SiteShell mainClassName="map-main"><div className="map-page"><PageIntro eyebrow="MEWMEW · LIVE OBSERVATION" title="Gem Garden Cat Map"><p>Drag to explore the garden. Tap a sighting point to open a temporary field card.</p></PageIntro><PixelMapView /></div></SiteShell>;
}
