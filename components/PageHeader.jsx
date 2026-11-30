export default function PageHeader({ title, intro }) {
  return (
    <header className="mb-4">
      <h1 className="text-3xl font-semibold text-highlight">{title}</h1>
      {intro && <p className="mt-3 text-foreground/85">{intro}</p>}
    </header>
  );
}
