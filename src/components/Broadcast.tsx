"use client";

import { useState } from "react";
import { Radio, RefreshCw } from "lucide-react";
import { cats } from "@/data/cats";

export function Broadcast() {
  const [index, setIndex] = useState(0);
  const cat = cats[index];
  const refresh = () => setIndex((current) => (current + 1 + Math.floor(Math.random() * (cats.length - 1))) % cats.length);
  return <section className="broadcast panel"><div className="broadcast-icon"><Radio size={22} /></div><div><p className="eyebrow">CAT BUREAU RADIO · 8 RESIDENTS LOGGED</p><blockquote>“{cat.quotes[index % cat.quotes.length]}”</blockquote><p className="broadcast-source">— {cat.name}, {cat.nickname} · 黄色碗原本给橘白警戒员，白嗓门哇哇叫后把饭吃了。</p></div><button onClick={refresh} className="icon-button" aria-label="切换猫咪广播"><RefreshCw size={18} /></button></section>;
}
