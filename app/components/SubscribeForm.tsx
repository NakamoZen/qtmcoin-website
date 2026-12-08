"use client";

import { useState, useCallback } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email || status === "sending") return;
      setStatus("sending");

      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("ok");
        setEmail("");
      } catch {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    },
    [email, status]
  );

  return (
    <form onSubmit={submit} className="subscribe-form">
      <div className="subscribe-input-wrap">
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "sending" || status === "ok"}
          className="subscribe-input"
        />
        <button
          type="submit"
          disabled={status === "sending" || status === "ok"}
          className="subscribe-btn"
        >
          {status === "sending"
            ? "..."
            : status === "ok"
              ? "Subscribed"
              : status === "error"
                ? "Retry"
                : "Subscribe"}
        </button>
      </div>
      {status === "ok" && (
        <p className="text-[11px] text-[var(--accent)] mt-3 tracking-wide">
          Thank you for subscribing. We&apos;ll keep you posted.
        </p>
      )}
      {status === "error" && (
        <p className="text-[11px] text-red-400 mt-3 tracking-wide">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
