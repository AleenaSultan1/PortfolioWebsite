import { lastUpdated, site } from "@/lib/content";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-6 border-t border-border">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-6 py-4 sm:px-10 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="meta">
          © {new Date().getFullYear()} {site.name}. Last updated {lastUpdated}.
        </p>
        <SocialLinks className="text-sm" />
      </div>
    </footer>
  );
}
