"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "numbers", label: "Numbers" },
  { id: "architecture", label: "Architecture" },
  { id: "terminal", label: "Terminal" },
];

export default function DotNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = els.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.4 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-5">
      {sections.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          className="group relative flex items-center"
        >
          {/* Label tooltip */}
          <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity text-[8px] tracking-[0.2em] uppercase text-[#667788] whitespace-nowrap pointer-events-none">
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
        </a>
      ))}
    </nav>
  );
}
