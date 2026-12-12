export default function Card({ title, description, cover, label, children }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]">
      {cover}
      <div className="flex grow flex-col p-6">
        {label && <p className="mono mb-3">{label}</p>}
        <h2 className="text-xl font-bold tracking-tight [overflow-wrap:anywhere]">{title}</h2>
        {description && <p className="muted mb-4 mt-2 text-sm leading-6 [overflow-wrap:anywhere]">{description}</p>}
        <div className="mt-auto">{children}</div>
      </div>
    </article>
  );
}
