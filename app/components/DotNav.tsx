"use client";

import { useEffect, useState, useCallback } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "highlights", label: "Standards" },
  { id: "numbers", label: "Numbers" },
  { id: "why", label: "Why" },
  { id: "subscribe", label: "Subscribe" },
  { id: "get-started", label: "Start" },
  { id: "terminal", label: "Terminal" },
];

export default function DotNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const elMap = new Map<Element, number>();
    sections.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (el) elMap.set(el, i);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = elMap.get(entry.target);
            if (idx !== undefined) setActive(idx);
          }
        });
      },
      { threshold: 0.3 }
    );

    elMap.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <nav className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-1">
      {sections.map((s, i) => (
        <button
          key={s.id}
          onClick={() => scrollTo(s.id)}
          aria-label={s.label}
          className="group relative flex items-center justify-center w-10 h-10 cursor-pointer"
        >
          {/* Label tooltip */}
          <span className="absolute right-10 opacity-0 group-hover:opacity-100 transition-opacity text-[8px] tracking-[0.2em] uppercase text-[#667788] whitespace-nowrap pointer-events-none">
            {s.label}
          </span>
          {/* Dot */}
          <span
            className={`block rounded-full transition-all duration-300 ${
              active === i
                ? "w-2.5 h-2.5 bg-[var(--accent)] shadow-[0_0_8px_rgba(0,229,160,0.6)]"
                : "w-1.5 h-1.5 bg-[#334455] group-hover:bg-[#667788]"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}
