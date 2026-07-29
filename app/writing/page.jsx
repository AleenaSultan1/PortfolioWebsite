import PageHeader from "@/components/PageHeader";
import { writing } from "@/lib/content";

export const metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageHeader
        title="Writing"
        intro="Essays, articles, and other pieces I've written."
      />

      <div className="divide-y divide-border border-t border-border">
        {writing.map((w, i) => {
          const Wrapper = w.href ? "a" : "div";
          const wrapperProps = w.href
            ? { href: w.href, target: "_blank", rel: "noopener noreferrer" }
            : {};
          return (
            <Wrapper
              key={i}
              {...wrapperProps}
              className={`group block py-6 ${w.href ? "cursor-pointer" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-bold tracking-tight">
                  <span className={w.href ? "link-underline" : ""}>
                    {w.title}
                  </span>
                </h2>
                <span className="flex-none text-sm text-muted">{w.date}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{w.outlet}</p>
              <p className="mt-2 leading-relaxed text-foreground/90">
                {w.blurb}
              </p>
            </Wrapper>
          );
        })}
      </div>
    </div>
  );
}
