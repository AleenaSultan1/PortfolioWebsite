import "../globals.css";
import { getContent } from "@/lib/i18n";
import SiteShell from "@/components/SiteShell";

const { site, about } = getContent("en");

export const metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: about.metaDescription,
};

export default function EnglishLayout({ children }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
