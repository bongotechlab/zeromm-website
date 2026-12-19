"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Demo newsletter sign-up: validates locally, stores and sends nothing. */
export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="meta text-stone" role="status">
        Thank you. This is a demo site, so your address was not stored or sent anywhere.
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!EMAIL.test(email.trim())) {
          setError("Please enter a valid email address.");
          return;
        }
        setDone(true);
      }}
    >
      <label htmlFor={`${id}-email`} className="meta mb-3 block text-stone">
        A short letter from the studio, four times a year.
      </label>
      <div className="flex border-b border-ivory/30 focus-within:border-copper">
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-h-12 flex-1 bg-transparent text-base text-ivory placeholder:text-ivory/40 focus:outline-none"
        />
        <button type="submit" aria-label="Subscribe" className="grid size-12 place-items-center text-ivory hover:text-copper">
          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className="meta mt-2 text-[#e2a77a]" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
