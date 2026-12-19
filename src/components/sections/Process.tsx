import { processSteps } from "@/data/company";

/**
 * The project journey drawn as a dimension string: one long line with a
 * tick at each stage, like a run of dimensions on a plan.
 */
export function Process({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="process-title" className={compact ? "py-24 md:py-32" : "py-28 md:py-40"}>
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="label mb-6 flex items-center gap-3 text-grey">
              <span className="h-px w-8 bg-copper" aria-hidden="true" />
              Process
            </p>
            <h2 id="process-title" className="display-l text-balance">
              Six stages, one team, no surprises at handover.
            </h2>
          </div>
          <p className="text-grey md:col-span-4 md:col-start-9 md:self-end">
            A typical 3,000 sq ft apartment takes four to six months from first visit to keys. You always know which
            stage you are in, what it costs and what comes next.
          </p>
        </div>

        <ol className="relative mt-20 grid gap-0 md:mt-28 md:grid-cols-6">
          {/* Continuous dimension line on desktop */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-charcoal/40 md:block" />
          {processSteps.map((step, i) => (
            <li
              key={step.name}
              className="relative border-l border-charcoal/25 pb-12 pl-8 md:border-l-0 md:pb-0 md:pl-0 md:pr-6"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-[2px] size-[9px] rotate-45 border border-copper bg-cream md:left-0"
              />
              <div className="md:pt-10">
                <p className="meta text-copper-deep">
                  Stage {i + 1} · {step.duration}
                </p>
                <h3 className="display-s mt-3">{step.name}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-grey">{step.summary}</p>
                <ul className="meta mt-5 space-y-1.5 text-charcoal/80">
                  {step.deliverables.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-taupe" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
