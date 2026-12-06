"use client";

import { useEffect, useRef } from "react";

export default function HexStream() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars = "0123456789abcdef";
    const cols = 80;
    let frame = 0;

    const interval = setInterval(() => {
      let line = "";
      for (let i = 0; i < cols; i++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      // Insert visual markers
      const pos = (frame * 7) % cols;
      line = line.slice(0, pos) + "████" + line.slice(pos + 4);

      el.textContent = line;
      frame++;
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={ref}
      className="text-[9px] tracking-[0.15em] text-[var(--accent)] opacity-20 font-mono whitespace-nowrap overflow-hidden"
    />
  );
}
