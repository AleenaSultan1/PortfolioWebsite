export default function PageHeader({ title, intro }) {
  return (
    <header className="mb-12">
      <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </header>
  );
}
