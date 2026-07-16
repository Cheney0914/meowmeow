import Link from "next/link";
import { PageIntro, SiteShell } from "@/components/SiteShell";

const relationships = [
  { left:"白嗓门", leftId:"white-voice", right:"橘白警戒员", rightId:"orange-white", label:"饭碗纠纷", note:"白嗓门会抢橘白警戒员的饭；黄色碗原本是为橘白准备的。" },
  { left:"小白一号", leftId:"little-white-1", right:"小白二号", rightId:"little-white-2", label:"白猫小分队", note:"至少两只小白猫，仍需通过外观与出没记录继续区分。" },
  { left:"小黑煤球", leftId:"little-black", right:"白手套", rightId:"white-gloves", label:"黑猫小分队", note:"两位小型黑猫观察对象，其中白手套具有白爪特征。" },
  { left:"黑老板", leftId:"black-boss", right:"人类", label:"爪爪执法", note:"不怕人靠近，但可能用爪子提醒人类保持礼貌距离。" },
  { left:"奶牛巡逻员", leftId:"cow-patrol", right:"人类", label:"保持距离后可进食", note:"放下食物后，人类稍微离开一点，它会来吃。" }
];

export default function SocialPage() {
  return <SiteShell><PageIntro eyebrow="CAT BUREAU · KNOWN RELATIONSHIPS" title="SOCIAL TIES"><p>只收录已观察到的关系；未知部分继续标记为待观察。</p></PageIntro><section className="relation-list"><p>已知关系 / 5 条</p>{relationships.map((relation) => <div key={relation.label}><Link href={`/cats/${relation.leftId}`}>{relation.left}</Link><em>↔</em>{relation.rightId ? <Link href={`/cats/${relation.rightId}`}>{relation.right}</Link> : <b>{relation.right}</b>}<strong>{relation.label}</strong><small>{relation.note}</small></div>)}</section></SiteShell>;
}
