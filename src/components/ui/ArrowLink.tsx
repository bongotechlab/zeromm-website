import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

/** Text link with a small diagonal arrow that nudges on hover. */
export function ArrowLink({ href, children, className = "", external }: ArrowLinkProps) {
  const content = (
    <>
      <span className="link-draw pb-0.5">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-500 ease-(--ease-out-soft) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.5}
      />
    </>
  );
  const cls = `group inline-flex items-center gap-1.5 text-sm font-medium ${className}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
