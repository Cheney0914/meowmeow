"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cat, Map } from "lucide-react";

const links = [
  { href: "/map", label: "Map", icon: Map },
  { href: "/cats", label: "Cats", icon: Cat },
];

export function SiteShell({ children, mainClassName = "", showNav = true }: { children: React.ReactNode; mainClassName?: string; showNav?: boolean }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <main className={`page-wrap ${mainClassName}`.trim()}>{children}</main>
      {showNav && <nav className="mobile-nav" aria-label="Primary navigation">
        {links.map(({ href, label, icon: Icon }) => (
          <Link href={href} key={href} className={pathname === href || (href === "/cats" && pathname.startsWith("/cats/")) ? "is-active" : undefined} aria-current={pathname === href || (href === "/cats" && pathname.startsWith("/cats/")) ? "page" : undefined}><Icon size={18} aria-hidden="true" /><span>{label}</span></Link>
        ))}
      </nav>}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</section>;
}
