"use client";

import { useState } from "react";

const commands = `git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data`;

export default function CopyTerminal() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(commands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto rounded-xl overflow-hidden border border-[#162035] shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
      {/* Title bar */}
      <div className="flex items-center gap-[6px] px-4 py-3 bg-[#0a1020] border-b border-[#162035]">
        <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f57] opacity-60" />
        <div className="w-[10px] h-[10px] rounded-full bg-[#febc2e] opacity-60" />
        <div className="w-[10px] h-[10px] rounded-full bg-[#28c840] opacity-60" />
        <span className="ml-2 text-[10px] tracking-[0.15em] text-[#334455] font-mono">terminal</span>
        <button
          onClick={handleCopy}
          className="ml-auto text-[10px] tracking-[0.08em] font-mono text-[var(--accent)] px-3 py-1 rounded border border-[rgba(0,229,160,0.15)] bg-[rgba(0,229,160,0.06)] hover:bg-[rgba(0,229,160,0.12)] hover:border-[rgba(0,229,160,0.3)] transition-all cursor-pointer"
        >
          {copied ? "\u2713 Copied" : "Copy"}
        </button>
      </div>
      {/* Body */}
      <div className="p-5 bg-[#0a0f1e] font-mono text-[12px] md:text-[13px] leading-7">
        <div className="text-[#556677]">$ git clone https://github.com/qtmcoin/qtmcoin.git</div>
        <div className="text-[#556677]">$ cd qtmcoin</div>
        <div className="text-[#556677]">$ cargo build --release</div>
        <div className="text-[#334455] mt-1">
          {"   "}Compiling qtmcoin-node v0.1.0
        </div>
        <div className="text-[var(--accent)]">
          {"    "}Finished `release` profile
        </div>
        <div className="text-[#556677] mt-3">
          $ ./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data
        </div>
        <div className="text-[#334455] mt-1">
          {"   "}Initializing genesis block...
        </div>
        <div className="text-[#334455]">
          {"   "}Node started on 127.0.0.1:9944
        </div>
        <div className="text-[var(--accent)]">
          {"   "}Ready to mine. Waiting for peers...
        </div>
        <div className="mt-3 text-[#445566]">
          $ <span className="cursor-blink text-[var(--accent)]">|</span>
        </div>
      </div>
    </div>
  );
}
