import { PixelMapView } from "@/components/map/PixelMapView";
import { PageIntro, SiteShell } from "@/components/SiteShell";

export default function MapPage() {
  return <SiteShell><div className="map-page"><PageIntro eyebrow="CAT BUREAU · TOWN INTEL" title="猫猫小镇地图"><p>点击出没点，查看猫猫临时情报卡。</p></PageIntro><PixelMapView /><aside className="map-legend" aria-label="地图状态图例"><span>爪爪执法</span><span>谨慎进食</span><span>饭碗纠纷</span><span>待观察</span></aside></div></SiteShell>;
}
