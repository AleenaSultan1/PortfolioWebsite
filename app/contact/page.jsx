import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import CopyEmail from "@/components/CopyEmail";
import { about, contact, research, site } from "@/lib/content";

export const metadata = { title: "Contact", description: contact.intro };

function Row({ label, children }) {
  return (
    <div className="grid gap-x-5 gap-y-0.5 border-t border-border py-3 sm:grid-cols-[9rem_1fr]">
      <dt className="meta pt-[0.25em]">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  const hasSocials = Object.values(site.socials).some(Boolean);

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <PageHeader title="Contact" intro={contact.intro} />

      {site.email && (
        <p className="text-2xl sm:text-3xl">
          <a href={`mailto:${site.email}`} className="link-underline">
            {site.email}
          </a>{" "}
          <CopyEmail email={site.email} />
        </p>
      )}

      <dl className="mt-4 border-b border-border">
        {contact.details?.map((d) => (
          <Row key={d.label} label={d.label}>
            {d.text}
          </Row>
        ))}

        {about.focus?.length > 0 && (
          <Row label="ask me about">
            {about.focus.map((f, i) => (
              <span key={f.label}>
                {i > 0 && ", "}
                {f.emoji && <span aria-hidden>{f.emoji} </span>}
                {f.label}
              </span>
            ))}
          </Row>
        )}

        {research.length > 0 && (
          <Row label="working on">
            <ul className="space-y-1">
              {research.map((r) => (
                <li key={r.title}>
                  <Link href="/research" className="link-underline">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {hasSocials && (
          <Row label="elsewhere">
            <SocialLinks />
          </Row>
        )}
      </dl>
    </div>
  );
}
