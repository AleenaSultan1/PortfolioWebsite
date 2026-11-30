export default function PageHeader({ title, intro }) {
  return (
    <header className="mb-10">
      <h1 className="text-2xl font-semibold text-highlight">{title}</h1>
      {intro && <p className="mt-3 text-foreground/85">{intro}</p>}
    </header>
  );
}
