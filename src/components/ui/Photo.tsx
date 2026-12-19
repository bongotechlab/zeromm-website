"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/basePath";
import { useState } from "react";
import type { Photo as PhotoData } from "@/types/content";

interface PhotoProps {
  photo: PhotoData;
  /** Responsive `sizes` hint; always set it to keep downloads small. */
  sizes: string;
  /** Classes for the frame. The frame controls aspect ratio / size. */
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** Animate the frame in when it scrolls into view. */
  reveal?: boolean;
  /** Override alt for decorative usage (pass "" when adjacent text describes it). */
  alt?: string;
}

/**
 * Art-directed image frame with a graceful fallback: if a file is missing
 * the frame shows a drawing-style placeholder (an architectural cross for
 * an opening) instead of a broken image.
 */
export function Photo({ photo, sizes, className = "", imgClassName = "", preload, reveal, alt }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-sand ${className}`}
      data-reveal={reveal ? "image" : undefined}
    >
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-taupe" role="img" aria-label={alt ?? photo.alt}>
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.75" />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.75" />
          </svg>
          <span className="meta relative max-w-[24ch] bg-sand px-3 py-1 text-center">Photograph unavailable</span>
        </div>
      ) : (
        <Image
          src={withBasePath(photo.src)}
          alt={alt ?? photo.alt}
          fill
          sizes={sizes}
          quality={80}
          preload={preload}
          className={`object-cover ${imgClassName}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
