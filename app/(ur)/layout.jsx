import "../globals.css";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { getContent } from "@/lib/i18n";
import SiteShell from "@/components/SiteShell";

// Nastaliq is the script style Urdu readers expect. Self-hosted by Next at
// build time (no request to Google from the visitor's browser).
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-urdu",
});

const { site, about } = getContent("ur");

export const metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: about.metaDescription,
};

export default function UrduLayout({ children }) {
  return (
    <SiteShell lang="ur" className={nastaliq.variable}>
      {children}
    </SiteShell>
  );
}
