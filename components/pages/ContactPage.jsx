import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import CopyEmail from "@/components/CopyEmail";
import { getContent, localizeHref, t } from "@/lib/i18n";

function Row({ label, children }) {
  return (
    <div className="grid gap-x-5 gap-y-0.5 border-t border-border py-3 sm:grid-cols-[9rem_1fr]">
      <dt className="meta pt-[0.25em]">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function ContactPage({ lang = "en" }) {
  const { about, contact, research, site } = getContent(lang);
  const s = t(lang);
  const hasSocials = Object.values(site.socials).some(Boolean);

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <PageHeader title={s.titles.contact} intro={contact.intro} />

      {site.email && (
        <p className="text-2xl sm:text-3xl">
          <a href={`mailto:${site.email}`} className="link-underline" dir="ltr">
            {site.email}
          </a>{" "}
          <CopyEmail email={site.email} labels={{ copy: s.copy, copied: s.copied }} />
        </p>
      )}

      <dl className="mt-4 border-b border-border">
        {contact.details?.map((d) => (
          <Row key={d.label} label={d.label}>
            {d.text}
          </Row>
        ))}

        {about.focus?.length > 0 && (
          <Row label={s.contactRows.askMe}>
            {about.focus.map((f, i) => (
              <span key={i}>
                {i > 0 && (lang === "ur" ? "، " : ", ")}
                {f.emoji && <span aria-hidden>{f.emoji} </span>}
                {f.label}
              </span>
            ))}
          </Row>
        )}

        {research.length > 0 && (
          <Row label={s.contactRows.workingOn}>
            <ul className="space-y-1">
              {research.map((r) => (
                <li key={r.title}>
                  <Link href={localizeHref(lang, `/research#${r.slug}`)} className="link-underline">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {hasSocials && (
          <Row label={s.contactRows.elsewhere}>
            <SocialLinks lang={lang} />
          </Row>
        )}
      </dl>
    </div>
  );
}
