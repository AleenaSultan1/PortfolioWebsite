import { getContent } from "@/lib/i18n";
import LinkRow from "./LinkRow";

export default function SocialLinks({ className = "", lang = "en" }) {
  const { site } = getContent(lang);
  const links = [
    { label: "Email", href: site.email ? `mailto:${site.email}` : "" },
    { label: "GitHub", href: site.socials.github },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "Twitter / X", href: site.socials.twitter },
    { label: "Google Scholar", href: site.socials.scholar },
  ];
  return <LinkRow links={links} className={className} lang={lang} />;
}
