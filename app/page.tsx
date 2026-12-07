import Particles from "./components/Particles";
import Logo from "./components/Logo";
import TypeWriter from "./components/TypeWriter";
import AnimatedCounter from "./components/AnimatedCounter";
import HexStream from "./components/HexStream";
import DotNav from "./components/DotNav";
import Navbar from "./components/Navbar";
import CopyTerminal from "./components/CopyTerminal";

const highlights = [
  { value: "FIPS 205", label: "Signatures", detail: "NIST PQC Standard" },
  { value: "FIPS 202", label: "Hash Function", detail: "SHA-3 Keccak" },
  { value: "100%", label: "CPU Mineable", detail: "No ASICs \u00b7 No GPUs" },
  { value: "0%", label: "Premine", detail: "Fair Launch" },
];

const reasons = [
  {
    title: "Quantum computers break ECDSA",
    desc: "Every blockchain using ECDSA signatures is at risk. qtmcoin uses NIST-standardized hash-based signatures with no algebraic attack surface.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Lattice schemes carry unknown risk",
    desc: "Most \"post-quantum\" projects rely on lattice assumptions only decades old. Hash-based security has centuries of cryptanalysis behind it.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "CPU mining keeps it fair",
    desc: "No ASIC farms, no GPU cartels. The network is secured by ordinary hardware, keeping decentralization real rather than theoretical.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    ),
  },
];

