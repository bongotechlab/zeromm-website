interface PageHeaderProps {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}

/** Opening block for inner pages: label, oversized serif title, intro. */
export function PageHeader({ label, title, intro, children }: PageHeaderProps) {
  return (
    <header className="shell pt-[calc(var(--header-h)+3.5rem)] pb-16 md:pt-[calc(var(--header-h)+6rem)] md:pb-24">
      <p className="label anim-rise mb-8 flex items-center gap-3 text-grey">
        <span className="h-px w-8 bg-copper" aria-hidden="true" />
        {label}
      </p>
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <h1 className="display-xl anim-rise text-balance md:col-span-9" style={{ animationDelay: "120ms" }}>
          {title}
        </h1>
        {intro ? (
          <div className="lede anim-rise md:col-span-4 md:col-start-9 md:self-end" style={{ animationDelay: "300ms" }}>
            {intro}
          </div>
        ) : null}
      </div>
      {children}
    </header>
  );
}
