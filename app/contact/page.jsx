import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/content";

// TODO: default wording, replace with your own if you like.
const intro =
  "The best way to reach me is by email. I'm happy to talk about research, collaborations, or projects.";

export const metadata = { title: "Contact", description: intro };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <PageHeader title="Contact" intro={intro} />

      {site.email && (
        <p>
          <span className="meta">email</span>{" "}
          <a href={`mailto:${site.email}`} className="link-underline">
            {site.email}
          </a>
        </p>
      )}
      <p className="mt-3">
        <SocialLinks />
      </p>
    </div>
  );
}
