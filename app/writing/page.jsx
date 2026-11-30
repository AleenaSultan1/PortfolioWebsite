import PageHeader from "@/components/PageHeader";
import LinkRow from "@/components/LinkRow";
import { writing } from "@/lib/content";

const intro = "Essays, articles, and other pieces I've written.";

export const metadata = { title: "Writing", description: intro };

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <PageHeader title="Writing" intro={intro} />

      <ol className="space-y-5">
        {writing.map((w, i) => (
          <li key={i} className="grid gap-x-5 sm:grid-cols-[7.5rem_1fr]">
            <span className="meta pt-[0.35em]">{w.date}</span>
            <div>
              <h2 className="font-semibold">{w.title}</h2>
              {w.outlet && <p className="meta">{w.outlet}</p>}
              {w.blurb && <p className="text-foreground/85">{w.blurb}</p>}
              <LinkRow links={[{ label: "link", href: w.href }]} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
