"use client";

import { useEffect } from "react";
import { buttonClass } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Surface to monitoring in a real deployment.
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center pt-(--header-h)">
      <p className="label text-grey">Something went wrong</p>
      <h1 className="display-l mt-6 max-w-[18ch]">A joint did not quite meet. Please try again.</h1>
      <button type="button" onClick={reset} className={buttonClass("solid", "mt-10 self-start")}>
        Reload this section
      </button>
    </section>
  );
}
