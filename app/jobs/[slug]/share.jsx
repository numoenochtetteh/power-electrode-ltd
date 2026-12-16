"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export default function Share() {
  const [label, setLabel] = useState("Share");
  async function share() {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setLabel("Link copied");
    } catch (error) {
      if (error.name !== "AbortError") window.prompt("Copy this job link", url);
    }
  }
  return (
    <button type="button" onClick={share} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold hover:border-orange-400">
      <Share2 size={17} /><span aria-live="polite">{label}</span>
    </button>
  );
}
