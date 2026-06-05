export function StaticPage({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <div className="container py-14">
      <div className="mx-auto max-w-3xl">
        <p className="label">{label}</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">{title}</h1>
        <div className="prose prose-neutral mt-8 max-w-none text-taupe">{children}</div>
      </div>
    </div>
  );
}
