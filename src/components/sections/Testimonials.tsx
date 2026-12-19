"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";

/** One large quote at a time; names act as tabs. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section aria-labelledby="voices-title" className="py-28 md:py-40">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <p className="label flex items-center gap-3 text-grey">
            <span className="h-px w-8 bg-copper" aria-hidden="true" />
            <span id="voices-title">Client voices</span>
          </p>
          <p className="meta mt-4 max-w-[22ch] text-grey">Sample testimonials written for this demo, not real clients.</p>
        </div>

        <div className="md:col-span-9">
          <figure key={index} className="anim-rise" style={{ animationDuration: "0.8s" }} aria-live="polite">
            <blockquote className="display-m text-balance">
              <span aria-hidden="true" className="text-copper">
                “
              </span>
              {t.quote}
              <span aria-hidden="true" className="text-copper">
                ”
              </span>
            </blockquote>
            <figcaption className="meta mt-8 text-grey">
              <span className="font-semibold text-charcoal">{t.name}</span>, {t.profession} · {t.projectCategory} project
            </figcaption>
          </figure>

          <div role="group" aria-label="Choose a testimonial" className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-charcoal/15 pt-6">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`meta min-h-11 border-b py-2 text-left transition-colors ${
                  i === index ? "border-copper text-charcoal" : "border-transparent text-grey hover:text-charcoal"
                }`}
              >
                {item.projectCategory}
                <span className="block font-semibold">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
