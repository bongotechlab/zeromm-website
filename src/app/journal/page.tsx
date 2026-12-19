import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { JsonLd } from "@/components/ui/JsonLd";
import { getSortedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal",
  description:
    "Notes on materials, climate, budgets and family life from an interior architecture studio in Dhaka. Sample editorial content.",
  path: "/journal",
});

export default function JournalPage() {
  const [lead, ...rest] = getSortedArticles();
  return (
    <>
      <PageHeader
        label="Journal"
        title={
          <>
            Notes from <em>the drawing table.</em>
          </>
        }
        intro={<p>Essays on materials, climate, cost and the way families live. Sample articles written for this demo.</p>}
      />

      <section aria-label="Articles" className="shell pb-28 md:pb-40">
        <article className="group grid gap-8 border-t border-charcoal/15 pt-10 md:grid-cols-12 md:gap-8">
          <Link href={`/journal/${lead.slug}`} className="md:col-span-7" tabIndex={-1} aria-hidden="true">
            <Photo photo={lead.image} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[3/2]" alt="" preload />
          </Link>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="meta text-grey">
              {lead.category} · {formatDate(lead.date)}
            </p>
            <h2 className="display-m mt-4">
              <Link href={`/journal/${lead.slug}`} className="group-hover:text-copper-deep">
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 text-grey">{lead.dek}</p>
            <p className="meta mt-6 text-grey">
              By {lead.author} · {lead.readingMinutes} min read
            </p>
          </div>
        </article>

        <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-8">
          {rest.map((a, i) => (
            <article key={a.slug} className={`group ${i === 1 ? "md:mt-16" : ""}`} data-reveal>
              <Link href={`/journal/${a.slug}`} className="block">
                <Photo photo={a.image} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/5]" alt="" />
                <p className="meta mt-6 text-grey">
                  {a.category} · {formatDate(a.date)}
                </p>
                <h2 className="display-s mt-3 group-hover:text-copper-deep">{a.title}</h2>
                <p className="mt-3 text-sm text-grey">{a.dek}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }])} />
    </>
  );
}
