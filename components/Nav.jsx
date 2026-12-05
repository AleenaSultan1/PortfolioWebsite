"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { counterpartPath, localizeHref, t } from "@/lib/i18n";
import ThemeToggle from "./ThemeToggle";

const pages = ["/", "/research", "/projects", "/experience", "/contact"];
const keys = ["about", "research", "projects", "experience", "contact"];

export default function Nav({ lang = "en" }) {
  const pathname = usePathname() || "/";
  const s = t(lang);
  const isActive = (href) => {
    const local = localizeHref(lang, href);
    return href === "/" ? pathname === local : pathname.startsWith(local);
  };

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-[1320px] items-baseline px-6 py-3 sm:justify-end sm:px-10">
        <nav
          aria-label={lang === "ur" ? "مرکزی" : "Main"}
          className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.7875rem] font-bold text-muted"
        >
          {pages.map((href, i) => (
            <Link
              key={href}
              href={localizeHref(lang, href)}
              aria-current={isActive(href) ? "page" : undefined}
              className={
                isActive(href)
                  ? "text-highlight underline decoration-highlight underline-offset-4"
                  : "hover:text-foreground"
              }
            >
              {s.nav[keys[i]]}
            </Link>
          ))}
          <span className="text-border" aria-hidden>
            |
          </span>
          {/* Plain <a>: the two languages use separate root layouts. */}
          <a
            href={counterpartPath(lang, pathname)}
            lang={s.switchToLang}
            hrefLang={s.switchToLang}
            className="text-highlight hover:underline"
          >
            {s.switchTo}
          </a>
          <ThemeToggle
            labels={{
              dark: s.themeDark,
              light: s.themeLight,
              toDark: s.themeToDark,
              toLight: s.themeToLight,
            }}
          />
        </nav>
      </div>
    </header>
  );
}
