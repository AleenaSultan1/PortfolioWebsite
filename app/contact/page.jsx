import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/content";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageHeader
        title="Contact"
        intro="The best way to reach me is by email. I'm happy to talk about research, collaborations, or projects."
      />

      <div className="border-t border-border pt-8">
        {site.email && (
          <a
            href={`mailto:${site.email}`}
            className="link-underline text-2xl font-bold text-highlight"
          >
            {site.email}
          </a>
        )}

        <div className="mt-8">
          <p className="text-xs uppercase tracking-widest text-muted">
            Elsewhere
          </p>
          <div className="mt-3">
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}
