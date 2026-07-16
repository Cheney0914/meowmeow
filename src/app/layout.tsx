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

export const metadata: Metadata = {
  title: "Meoow Meoow | Cat Town",
  description: "A neighbourhood cat intelligence board and RPG collection.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
