import PageHeader from "@/components/PageHeader";
import LinkRow from "@/components/LinkRow";
import { experience } from "@/lib/content";
import { slugify } from "@/lib/slug";

const intro = "Roles and professional work I've done outside the classroom.";

export const metadata = { title: "Experience", description: intro };

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <PageHeader title="Professional Experience" intro={intro} />

      <ol className="space-y-6">
        {experience.map((e, i) => (
          <li
            key={i}
            id={slugify(e.title)}
            className="scroll-mt-24 grid gap-x-5 gap-y-1 sm:grid-cols-[6.5rem_1fr]"
          >
            <span className="meta pt-[0.35em]">{e.period}</span>

            <div>
              <div className="flex items-center gap-3">
                {e.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={e.logo}
                    alt={`${e.org} logo`}
                    width={48}
                    height={48}
                    className="h-16 w-16 flex-none object-contain"
                  />
                )}
                <div>
                  <h2 className="text-xl font-semibold leading-snug">
                    {e.title}
                  </h2>
                  {e.org && <p className="text-foreground/80">{e.org}</p>}
                </div>
              </div>

              {e.summary && (
                <p className="mt-2 text-foreground/85">{e.summary}</p>
              )}
              <LinkRow links={e.links} className="mt-1 block" />

              {e.image && (
                <figure className="mt-3 max-w-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={e.image}
                    alt={e.imageCaption || e.title}
                    loading="lazy"
                    className="w-full border border-border"
                  />
                  {e.imageCaption && (
                    <figcaption className="meta mt-1">{e.imageCaption}</figcaption>
                  )}
                </figure>
              )}

              {e.description?.length > 0 && (
                <div className="mt-3 space-y-3">
                  {e.description.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>
              )}

              {e.collaborators && (
                <p className="mt-2 italic text-foreground/80">
                  {e.collaborators}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
