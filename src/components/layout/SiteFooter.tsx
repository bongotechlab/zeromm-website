import Link from "next/link";
import { company, contactNav, mainNav } from "@/data/company";
import { services } from "@/data/services";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Dimension } from "@/components/ui/Dimension";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-ivory">
      <div className="shell pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="display-m max-w-[14ch] text-balance">{company.tagline}</p>
            <p className="mt-6 max-w-sm text-sm text-stone">{company.description}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="label mb-5 text-taupe">Studio</h2>
              <ul className="space-y-2.5 text-sm">
                {[{ label: "Home", href: "/" }, ...mainNav, contactNav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-draw text-ivory/85 hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label mb-5 text-taupe">Services</h2>
              <ul className="space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="link-draw text-ivory/85 hover:text-ivory">
                      {s.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="label mb-5 text-taupe">Contact</h2>
              <address className="space-y-1 text-sm not-italic text-ivory/85">
                {company.contact.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="pt-3">
                  <a href={`mailto:${company.contact.email}`} className="link-draw">
                    {company.contact.email}
                  </a>
                </p>
                <p>{company.contact.phoneDisplay}</p>
              </address>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {company.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw text-ivory/85">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 grid gap-10 border-t border-ivory/10 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <NewsletterForm />
          </div>
          <p className="meta text-stone md:col-span-6 md:col-start-7 md:text-right">
            Demonstration website. {company.name}, its projects, people and testimonials are fictional sample
            content. Photography from Unsplash.
          </p>
        </div>

        <div className="mt-16" aria-hidden="true">
          <Dimension value="0 mm" tone="copper" className="mb-4" />
          <p className="font-serif text-[22vw] leading-[0.78] tracking-[-0.04em] text-ivory/95 md:text-[19vw]">
            Zero<span className="font-sans text-[0.3em] font-semibold tracking-[0.02em]">mm</span>
          </p>
        </div>

        <div className="meta mt-8 flex flex-col justify-between gap-2 text-stone sm:flex-row">
          <p>
            © {year} {company.name}. Sample content for demonstration.
          </p>
          <p>Dhaka · Chattogram</p>
        </div>
      </div>
    </footer>
  );
}
