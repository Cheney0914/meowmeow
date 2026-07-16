"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PixelButton } from "@/components/PixelUI";

export function QuoteButton({ quotes }: { quotes: string[] }) {
  const [quote, setQuote] = useState(quotes[0]);
  return <div className="quote-button"><p>“{quote}”</p><PixelButton variant="yellow" onClick={() => setQuote(quotes[Math.floor(Math.random() * quotes.length)])}><Sparkles size={14} /> New line</PixelButton></div>;
}
