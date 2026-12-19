import Link from "next/link";

type Variant = "solid" | "outline" | "light";

const variants: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory hover:bg-copper-deep",
  outline: "border border-current text-charcoal hover:bg-charcoal hover:text-ivory hover:border-charcoal",
  light: "bg-ivory text-charcoal hover:bg-copper hover:text-ivory",
};

export const buttonClass = (variant: Variant = "solid", extra = "") =>
  `inline-flex min-h-12 items-center justify-center gap-3 px-7 text-sm font-semibold tracking-[0.02em] transition-colors duration-300 ${variants[variant]} ${extra}`;

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function ButtonLink({ href, children, variant = "solid", className = "" }: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
