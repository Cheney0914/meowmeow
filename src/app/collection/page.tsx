import { CatCard } from "@/components/CatCard";
import { PageIntro, SiteShell } from "@/components/SiteShell";
import { cats } from "@/data/cats";
import { KusamaSpotlight } from "@/components/KusamaSpotlight";

export default function CollectionPage() { return <SiteShell><KusamaSpotlight /><PageIntro eyebrow="CATDEX · LITTLE TOWN EDITION" title="CATDEX"><p>已收录 8 位小区居民；每张卡记录一段正在持续更新的本地观察。</p></PageIntro><section className="collection-grid">{cats.map((cat) => <CatCard cat={cat} key={cat.id} />)}</section></SiteShell>; }
