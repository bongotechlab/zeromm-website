import Link from "next/link";
import type { Service } from "@/types/content";
import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { getProjectsBySlugs } from "@/lib/content";

/** One service, told as a chapter: image, editorial text, scope and related work. */
export function ServiceChapter({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;
  const related = getProjectsBySlugs(service.relatedProjectSlugs).slice(0, 3);

  return (
    <section id={service.slug} aria-labelledby={`${service.slug}-title`} className="scroll-mt-24 border-t border-charcoal/12 py-20 md:py-32">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
          <Photo
            photo={service.image}
            sizes="(min-width: 768px) 50vw, 100vw"
            className={index % 3 === 2 ? "aspect-[4/5]" : "aspect-[4/3]"}
            reveal
          />
        </div>

        <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
          <p className="meta text-copper-deep">Service {index + 1} of 8</p>
          <h2 id={`${service.slug}-title`} className="display-m mt-4 text-balance">
            {service.name}
          </h2>
          <p className="display-s mt-6 text-grey italic">{service.lede}</p>
          <div className="mt-8 space-y-4 text-grey">
            {service.description.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="label mb-4 text-taupe">Scope of work</h3>
              <ul className="space-y-2 text-sm">
                {service.scope.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-copper" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label mb-4 text-taupe">What to expect</h3>
              <ul className="space-y-2 text-sm">
                {service.expectations.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-copper" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="meta mt-8 border-l border-copper pl-4 text-grey">
            <span className="font-semibold text-charcoal">Ideal for:</span> {service.idealFor}
          </p>

          {related.length ? (
            <div className="mt-10">
              <h3 className="label mb-4 text-taupe">Related projects</h3>
              <ul className="flex flex-col gap-3">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/projects/${p.slug}`} className="group flex items-center gap-4">
                      <Photo photo={p.cover} sizes="4rem" className="size-14 shrink-0" alt="" />
                      <span>
                        <span className="block font-serif text-xl leading-tight group-hover:text-copper-deep">{p.name}</span>
                        <span className="meta text-grey">
                          {p.area}, {p.city}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <ArrowLink href={`/contact?type=${encodeURIComponent(service.shortName)}`} className="mt-10">
            Discuss a {service.shortName.toLowerCase()} project
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
