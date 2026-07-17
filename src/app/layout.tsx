import type { Metadata } from "next";
import "./globals.css";
import "./tamagotchi.css";
import "./minimal-ui.css";
import "./core-pages.css";
import "./cat-profiles.css";
import "./kusama-spotlight.css";
import "./eight-bit-system.css";
import "./eight-bit-fixes.css";
import "./map-town.css";
import "./map-modal.css";
import "./map-avatar.css";
import "./mewmew-round1.css";
import "./mewmew-landing-refactor.css";
import "./motion-system.css";

export const metadata: Metadata = {
  title: "MewMew | 猫猫观察图鉴",
  description: "A pastel pixel observation atlas for eight neighbourhood cats.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
