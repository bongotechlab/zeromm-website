"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { Photo } from "@/components/ui/Photo";
import { ArrowUpRight } from "lucide-react";

/**
 * Services as a typographic index. On desktop the photograph on the left
 * follows whichever service is hovered or focused.
 */
export function ServicesIndex() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-title" className="bg-ivory py-28 md:py-40">
      <div className="shell grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="label mb-6 flex items-center gap-3 text-grey">
              <span className="h-px w-8 bg-copper" aria-hidden="true" />
              Services
            </p>
            <h2 id="services-title" className="display-l text-balance">
              From a single library wall to a whole floor.
            </h2>
            <div className="relative mt-10 hidden aspect-[4/5] md:block">
              {services.map((s, i) => (
                <div
                  key={s.slug}
                  className={`absolute inset-0 transition-opacity duration-700 ease-(--ease-out-soft) ${i === active ? "opacity-100" : "opacity-0"}`}
                  aria-hidden={i !== active}
                >
                  <Photo photo={s.image} sizes="(min-width: 768px) 40vw, 1px" className="h-full w-full" alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <ol className="border-t border-charcoal/15 md:col-span-6 md:col-start-7">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-charcoal/15">
              <Link
                href={`/services#${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-7 md:py-8"
              >
                <span className="meta text-taupe">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span
                    className={`block font-serif text-[1.9rem] leading-tight transition-colors duration-300 md:text-[2.4rem] ${
                      i === active ? "md:text-charcoal" : "md:text-charcoal/55"
                    } group-hover:text-charcoal`}
                  >
                    {s.name}
                  </span>
                  <span className="mt-2 block text-sm text-grey">{s.lede}</span>
                </span>
                <ArrowUpRight
                  className="size-5 self-center text-copper opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
