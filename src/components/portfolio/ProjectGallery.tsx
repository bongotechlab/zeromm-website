"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/basePath";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo as PhotoData } from "@/types/content";
import { Photo } from "@/components/ui/Photo";

const layout = [
  { col: "md:col-span-12", aspect: "aspect-[4/3] md:aspect-[16/9]", sizes: "100vw" },
  { col: "md:col-span-7", aspect: "aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { col: "md:col-span-4 md:col-start-9 md:mt-24", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { col: "md:col-span-8 md:col-start-3", aspect: "aspect-[3/2]", sizes: "(min-width: 768px) 66vw, 100vw" },
];

/** Editorial gallery; any image opens a full-screen viewer (keyboard and swipe friendly). */
export function ProjectGallery({ photos, title }: { photos: PhotoData[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="grid gap-6 md:grid-cols-12 md:gap-8 md:gap-y-16">
        {photos.map((p, i) => {
          const slot = layout[i % layout.length];
          return (
            <figure key={p.src} className={slot.col}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group block w-full cursor-zoom-in"
                aria-label={`Open image ${i + 1} of ${photos.length}: ${p.alt}`}
              >
                <Photo
                  photo={p}
                  sizes={slot.sizes}
                  className={slot.aspect}
                  imgClassName="transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.02]"
                  reveal
                />
              </button>
              <figcaption className="meta mt-3 text-grey">{p.alt}</figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${title} gallery`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ivory"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current ? (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="shell flex h-16 shrink-0 items-center justify-between">
              <p className="meta text-stone">
                {title} · {index! + 1} / {photos.length}
              </p>
              <button type="button" onClick={close} className="grid size-11 place-items-center" aria-label="Close gallery" autoFocus>
                <X className="size-5" strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
            <div className="relative mx-(--gutter) flex-1">
              <Image key={current.src} src={withBasePath(current.src)} alt={current.alt} fill sizes="100vw" quality={80} loading="eager" className="anim-rise object-contain" />
            </div>
            <div className="shell flex h-20 shrink-0 items-center justify-between gap-6">
              <button type="button" onClick={() => step(-1)} className="grid size-11 place-items-center" aria-label="Previous image">
                <ArrowLeft className="size-5" strokeWidth={1.25} aria-hidden="true" />
              </button>
              <p className="meta line-clamp-2 text-center text-stone">{current.alt}</p>
              <button type="button" onClick={() => step(1)} className="grid size-11 place-items-center" aria-label="Next image">
                <ArrowRight className="size-5" strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
