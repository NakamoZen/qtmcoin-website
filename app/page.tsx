import Particles from "./components/Particles";
import Logo from "./components/Logo";
import TypeWriter from "./components/TypeWriter";
import AnimatedCounter from "./components/AnimatedCounter";
import HexStream from "./components/HexStream";
import DotNav from "./components/DotNav";

export default function Home() {
  return (
    <div className="relative flex flex-col grid-bg">
      <Particles />
      <div className="scanline" />
      <DotNav />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* HERO — full viewport */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="hero" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        <div className="fade-up fade-up-1 mb-4">
          <div className="hidden md:block"><Logo size={360} /></div>
          <div className="md:hidden"><Logo size={260} /></div>
        </div>

        <p className="fade-up fade-up-2 text-[11px] tracking-[0.4em] uppercase text-[var(--accent)] mb-8 opacity-70 text-center leading-6">
          Post-Quantum &middot; Hash-Based &middot; Lattice-Free
        </p>

        <div className="fade-up fade-up-3 h-6 text-[11px] md:text-[13px] tracking-wide text-[#8899aa] font-mono text-center">
          <TypeWriter
            texts={[
              "The first L1 chain with zero lattice dependency",
              "FIPS 205 signatures from genesis block",
              "CPU-mined. Fair launch. No premine.",
              "128-bit quantum security. Stateless signatures.",
              "Built on hash functions — nothing else.",
            ]}
          />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 flex flex-col items-center gap-2">
          <span className="text-[8px] tracking-[0.4em] uppercase text-[#334455]">scroll</span>
          <span className="float-down text-[#334455] text-lg">&#8595;</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — Numbers */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="numbers" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Hex stream decoration */}
        <div className="absolute top-8 left-0 right-0">
          <HexStream />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20 max-w-5xl">
          {/* Stat 1 */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={128} suffix="-bit" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Quantum Security
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={0} />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Lattice Dependency
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={7856} suffix="B" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Signature Size
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={0} suffix="%" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Premine
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-20 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-20" />

        {/* Sub-stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 md:gap-16 text-center">
          <div>
            <div className="text-[20px] font-light text-[#aabbcc] font-mono">FIPS 205</div>
            <div className="text-[8px] tracking-[0.3em] uppercase text-[#445566] mt-1">Signatures</div>
          </div>
          <div>
            <div className="text-[20px] font-light text-[#aabbcc] font-mono">FIPS 202</div>
            <div className="text-[8px] tracking-[0.3em] uppercase text-[#445566] mt-1">Block Hash</div>
          </div>
          <div>
            <div className="text-[20px] font-light text-[#aabbcc] font-mono">RandomX</div>
            <div className="text-[8px] tracking-[0.3em] uppercase text-[#445566] mt-1">CPU Mining</div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — Crypto Stack Visualization */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="architecture" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        <h2 className="text-[10px] tracking-[0.5em] uppercase text-[var(--accent)] mb-16 opacity-60">
          Cryptographic Architecture
        </h2>

        <div className="flex flex-col gap-1 font-mono max-w-2xl w-full">
          {/* Layer 1 */}
          <div className="group relative border border-[#1a2a3a] hover:border-[var(--accent)] transition-all duration-500 p-6 rounded-sm hover:bg-[rgba(0,229,160,0.02)]">
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">SIGNATURES</span>
              <span className="text-[9px] text-[#445566]">LAYER 01</span>
            </div>
            <div className="mt-3 text-[20px] font-light text-[#ddeeff]">SPHINCS+</div>
            <div className="mt-1 text-[10px] text-[#556677] tracking-wide">
              SLH-DSA-SHA2-128s &middot; FIPS 205 &middot; Hash-based &middot; Stateless &middot; No lattice math
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[28px] text-[#1a2a3a] group-hover:text-[var(--accent)] transition-colors opacity-30">
              &#x2588;&#x2588;
            </div>
          </div>

          {/* Layer 2 */}
          <div className="group relative border border-[#1a2a3a] hover:border-[var(--accent)] transition-all duration-500 p-6 rounded-sm hover:bg-[rgba(0,229,160,0.02)]">
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">BLOCK HASH</span>
              <span className="text-[9px] text-[#445566]">LAYER 02</span>
            </div>
            <div className="mt-3 text-[20px] font-light text-[#ddeeff]">SHA-3 Keccak</div>
            <div className="mt-1 text-[10px] text-[#556677] tracking-wide">
              FIPS 202 &middot; Sponge construction &middot; Structural diversity from SHA-2
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[28px] text-[#1a2a3a] group-hover:text-[var(--accent)] transition-colors opacity-30">
              &#x2588;&#x2588;
            </div>
          </div>

          {/* Layer 3 */}
          <div className="group relative border border-[#1a2a3a] hover:border-[var(--accent)] transition-all duration-500 p-6 rounded-sm hover:bg-[rgba(0,229,160,0.02)]">
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">CONSENSUS</span>
              <span className="text-[9px] text-[#445566]">LAYER 03</span>
            </div>
            <div className="mt-3 text-[20px] font-light text-[#ddeeff]">RandomX PoW</div>
            <div className="mt-1 text-[10px] text-[#556677] tracking-wide">
              CPU-only &middot; ASIC-resistant &middot; 2GB memory-hard &middot; Monero merge-mined
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[28px] text-[#1a2a3a] group-hover:text-[var(--accent)] transition-colors opacity-30">
              &#x2588;&#x2588;
            </div>
          </div>

          {/* Layer 4 */}
          <div className="group relative border border-[#1a2a3a] hover:border-[var(--accent)] transition-all duration-500 p-6 rounded-sm hover:bg-[rgba(0,229,160,0.02)]">
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">KEY EXCHANGE</span>
              <span className="text-[9px] text-[#445566]">LAYER 04</span>
            </div>
            <div className="mt-3 text-[20px] font-light text-[#ddeeff]">HQC</div>
            <div className="mt-1 text-[10px] text-[#556677] tracking-wide">
              Code-based KEM &middot; FIPS 207 (planned) &middot; Not lattice &middot; Forward secrecy
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[28px] text-[#1a2a3a] group-hover:text-[var(--accent)] transition-colors opacity-30">
              &#x2588;&#x2588;
            </div>
          </div>
        </div>

        {/* Bottom label */}
        <div className="mt-8 text-[8px] tracking-[0.4em] uppercase text-[#334455]">
          Every layer is hash-based or code-based &middot; Zero lattice dependency
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 4 — Terminal + Links */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="terminal" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Terminal window */}
        <div className="max-w-xl w-full border border-[#1a2a3a] rounded-md overflow-hidden mb-20">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-2 bg-[#0a1020] border-b border-[#1a2a3a]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] opacity-60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e] opacity-60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840] opacity-60" />
            <span className="ml-3 text-[9px] tracking-[0.2em] text-[#445566]">qtmcoin-node</span>
          </div>
          {/* Terminal body */}
          <div className="p-5 bg-[#060b18] font-mono text-[11px] leading-6">
            <div className="text-[#445566]">$ qtm info</div>
            <div className="text-[#667788] mt-2">
              <span className="text-[var(--accent)]">chain</span>
              {"     "}qtmcoin mainnet
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">sig</span>
              {"       "}SPHINCS+ SLH-DSA-SHA2-128s (FIPS 205)
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">hash</span>
              {"      "}SHA-3 Keccak-256 (FIPS 202)
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">pow</span>
              {"       "}RandomX v1.1.4 (CPU-only)
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">merge</span>
              {"     "}Monero (XMR) compatible
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">block</span>
              {"     "}4 MB / 30s
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">lattice</span>
              {"   "}0 dependencies
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">premine</span>
              {"   "}0%
            </div>
            <div className="text-[#667788]">
              <span className="text-[var(--accent)]">framework</span>
              {" "}Substrate (Rust)
            </div>
            <div className="mt-3 text-[#445566]">
              $ <span className="cursor-blink text-[var(--accent)]">|</span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-[11px] tracking-[0.3em] uppercase mb-6">
          <a
            href="https://github.com/qtmcoin/qtmcoin"
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow text-[#667788] flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <span className="text-[#1a2a3a]">/</span>
          <a
            href="https://github.com/NakamoZen/qtmcoin-docs"
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow text-[#667788] flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6zm2-6h8v2H8v-2zm0-4h8v2H8v-2z" />
            </svg>
            Docs
          </a>
          <span className="text-[#1a2a3a]">/</span>
          <a
            href="https://x.com/QTMCoin0x"
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow text-[#667788] flex items-center gap-2"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Twitter
          </a>
        </div>

        {/* Email hint */}
        <div className="text-[9px] tracking-[0.3em] text-[#334455] mt-4">
          contact@qtmcoin.com
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center border-t border-[#0d1a2a]">
        <div className="mb-3">
          <HexStream />
        </div>
        <p className="text-[8px] tracking-[0.4em] uppercase text-[#223344]">
          &copy; 2026 qtmcoin &middot; Hash-based &middot; Lattice-free &middot; Quantum-proof
        </p>
      </footer>
    </div>
  );
}
