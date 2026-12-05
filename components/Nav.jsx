"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
      <div className="mx-auto flex max-w-[1320px] items-baseline px-6 py-3 sm:justify-end sm:px-10">
        <nav
          aria-label="Main"
          className="meta flex flex-wrap items-baseline gap-x-4 gap-y-1"
        >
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
