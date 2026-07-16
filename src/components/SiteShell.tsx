import Link from "next/link";
import { Cat, Map, Network } from "lucide-react";

const links = [
  { href: "/collection", label: "Cats", icon: Cat },
  { href: "/map", label: "Map", icon: Map },
  { href: "/social", label: "Social", icon: Network },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <main className="page-wrap">{children}</main>
      <nav className="mobile-nav" aria-label="Primary navigation">
        {links.map(({ href, label, icon: Icon }) => (
          <Link href={href} key={href}><Icon size={18} /><span>{label}</span></Link>
        ))}
      </nav>
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</section>;
}
