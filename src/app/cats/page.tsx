import { CatCard } from "@/components/CatCard";
import { PageIntro, SiteShell } from "@/components/SiteShell";
import { cats } from "@/data/cats";

export default function CatsPage() {
  return <SiteShell><PageIntro eyebrow="MEWMEW · CAT OBSERVATION ATLAS" title="猫猫图鉴"><p>已收录 8 位园区猫猫居民</p></PageIntro><section className="collection-grid">{cats.map((cat) => <CatCard cat={cat} key={cat.id} />)}</section></SiteShell>;
}
