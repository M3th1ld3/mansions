"use client";

import { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export function EmailSignup({
  source = "site",
  compact = false,
}: {
  source?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      sendGAEvent("event", "newsletter_signup", { source });
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <p className="text-[#b8707e] text-sm font-medium tracking-wide">
        You&apos;re on the list. Welcome to the cycle. ☾
      </p>
    );
  }

  return (
    <div>
      {!compact && (
        <p className="text-[#9a8588] text-sm mb-3 font-medium">
          Follow the cycle — new mansions, essays, and collector previews.
        </p>
      )}
      <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
        <input
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          className="flex-1 min-w-0 bg-[#2a2123]/60 border border-[#4a3540]/40 rounded-xl px-4 py-2.5 text-sm text-[#e8dde0] placeholder:text-[#9a8588]/50 focus:outline-none focus:border-[#b8707e]/60 transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-gradient-to-r from-[#4a3540] to-[#2a2123] hover:from-[#6b4555] hover:to-[#3b2b30] text-[#e8dde0] text-[10px] font-black px-5 py-2.5 rounded-xl uppercase tracking-[0.15em] transition-all border border-[#7a4a58]/50 disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "..." : "Subscribe"}
        </button>
      </form>
      {status === "error" && (
        <p className="text-[#b8707e] text-xs mt-2">{message}</p>
      )}
    </div>
  );
}
