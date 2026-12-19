import { PageHeader } from "@/components/layout/PageHeader";
import { ServiceChapter } from "@/components/sections/ServiceChapter";
import { FaqList } from "@/components/sections/FaqList";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Process } from "@/components/sections/Process";
import { JsonLd } from "@/components/ui/JsonLd";
import { deliveryModels, services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { company } from "@/data/company";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Residential, office, hospitality, retail and commercial interior design in Bangladesh, from design-only consultancy to complete turnkey execution with custom joinery.",
  path: "/services",
  image: services[0].image,
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title={
          <>
            Design, and the hands <em>to build it.</em>
          </>
        }
        intro={
          <p>
            Eight ways we work with homeowners, businesses and developers, delivered either as design consultancy or as
            a complete turnkey project.
          </p>
        }
      >
        <nav aria-label="Services on this page" className="mt-14 flex flex-wrap gap-2 md:mt-20">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="meta inline-flex min-h-10 items-center border border-charcoal/20 px-4 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            >
              {s.shortName}
            </a>
          ))}
        </nav>
      </PageHeader>

      {/* Design-only vs turnkey */}
      <section aria-labelledby="models-title" className="bg-ink py-24 text-ivory md:py-36">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 id="models-title" className="display-l text-balance md:col-span-7">
              Two ways to work with us.
            </h2>
            <p className="text-stone md:col-span-4 md:col-start-9 md:self-end">
              The design is the same either way. What changes is who builds it, and who is accountable for cost, quality
              and time.
            </p>
          </div>
          <div className="mt-16 grid gap-px bg-ivory/12 md:mt-24 md:grid-cols-2">
            {deliveryModels.map((m, i) => (
              <article key={m.name} className="bg-ink py-10 md:p-14 md:first:pl-0" data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
                <p className="meta text-copper">{i === 0 ? "Option A" : "Option B"}</p>
                <h3 className="display-m mt-4">{m.name}</h3>
                <p className="mt-6 text-stone">{m.summary}</p>
                <ul className="mt-8 space-y-3 border-t border-ivory/12 pt-8 text-sm">
                  {m.includes.map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-copper" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <dl className="meta mt-10 grid gap-4 text-stone sm:grid-cols-2">
                  <div>
                    <dt className="text-taupe">Best for</dt>
                    <dd className="mt-1 text-ivory">{m.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-taupe">Indicative fee</dt>
                    <dd className="mt-1 text-ivory">{m.indicativeFee}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="meta mt-10 text-stone">
            Rates are sample figures for this demo. Real fees depend on area, scope and specification and are always
            agreed in writing before work starts.
          </p>
        </div>
      </section>

      <div className="shell">
        {services.map((s, i) => (
          <ServiceChapter key={s.slug} service={s} index={i} />
        ))}
      </div>

      <div className="bg-ivory">
        <Process compact />
      </div>
      <FaqList />
      <ClosingCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${company.name} services`,
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.name,
              description: s.lede,
              url: absoluteUrl(`/services#${s.slug}`),
              provider: { "@id": absoluteUrl("/#studio") },
              areaServed: { "@type": "Country", name: "Bangladesh" },
            },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
