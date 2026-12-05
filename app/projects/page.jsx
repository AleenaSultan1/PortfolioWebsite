import PageHeader from "@/components/PageHeader";
import LinkRow from "@/components/LinkRow";
import { projects } from "@/lib/content";
import { slugify } from "@/lib/slug";

const intro =
  "Selected things I've designed and built: tools, experiments, and applications.";

export const metadata = { title: "Projects", description: intro };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <PageHeader title="Projects" intro={intro} />

      <ol className="space-y-6">
        {projects.filter((p) => !p.draft).map((p, i) => (
          <li
            key={i}
            id={slugify(p.title)}
            className="scroll-mt-24 grid gap-x-5 gap-y-1 sm:grid-cols-[6.5rem_1fr]"
          >
            <span className="meta pt-[0.35em]">{p.year}</span>

            <div>
              <h2 className="flex items-center gap-3 text-xl font-semibold">
                {p.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.logo}
                    alt=""
                    width={40}
                    height={40}
                    className="h-14 w-14 flex-none"
                  />
                )}
                {p.title}
              </h2>
              {p.summary && <p className="text-foreground/85">{p.summary}</p>}
              <LinkRow links={p.links} className="mt-1 block" />

              {p.image && (
                <figure className="mt-3 max-w-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageCaption || p.title}
                    loading="lazy"
                    className="w-full border border-border"
                  />
                  {p.imageCaption && (
                    <figcaption className="meta mt-1">{p.imageCaption}</figcaption>
                  )}
                </figure>
              )}

              {p.description?.length > 0 && (
                <div className="mt-3 space-y-3">
                  {p.description.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>
              )}

              {p.collaborators && (
                <p className="mt-2 italic text-foreground/80">
                  {p.collaborators}
                </p>
              )}

              {p.tags?.length > 0 && (
                <p className="meta mt-2">{p.tags.join(", ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
