"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copy blocked");
    }
    setTimeout(() => setLabel("Copy"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className="min-w-20 cursor-pointer rounded-full border border-zinc-900/25 px-4 py-1.5 text-sm font-semibold transition-colors hover:border-teal-700 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:border-white/30 dark:hover:border-teal-400 dark:hover:text-teal-300 dark:focus-visible:outline-teal-400"
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