const features = [
  {
    num: "01",
    title: "Build from Source",
    description: "Clone, compile, and run qtmcoin with Rust nightly. Linux, macOS, Windows.",
    link: "https://qtmcoin.github.io/docs-site/docs/getting-started/build",
    audience: "Developer",
  },
  {
    num: "02",
    title: "Run a Node",
    description: "Start a local dev node or connect to mainnet. JSON-RPC on port 9944.",
    link: "https://qtmcoin.github.io/docs-site/docs/getting-started/run-a-node",
    audience: "Operator",
  },
  {
    num: "03",
    title: "Start Mining",
    description: "CPU-only mining. No special hardware required. Configure threads and coinbase.",
    link: "https://qtmcoin.github.io/docs-site/docs/getting-started/mining",
    audience: "Miner",
  },
  {
    num: "04",
    title: "Contributing",
    description: "Open source from day one. Code style, PR guidelines, and issue triage.",
    link: "https://qtmcoin.github.io/docs-site/docs/contributing",
    audience: "Community",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-col">
      <Particles />
      <div className="scanline" />
      <Navbar />
      <DotNav />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* HERO */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="hero" className="hero-gradient relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-20">
        <div className="hero-glow" />

        <div className="fade-up fade-up-1 mb-6 relative z-10">
          <div className="hidden md:block"><Logo size={380} /></div>
          <div className="md:hidden"><Logo size={260} /></div>
        </div>

        <p className="fade-up fade-up-2 text-[11px] tracking-[0.4em] uppercase text-[var(--accent)] mb-4 opacity-60 text-center leading-6 relative z-10">
          Post-Quantum &middot; Hash-Based &middot; Lattice-Free
        </p>

        <p className="fade-up fade-up-3 text-[15px] md:text-[17px] text-[#778899] font-sans max-w-[520px] text-center leading-8 mb-6 font-light relative z-10">
          The first Layer-1 blockchain built entirely on hash-based cryptography.
          CPU-mined. Fair launch. Zero lattice dependency.
        </p>

        <div className="fade-up fade-up-3 h-6 text-[11px] md:text-[13px] tracking-wide text-[#556677] font-mono text-center mb-10 relative z-10">
          <TypeWriter
            texts={[
              "Post-quantum from genesis block",
              "Built on hash functions — nothing else",
              "No premine. No VCs. No shortcuts.",
              "NIST FIPS 205 + FIPS 202",
            ]}
          />
        </div>

        <div className="fade-up fade-up-4 flex gap-4 flex-wrap justify-center relative z-10">
          <a
            href="https://qtmcoin.github.io/docs-site/docs/getting-started/build"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn-primary"
          >
            Get Started
          </a>
          <a
            href="https://github.com/qtmcoin/qtmcoin"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn-secondary"
          >
            GitHub &rarr;
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 z-10">
          <span className="text-[8px] tracking-[0.4em] uppercase text-[#334455]">scroll</span>
          <span className="float-down text-[#334455] text-lg">&#8595;</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* HIGHLIGHTS BAR */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="highlights" className="relative z-10 py-16 md:py-20 px-6 bg-[#060b18]">
        <div className="section-line-top" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 max-w-[900px] mx-auto">
          {highlights.map((h, i) => (
            <div key={i} className="highlight-cell text-center py-8 px-4 relative">
              <div className="font-mono text-[28px] md:text-[36px] font-light text-[var(--accent)] mb-2">
                {h.value}
              </div>
              <div className="text-[9px] tracking-[0.25em] uppercase text-[#556677] mb-1">
                {h.label}
              </div>
              <div className="text-[8px] tracking-[0.15em] uppercase text-[#2a3a4a]">
                {h.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* NUMBERS — Animated Counters */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="numbers" className="relative z-10 flex flex-col items-center justify-center py-24 md:py-32 px-6">
        <div className="section-line-top" />
        <div className="absolute top-8 left-0 right-0">
          <HexStream />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20 max-w-5xl">
          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] md:text-[42px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={128} suffix="-bit" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Quantum Security
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] md:text-[42px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={0} />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Lattice Dependency
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] md:text-[42px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={7856} suffix="B" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Signature Size
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="text-[36px] md:text-[42px] font-light text-[var(--accent)] font-mono">
              <AnimatedCounter end={0} suffix="%" />
            </div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-[#556677]">
              Premine
            </div>
          </div>
        </div>

        <div className="mt-20 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-20" />
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* WHY SECTION */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="why" className="relative z-10 py-24 md:py-32 px-6 why-gradient">
        <div className="section-line-top-blue" />
        <div className="text-center mb-14">
          <div className="text-[10px] tracking-[0.5em] uppercase text-[#00c8ff] opacity-40 mb-4">
            Why qtmcoin
          </div>
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[#ddeeff] tracking-tight">
            The quantum threat is not hypothetical
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto">
          {reasons.map((r, i) => (
            <div key={i} className="why-card group">
              <div className="text-[#00c8ff] opacity-40 group-hover:opacity-80 transition-opacity mb-5">
                {r.icon}
              </div>
              <h3 className="text-[15px] font-semibold text-[#ddeeff] mb-3">{r.title}</h3>
              <p className="text-[13px] text-[#667788] leading-7">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* FEATURES / DOCUMENTATION CARDS */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="get-started" className="relative z-10 py-24 md:py-32 px-6 features-gradient">
        <div className="section-line-top" />
        <div className="text-center mb-14">
          <div className="text-[10px] tracking-[0.5em] uppercase text-[var(--accent)] opacity-40 mb-4">
            Documentation
          </div>
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[#ddeeff] tracking-tight">
            Start building with qtmcoin
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[760px] mx-auto">
          {features.map((f) => (
            <a
              key={f.num}
              href={f.link}
              target="_blank"
              rel="noopener noreferrer"
              className="feature-card group"
            >
              <div className="feature-card-glow" />
              <div className="text-[9px] tracking-[0.2em] uppercase text-[#00c8ff] opacity-50 mb-2">
                {f.audience}
              </div>
              <div className="font-mono text-[40px] font-extralight text-[#131e35] group-hover:text-[rgba(0,229,160,0.3)] transition-colors leading-none mb-4">
                {f.num}
              </div>
              <div className="text-[15px] font-semibold text-[#ddeeff] mb-2">{f.title}</div>
              <div className="text-[13px] text-[#556677] leading-6">{f.description}</div>
            </a>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* QUICK START TERMINAL */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="terminal" className="relative z-10 py-24 md:py-32 px-6 bg-[#060b18]">
        <div className="section-line-top" />
        <div className="text-center mb-14">
          <div className="text-[10px] tracking-[0.5em] uppercase text-[var(--accent)] opacity-40 mb-4">
            Quick Start
          </div>
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[#ddeeff] tracking-tight">
            Up and running in 60 seconds
          </h2>
        </div>

        <CopyTerminal />

        {/* Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-[11px] tracking-[0.3em] uppercase mt-16">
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
            href="https://qtmcoin.github.io/docs-site/"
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
            href="https://qtmcoin.github.io/qtmcoin-explorer/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow text-[#667788] flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
            </svg>
            Explorer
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

        <div className="text-[9px] tracking-[0.3em] text-[#334455] mt-8 text-center">
          contact@qtmcoin.com
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-[#0d1a2a]">
        <div className="max-w-[960px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="text-[9px] tracking-[0.3em] uppercase text-[var(--accent)] opacity-40 mb-4">Documentation</div>
              <div className="flex flex-col gap-2">
                <a href="https://qtmcoin.github.io/docs-site/docs/getting-started/build" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Getting Started</a>
                <a href="https://qtmcoin.github.io/docs-site/docs/getting-started/run-a-node" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Run a Node</a>
                <a href="https://qtmcoin.github.io/docs-site/docs/getting-started/mining" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Mining Guide</a>
              </div>
            </div>
            <div>
              <div className="text-[9px] tracking-[0.3em] uppercase text-[var(--accent)] opacity-40 mb-4">Community</div>
              <div className="flex flex-col gap-2">
                <a href="https://github.com/qtmcoin/qtmcoin" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">GitHub</a>
                <a href="https://x.com/QTMCoin0x" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Twitter</a>
                <a href="https://github.com/qtmcoin/qtmcoin/issues" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Issues</a>
              </div>
            </div>
            <div>
              <div className="text-[9px] tracking-[0.3em] uppercase text-[var(--accent)] opacity-40 mb-4">More</div>
              <div className="flex flex-col gap-2">
                <a href="https://qtmcoin.github.io/docs-site/" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Documentation Portal</a>
                <a href="https://qtmcoin.github.io/qtmcoin-explorer/" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Block Explorer</a>
                <a href="https://qtmcoin.github.io/docs-site/docs/contributing" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#556677] hover:text-[var(--accent)] transition-colors">Contributing</a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-[#0d1a2a]">
            <HexStream />
            <p className="text-[8px] tracking-[0.4em] uppercase text-[#223344] text-center mt-4">
              &copy; 2026 qtmcoin &middot; Hash-based &middot; Lattice-free &middot; Quantum-proof
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
