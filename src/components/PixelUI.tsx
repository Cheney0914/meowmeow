import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type PixelTone = "coral" | "mint" | "lilac" | "yellow" | "pink" | "sky";

export function PixelPanel({ title, tone = "surface", className, children, ...props }: HTMLAttributes<HTMLElement> & { title?: string; tone?: "surface" | PixelTone; children: ReactNode }) {
  return (
    <section className={clsx("pixel-panel", `pixel-panel--${tone}`, className)} {...props}>
      <i className="pixel-panel__corner pixel-panel__corner--one" aria-hidden />
      <i className="pixel-panel__corner pixel-panel__corner--two" aria-hidden />
      {title && <p className="pixel-panel__ribbon">{title}</p>}
      {children}
    </section>
  );
}

export function PixelButton({ variant = "coral", className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: PixelTone }) {
  return <button className={clsx("pixel-button", `pixel-button--${variant}`, className)} {...props}>{children}</button>;
}

export function PixelBadge({ tone = "yellow", className, children }: { tone?: PixelTone; className?: string; children: ReactNode }) {
  return <span className={clsx("pixel-badge", `pixel-badge--${tone}`, className)}>{children}</span>;
}

export function PixelStatBlocks({ value, tone = "closeness", label }: { value: number; tone?: "closeness" | "feeding" | "risk" | "territory"; label: string }) {
  return <div className="pixel-stat"><span>{label}</span><div aria-label={`${label} ${value} / 5`}>{Array.from({ length: 5 }, (_, index) => <i key={index} className={index < value ? `is-filled pixel-stat--${tone}` : ""} />)}</div></div>;
}
