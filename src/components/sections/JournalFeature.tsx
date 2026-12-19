import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { getSortedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function JournalFeature() {
  const [lead, ...rest] = getSortedArticles().slice(0, 3);

  return (
    <section aria-labelledby="journal-title" className="border-t border-charcoal/10 bg-sand/50 py-28 md:py-40">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-6 flex items-center gap-3 text-grey">
              <span className="h-px w-8 bg-copper" aria-hidden="true" />
              Journal
            </p>
            <h2 id="journal-title" className="display-l">
              Notes from the drawing table.
            </h2>
          </div>
          <ArrowLink href="/journal">All articles</ArrowLink>
        </div>

        <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
          <article className="group md:col-span-7">
            <Link href={`/journal/${lead.slug}`} className="block">
              <Photo
                photo={lead.image}
                sizes="(min-width: 768px) 58vw, 100vw"
                className="aspect-[3/2]"
                imgClassName="transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.03]"
                reveal
              />
              <p className="meta mt-6 text-grey">
                {lead.category} · {formatDate(lead.date)} · {lead.readingMinutes} min read
              </p>
              <h3 className="display-m mt-3 max-w-[20ch] group-hover:text-copper-deep">{lead.title}</h3>
              <p className="mt-4 max-w-lg text-grey">{lead.dek}</p>
            </Link>
          </article>

          <div className="flex flex-col gap-12 md:col-span-4 md:col-start-9">
            {rest.map((a) => (
              <article key={a.slug} className="group border-t border-charcoal/15 pt-8" data-reveal>
                <Link href={`/journal/${a.slug}`} className="grid grid-cols-[1fr_7rem] gap-6">
                  <div>
                    <p className="meta text-grey">
                      {a.category} · {a.readingMinutes} min read
                    </p>
                    <h3 className="display-s mt-3 group-hover:text-copper-deep">{a.title}</h3>
                  </div>
                  <Photo photo={a.image} sizes="7rem" className="aspect-[4/5]" alt="" />
                </Link>
              </article>
            ))}
            <p className="meta text-grey">Articles are sample editorial content written for this demo.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
