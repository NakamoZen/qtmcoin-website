"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(6,11,24,0.9)] backdrop-blur-xl border-b border-[rgba(26,42,58,0.6)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left */}
        <a href="#hero" className="font-mono text-[15px] tracking-[0.08em] text-[#ddeeff] hover:text-white transition-colors">
          qtmcoin
        </a>

        {/* Right */}
        <div className="flex items-center gap-5">
          {/* Devnet Live */}
          <span className="hidden md:inline-flex items-center gap-[6px] text-[9px] tracking-[0.1em] uppercase text-[#445566] px-3 py-1 border border-[#1a2a3a] rounded-full">
            <span className="devnet-dot" />
            <span className="text-[#556677]">Devnet Live</span>
          </span>

          <a
            href="https://qtmcoin.github.io/docs-site/docs/getting-started/mining"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-[0.02em] text-[var(--accent)] hover:text-white transition-colors font-medium"
          >
            Mine
          </a>
          <a
            href="https://github.com/qtmcoin/qtmcoin-wallet"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-[0.02em] text-[#778899] hover:text-white transition-colors"
          >
            Wallet
          </a>
          <a
            href="https://qtmcoin.github.io/qtmcoin-explorer/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-[0.02em] text-[#778899] hover:text-white transition-colors"
          >
            Explorer
          </a>
          <a
            href="https://qtmcoin.github.io/docs-site/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-[0.02em] text-[#778899] hover:text-white transition-colors"
          >
            Docs
          </a>
          <a
            href="https://x.com/QTMCoin0x"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-[0.02em] text-[#778899] hover:text-white transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
      {/* Accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,229,160,0.12)] to-transparent" />
    </nav>
  );
}
