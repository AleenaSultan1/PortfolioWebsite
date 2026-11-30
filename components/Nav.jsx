"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "about" },
  { href: "/research", label: "research" },
  { href: "/projects", label: "projects" },
  { href: "/experience", label: "experience" },
  { href: "/contact", label: "contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-6 py-3 sm:px-10">
        <Link href="/" className="font-semibold text-highlight">
          {site.name}
        </Link>
        <nav className="meta flex flex-wrap items-baseline gap-x-4 gap-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={
                isActive(l.href)
                  ? "text-highlight underline decoration-highlight underline-offset-4"
                  : "hover:text-foreground"
              }
            >
              {l.label}
            </Link>
          ))}
          <span className="text-border" aria-hidden>
            |
          </span>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
