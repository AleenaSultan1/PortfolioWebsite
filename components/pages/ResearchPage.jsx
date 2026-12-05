import PageHeader from "@/components/PageHeader";
import LinkRow from "@/components/LinkRow";
import { getContent, label, t } from "@/lib/i18n";

// Bold the site owner's name wherever it appears in an author list.
function Authors({ authors, me }) {
  if (!me || !authors.includes(me)) return authors;
  const [before, ...rest] = authors.split(me);
  return (
    <>
      {before}
      <strong className="font-semibold">{me}</strong>
      {rest.join(me)}
    </>
  );
}

function Citation({ o, me, lang }) {
  return (
    <li>
      <Authors authors={o.authors} me={me} />{" "}
      {o.type && <span className="meta">{label(lang, o.type)}. </span>}
      {o.title && <span lang="en">“{o.title}.” </span>}
      {[o.venue, o.year].filter(Boolean).map((v, n) => (
        <span key={n}>
          {n > 0 && ", "}
          <span className="meta text-foreground/80">{v}</span>
        </span>
      ))}
      {(o.venue || o.year) && ". "}
      {o.status && <span className="meta">[{label(lang, o.status)}]</span>}{" "}
      <LinkRow links={o.links} lang={lang} />
    </li>
  );
}

export default function ResearchPage({ lang = "en" }) {
  const { research, researchIntro, site } = getContent(lang);
  const s = t(lang);
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <PageHeader title={s.titles.research} intro={researchIntro} />

      <div className="space-y-6">
        {research.map((r, i) => (
          <article key={i} id={r.slug} className="scroll-mt-24">
            <h2 className="text-2xl font-semibold leading-snug">{r.title}</h2>
            <p className="meta mt-1">
              {[label(lang, r.status), r.period, r.context].filter(Boolean).join(" · ")}
            </p>

            <div className="mt-3 space-y-4">
              {r.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>

            {r.outputs?.length > 0 && (
              <ul className="mt-4 space-y-3 border-s border-border ps-4 text-[0.95em]">
                {r.outputs.map((o, k) => (
                  <Citation key={k} o={o} me={site.citationName} lang={lang} />
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
