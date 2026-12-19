import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { photo } from "@/data/photography";
import { company } from "@/data/company";

interface ClosingCtaProps {
  title?: string;
  text?: string;
}

export function ClosingCta({
  title = "Bring us the floor plan. We will bring the questions.",
  text = "Tell us about your property and how you want to live or work in it. The first conversation, at our studio or on site, carries no obligation.",
}: ClosingCtaProps) {
  return (
    <section aria-labelledby="cta-title" className="relative">
      <Photo photo={photo("closing")} sizes="100vw" className="h-[78svh] min-h-[560px] md:h-[88svh]" alt="" />
      <div className="absolute inset-0 flex items-end md:items-center">
        <div className="shell pb-[var(--gutter)] md:pb-0">
          <div className="max-w-xl bg-cream p-8 md:p-14" data-reveal>
            <h2 id="cta-title" className="display-m text-balance">
              {title}
            </h2>
            <p className="mt-6 text-grey">{text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <a href={`mailto:${company.contact.email}`} className="link-draw text-sm font-medium">
                {company.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
