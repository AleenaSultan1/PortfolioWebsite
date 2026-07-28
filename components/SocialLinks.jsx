import { site } from "@/lib/content";

const icons = {
  email: (
    <path d="M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11A1.5 1.5 0 0119.5 19h-15A1.5 1.5 0 013 17.5v-11zm1.2.3L12 12l7.8-5.2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  github: (
    <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" strokeLinejoin="round" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 10v7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  twitter: (
    <path d="M4 4l7.5 9.5M4 20l6.3-7M20 4l-6.3 7M20 20l-7.5-9.5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  scholar: (
    <path d="M12 3L1 8.5 12 14l9-4.5V15M6 11v4c0 1.1 2.7 3 6 3s6-1.9 6-3v-4" strokeLinecap="round" strokeLinejoin="round" />
  ),
};

export default function SocialLinks() {
  const entries = [
    { key: "email", href: site.email ? `mailto:${site.email}` : "", label: "Email" },
    { key: "github", href: site.socials.github, label: "GitHub" },
    { key: "linkedin", href: site.socials.linkedin, label: "LinkedIn" },
    { key: "twitter", href: site.socials.twitter, label: "Twitter / X" },
    { key: "scholar", href: site.socials.scholar, label: "Google Scholar" },
  ].filter((e) => e.href);

  return (
    <div className="flex items-center gap-3">
      {entries.map((e) => (
        <a
          key={e.key}
          href={e.href}
          target={e.key === "email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={e.label}
          className="text-muted transition-colors hover:text-foreground"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {icons[e.key]}
          </svg>
        </a>
      ))}
    </div>
  );
}
