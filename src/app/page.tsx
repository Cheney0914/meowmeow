import Link from "next/link";
import { Broadcast } from "@/components/Broadcast";
import { PageIntro, SiteShell } from "@/components/SiteShell";

export default function Home() {
  return <SiteShell><PageIntro eyebrow="CAT BUREAU · COMMUNITY OBSERVATION LOG" title="CAT BUREAU"><p>已收录 8 位小区居民。精确地点与活动时间尚待确认；请用温和的距离继续观察。</p></PageIntro><Broadcast /><section className="quick-links"><Link href="/collection"><b>CATDEX</b><small>查看 8 位居民档案</small></Link><Link className="map-entry-card" href="/map"><b>小区地图载入中</b><small>查看猫猫出没点</small><strong>进入小区地图 →</strong></Link><Link href="/social"><b>SOCIAL TIES</b><small>查看已知关系与饭碗纠纷</small></Link></section></SiteShell>;
}
