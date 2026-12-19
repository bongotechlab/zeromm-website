"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, contactNav, mainNav } from "@/data/company";
import { Wordmark } from "@/components/ui/Wordmark";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 240 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-(--ease-out-soft) ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          open
            ? "border-b border-transparent bg-transparent text-ivory"
            : scrolled
              ? "border-b border-charcoal/10 bg-cream/92 text-charcoal backdrop-blur-md"
              : "border-b border-transparent bg-transparent text-charcoal"
        }`}
      >
        <div className="shell flex h-(--header-h) items-center justify-between gap-6">
          <Link href="/" className="text-base" aria-label={`${company.name}, home`}>
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-9">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-[0.8125rem] font-medium tracking-[0.02em] transition-opacity hover:opacity-100 ${
                        active ? "opacity-100" : "opacity-70"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-copper transition-transform duration-500 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={contactNav.href}
              aria-current={isActive(pathname, contactNav.href) ? "page" : undefined}
              className="hidden min-h-10 items-center border border-current px-5 text-[0.8125rem] font-semibold transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory md:inline-flex"
            >
              {contactNav.label}
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="relative -mr-2 grid size-11 place-items-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                aria-hidden="true"
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-ink text-ivory transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center pt-(--header-h)">
          <ul className="space-y-1">
            {[{ label: "Home", href: "/" }, ...mainNav, contactNav].map((item, i) => (
              <li
                key={item.href}
                className={`transition-[opacity,transform] duration-700 ease-(--ease-out-soft) ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  aria-current={(item.href === "/" ? pathname === "/" : isActive(pathname, item.href)) ? "page" : undefined}
                  className="flex items-baseline justify-between border-b border-ivory/10 py-3 font-serif text-[2.6rem] leading-tight aria-[current=page]:text-copper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shell meta space-y-1 pb-10 text-ivory/60">
          <p>{company.contact.email}</p>
          <p>{company.contact.phoneDisplay}</p>
        </div>
      </div>
    </>
  );
}
