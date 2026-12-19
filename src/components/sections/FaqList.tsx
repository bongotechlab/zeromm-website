import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";

/** Accessible FAQ using native <details>; no JavaScript required. */
export function FaqList({ title = "Questions we are often asked" }: { title?: string }) {
  return (
    <section aria-labelledby="faq-title" className="py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="label mb-6 flex items-center gap-3 text-grey">
            <span className="h-px w-8 bg-copper" aria-hidden="true" />
            FAQ
          </p>
          <h2 id="faq-title" className="display-m text-balance">
            {title}
          </h2>
        </div>
        <div className="border-t border-charcoal/15 md:col-span-7 md:col-start-6">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-charcoal/15">
              <summary className="flex min-h-11 cursor-pointer items-start justify-between gap-6 py-6">
                <span className="font-serif text-[1.45rem] leading-snug md:text-[1.7rem]">{f.question}</span>
                <Plus
                  className="mt-2 size-5 shrink-0 text-copper transition-transform duration-300 group-open:rotate-45"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-8 text-grey">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
