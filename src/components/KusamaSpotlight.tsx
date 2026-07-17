import Link from "next/link";
import { PixelCatSprite } from "@/components/PixelCatSprite";
import { cats } from "@/data/cats";

export function KusamaSpotlight() {
  return (
    <section className="kusama-spotlight mewmew-intro" aria-labelledby="mewmew-title">
      <header className="kusama-spotlight__header">
        <p>MEWMEW · CAT OBSERVATION ATLAS</p>
        <span aria-hidden="true">✦</span>
      </header>
      <div className="mewmew-intro__content">
        <section className="mewmew-cast" aria-label="八位园区猫猫居民">
          <p className="mewmew-cast__label">RESIDENTS / 08</p>
          <i className="mewmew-cast__deco mewmew-cast__deco--paw" aria-hidden>● ●<br />● ●</i>
          <i className="mewmew-cast__deco mewmew-cast__deco--star" aria-hidden>✦</i>
          <i className="mewmew-cast__deco mewmew-cast__deco--flower" aria-hidden>✿</i>
          <div className="mewmew-cast__tiles" aria-hidden />
          {cats.map((cat) => (
            <div className={`mewmew-cast__cat mewmew-cast__cat--${cat.id}`} key={cat.id}>
              <PixelCatSprite id={cat.id} name={cat.name} />
              <span>{cat.name}</span>
            </div>
          ))}
          <div className="mewmew-cast__bowl" aria-label="黄色碗案发现场"><i /> <span>!</span></div>
        </section>
        <div className="kusama-spotlight__story">
          <p className="mewmew-intro__eyebrow">HELLO, LITTLE TOWN</p>
          <h1 id="mewmew-title">MewMew</h1>
          <p className="mewmew-intro__subtitle">一份给园区猫猫居民做的可爱观察图鉴。</p>
          <p className="mewmew-intro__description">记录 8 位猫猫的性格、出没点、投喂距离、饭碗纠纷和猫际关系。</p>
          <div className="mewmew-intro__actions">
            <Link href="/map">查看地图 <span>View Map</span></Link>
            <Link href="/cats">查看猫猫 <span>View Cats</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
