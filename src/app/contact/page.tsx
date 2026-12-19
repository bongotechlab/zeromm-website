import { PageHeader } from "@/components/layout/PageHeader";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { FaqList } from "@/components/sections/FaqList";
import { DemoMap } from "@/components/ui/DemoMap";
import { JsonLd } from "@/components/ui/JsonLd";
import { company } from "@/data/company";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Start a project",
  description:
    "Tell Zero mm Interior about your apartment, office, café or showroom in Dhaka or Chattogram. Demo inquiry form with project type, size and budget in BDT.",
  path: "/contact",
});

export default function ContactPage() {
  const c = company.contact;
  return (
    <>
      <PageHeader
        label="Start a project"
        title={
          <>
            Tell us about <em>the space.</em>
          </>
        }
        intro={
          <p>
            A few details help us come to the first meeting prepared. Prefer to talk? Call or write, and a designer will
            answer.
          </p>
        }
      />

      <section aria-label="Inquiry" className="shell pb-24 md:pb-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <aside className="order-2 space-y-12 lg:order-1 lg:col-span-4">
            <div>
              <h2 className="label mb-4 text-taupe">Studio</h2>
              <address className="space-y-1 not-italic">
                {c.addressLines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </address>
              <p className="meta mt-3 text-grey">{c.addressNote}</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h2 className="label mb-4 text-taupe">Write</h2>
                <a href={`mailto:${c.email}`} className="link-draw">
                  {c.email}
                </a>
                <p className="meta mt-2 text-grey">Placeholder address (.example)</p>
              </div>
              <div>
                <h2 className="label mb-4 text-taupe">Call or WhatsApp</h2>
                <p>{c.phoneDisplay}</p>
                <p className="meta mt-2 text-grey">{c.hours}</p>
              </div>
            </div>
            <DemoMap />
            <div>
              <h2 className="label mb-4 text-taupe">Follow</h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {company.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw text-sm">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
            <InquiryForm />
          </div>
        </div>
      </section>

      <div className="bg-sand/50">
        <FaqList title="Before you write" />
      </div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Start a project", path: "/contact" }])} />
    </>
  );
}
