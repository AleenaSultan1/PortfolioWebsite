"use client";

import { useState } from "react";

export default function CopyEmail({ email, labels = { copy: "copy", copied: "copied" } }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {}
  };

  return (
    <button
      onClick={copy}
      className="meta cursor-pointer hover:text-foreground"
      aria-live="polite"
    >
      [{copied ? labels.copied : labels.copy}]
    </button>
  );
}
