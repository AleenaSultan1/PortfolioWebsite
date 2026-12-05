"use client";

import { useEffect, useState } from "react";

const DEFAULT_LABELS = {
  dark: "dark",
  light: "light",
  toDark: "Switch to dark mode",
  toLight: "Switch to light mode",
};

export default function ThemeToggle({ labels = DEFAULT_LABELS }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
  };

  // Stable placeholder until mounted, to avoid a hydration mismatch.
  if (!mounted) {
    return <span className="inline-block w-[3.5ch]" aria-hidden />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? labels.toLight : labels.toDark}
      className="cursor-pointer text-muted hover:text-foreground"
    >
      {dark ? labels.light : labels.dark}
    </button>
  );
}
