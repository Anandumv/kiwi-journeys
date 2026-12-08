export function TaskShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-[var(--bg)] py-12 lg:py-16">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-6 lg:grid-cols-12 lg:items-start lg:px-10">
        <div className="space-y-4 lg:col-span-5 lg:py-4">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h-xl text-[var(--fg)]">{title}</h1>
          {intro && <div className="max-w-md text-base leading-relaxed text-[var(--fg-muted)]">{intro}</div>}
        </div>
        {children && (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-md sm:p-8 lg:col-span-7">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
