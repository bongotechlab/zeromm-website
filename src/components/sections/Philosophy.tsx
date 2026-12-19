import { principles } from "@/data/company";
import { photo } from "@/data/photography";
import { Photo } from "@/components/ui/Photo";

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="bg-ink py-28 text-ivory md:py-40">
      <div className="shell grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="label mb-6 flex items-center gap-3 text-stone">
            <span className="h-px w-8 bg-copper" aria-hidden="true" />
            Philosophy
          </p>
          <h2 id="philosophy-title" className="display-l text-balance">
            Five decisions we make before drawing a single elevation.
          </h2>
          <Photo
            photo={photo("philosophy")}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="mt-14 aspect-[4/5] md:max-w-[85%]"
            reveal
          />
        </div>

        <ol className="md:col-span-6 md:col-start-7 md:pt-40">
          {principles.map((p, i) => (
            <li
              key={p.name}
              className="grid grid-cols-[5.5rem_1fr] gap-x-6 border-t border-ivory/12 py-10 md:grid-cols-[8rem_1fr]"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
            >
              <h3 className="font-serif text-2xl italic text-copper md:text-3xl">{p.name}</h3>
              <div>
                <p className="display-s">{p.statement}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">{p.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
