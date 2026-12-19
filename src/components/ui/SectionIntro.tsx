interface SectionIntroProps {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  id?: string;
}

/**
 * Section opening: a small label with a copper tick, a serif title, and
 * optional supporting text aligned to the grid's right half on desktop.
 */
export function SectionIntro({ label, title, children, className = "", tone = "dark", as: Tag = "h2", id }: SectionIntroProps) {
  return (
    <div className={`grid gap-6 md:grid-cols-12 md:gap-8 ${className}`}>
      <div className="md:col-span-7">
        <p className={`label mb-6 flex items-center gap-3 ${tone === "dark" ? "text-grey" : "text-stone"}`}>
          <span className="h-px w-8 bg-copper" aria-hidden="true" />
          {label}
        </p>
        <Tag id={id} className="display-l text-balance">{title}</Tag>
      </div>
      {children ? (
        <div className={`md:col-span-4 md:col-start-9 md:self-end ${tone === "dark" ? "text-grey" : "text-stone"}`}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
