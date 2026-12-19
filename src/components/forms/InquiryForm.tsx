"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

/* ------------------------------------------------------------------
   Options
   ------------------------------------------------------------------ */
const projectTypes = [
  "Residential",
  "Commercial",
  "Office",
  "Hospitality",
  "Retail",
  "Turnkey",
  "Joinery",
  "Renovation",
  "Other",
] as const;

const projectTypeLabels: Record<(typeof projectTypes)[number], string> = {
  Residential: "Residential: apartment or house",
  Commercial: "Commercial: clinic, lounge, sales gallery",
  Office: "Office or workplace",
  Hospitality: "Restaurant, café or hospitality",
  Retail: "Retail store or showroom",
  Turnkey: "Turnkey design and build",
  Joinery: "Custom furniture and joinery only",
  Renovation: "Renovation of an existing space",
  Other: "Something else",
};

const budgets = [
  "Under BDT 15 lakh",
  "BDT 15 to 30 lakh",
  "BDT 30 to 60 lakh",
  "BDT 60 lakh to 1 crore",
  "Above BDT 1 crore",
  "Not sure yet",
];

const timelines = ["Within 3 months", "3 to 6 months", "6 to 12 months", "Just exploring"];

const locations = ["Gulshan, Dhaka", "Banani, Dhaka", "Dhanmondi, Dhaka", "Bashundhara, Dhaka", "Uttara, Dhaka", "Baridhara, Dhaka", "Khulshi, Chattogram", "Nasirabad, Chattogram"];

/* ------------------------------------------------------------------
   Validation
   ------------------------------------------------------------------ */
type Values = {
  name: string;
  phone: string;
  email: string;
  type: string;
  location: string;
  size: string;
  budget: string;
  timeline: string;
  message: string;
};
type Field = keyof Values;

const initial: Values = { name: "", phone: "", email: "", type: "", location: "", size: "", budget: "", timeline: "", message: "" };

const MESSAGE_MAX = 1500;

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please tell us your name.";
  const phone = v.phone.replace(/[\s()-]/g, "");
  if (!phone) e.phone = "Please add a phone number.";
  else if (!/^(?:\+?880|0)1[3-9]\d{8}$/.test(phone)) e.phone = "Enter a Bangladeshi mobile number, e.g. 01712 345678.";
  if (!v.email.trim()) e.email = "Please add an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "This email address does not look right.";
  if (!v.type) e.type = "Choose the type of project.";
  if (v.location.trim().length < 3) e.location = "Where is the property? An area and city is enough.";
  const size = Number(v.size);
  if (!v.size) e.size = "An approximate size helps us prepare.";
  else if (!Number.isFinite(size) || size < 100 || size > 200000) e.size = "Enter a size between 100 and 200,000 sq ft.";
  if (!v.budget) e.budget = "Choose a budget range, or “Not sure yet”.";
  if (!v.timeline) e.timeline = "Choose when you would like to start.";
  if (v.message.trim().length < 20) e.message = "A few sentences about the project, please (at least 20 characters).";
  else if (v.message.length > MESSAGE_MAX) e.message = `Please keep this under ${MESSAGE_MAX} characters.`;
  return e;
}

/* ------------------------------------------------------------------
   Presentational helpers
   ------------------------------------------------------------------ */
const inputClass =
  "mt-2 block min-h-12 w-full border-0 border-b border-charcoal/25 bg-transparent px-0 py-2 text-base text-charcoal placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#a2462e]";

function FieldShell({
  id,
  label,
  hint,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label text-grey">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="meta mt-2 text-[#a2462e]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="meta mt-2 text-taupe">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------
   Form
   ------------------------------------------------------------------ */
export function InquiryForm() {
  const uid = useId();
  const id = (f: Field) => `${uid}-${f}`;
  const [values, setValues] = useState<Values>(initial);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<Values | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-select a project type passed from a service page (?type=Office).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    const match = projectTypes.find((p) => p.toLowerCase() === t?.toLowerCase());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the URL after hydration
    if (match) setValues((v) => ({ ...v, type: match }));
  }, []);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const errors = validate(values);
  const show = (f: Field) => (submitted || touched[f] ? errors[f] : undefined);
  const describedBy = (f: Field) => (show(f) ? `${id(f)}-error` : undefined);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [f]: e.target.value }));
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const firstInvalid = (Object.keys(initial) as Field[]).find((f) => errors[f]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }
    // Demo only: nothing is sent anywhere. A real build would POST here.
    setSent(values);
  };

  if (sent) {
    const first = sent.name.trim().split(/\s+/)[0];
    return (
      <div ref={successRef} tabIndex={-1} className="anim-rise bg-ivory p-8 focus:outline-none md:p-14" role="status" aria-live="polite">
        <p className="meta text-copper-deep">Inquiry received (demo)</p>
        <h2 className="display-m mt-4">Thank you, {first}.</h2>
        <p className="mt-6 max-w-lg text-grey">
          In a real studio, a designer would now review your brief and call you within two working days to arrange a
          first conversation.
        </p>
        <div className="mt-8 border-l-2 border-copper bg-sand/60 p-5 text-sm">
          <p className="font-semibold">This is a demonstration form.</p>
          <p className="mt-1 text-grey">
            Your details were not sent, stored or shared with anyone. Zero mm Interior is a fictional studio created for
            this website demo.
          </p>
        </div>
        <dl className="meta mt-10 grid gap-x-8 gap-y-4 border-t border-charcoal/15 pt-8 sm:grid-cols-2">
          {[
            ["Project", projectTypeLabels[sent.type as keyof typeof projectTypeLabels] ?? sent.type],
            ["Location", sent.location],
            ["Size", `${Number(sent.size).toLocaleString("en-US")} sq ft`],
            ["Budget", sent.budget],
            ["Timeline", sent.timeline],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-taupe">{k}</dt>
              <dd className="mt-1 text-charcoal">{v}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className={buttonClass("outline", "mt-10")}
          onClick={() => {
            setValues(initial);
            setTouched({});
            setSubmitted(false);
            setSent(null);
          }}
        >
          Start another inquiry
        </button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={`${uid}-note`} className="bg-ivory p-6 sm:p-8 md:p-14">
      <p id={`${uid}-note`} className="meta mb-10 border-l-2 border-copper pl-4 text-grey">
        Demo form: it checks your entries but sends nothing to a real business.
      </p>

      {submitted && errorCount > 0 ? (
        <p role="alert" className="meta mb-10 bg-[#a2462e]/8 px-4 py-3 text-[#a2462e]">
          {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
        </p>
      ) : null}

      <fieldset>
        <legend className="display-s mb-8">About you</legend>
        <div className="grid gap-8 sm:grid-cols-2">
          <FieldShell id={id("name")} label="Full name" error={show("name")} className="sm:col-span-2">
            <input
              id={id("name")}
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              onBlur={blur("name")}
              aria-invalid={Boolean(show("name"))}
              aria-describedby={describedBy("name")}
              className={inputClass}
            />
          </FieldShell>
          <FieldShell id={id("phone")} label="Phone number" hint="Bangladeshi mobile, e.g. 01712 345678" error={show("phone")}>
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={set("phone")}
              onBlur={blur("phone")}
              aria-invalid={Boolean(show("phone"))}
              aria-describedby={describedBy("phone") ?? `${id("phone")}-hint`}
              className={inputClass}
            />
          </FieldShell>
          <FieldShell id={id("email")} label="Email" error={show("email")}>
            <input
              id={id("email")}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              onBlur={blur("email")}
              aria-invalid={Boolean(show("email"))}
              aria-describedby={describedBy("email")}
              className={inputClass}
            />
          </FieldShell>
        </div>
      </fieldset>

      <fieldset className="mt-16">
        <legend className="display-s mb-8">About the space</legend>
        <div className="grid gap-8 sm:grid-cols-2">
          <FieldShell id={id("type")} label="Project type" error={show("type")} className="sm:col-span-2">
            <select
              id={id("type")}
              name="type"
              value={values.type}
              onChange={set("type")}
              onBlur={blur("type")}
              aria-invalid={Boolean(show("type"))}
              aria-describedby={describedBy("type")}
              className={`${inputClass} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%232b2420%22/></svg>')] bg-[length:12px_8px] bg-[right_0.25rem_center] bg-no-repeat pr-8`}
            >
              <option value="" disabled>
                Choose one
              </option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {projectTypeLabels[t]}
                </option>
              ))}
            </select>
          </FieldShell>
          <FieldShell id={id("location")} label="Property location" hint="Area and city, e.g. Banani, Dhaka" error={show("location")}>
            <input
              id={id("location")}
              name="location"
              list={`${uid}-locations`}
              autoComplete="address-level2"
              value={values.location}
              onChange={set("location")}
              onBlur={blur("location")}
              aria-invalid={Boolean(show("location"))}
              aria-describedby={describedBy("location") ?? `${id("location")}-hint`}
              className={inputClass}
            />
            <datalist id={`${uid}-locations`}>
              {locations.map((l) => (
                <option key={l} value={l} />
              ))}
            </datalist>
          </FieldShell>
          <FieldShell id={id("size")} label="Approximate size (sq ft)" hint="A rough figure is fine" error={show("size")}>
            <input
              id={id("size")}
              name="size"
              type="number"
              inputMode="numeric"
              min={100}
              max={200000}
              step={50}
              value={values.size}
              onChange={set("size")}
              onBlur={blur("size")}
              aria-invalid={Boolean(show("size"))}
              aria-describedby={describedBy("size") ?? `${id("size")}-hint`}
              className={inputClass}
            />
          </FieldShell>
        </div>
      </fieldset>

      <fieldset className="mt-16">
        <legend className="display-s mb-8">Budget and timing</legend>

        <div role="radiogroup" aria-labelledby={`${uid}-budget-label`} aria-describedby={describedBy("budget")}>
          <p id={`${uid}-budget-label`} className="label text-grey">
            Estimated budget (BDT)
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {budgets.map((b) => (
              <label key={b} className="cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value={b}
                  checked={values.budget === b}
                  onChange={set("budget")}
                  onBlur={blur("budget")}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-11 items-center border border-charcoal/20 px-4 text-sm transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-copper hover:border-charcoal">
                  {b}
                </span>
              </label>
            ))}
          </div>
          {show("budget") ? (
            <p id={`${id("budget")}-error`} className="meta mt-2 text-[#a2462e]">
              {show("budget")}
            </p>
          ) : null}
        </div>

        <div role="radiogroup" aria-labelledby={`${uid}-timeline-label`} aria-describedby={describedBy("timeline")} className="mt-10">
          <p id={`${uid}-timeline-label`} className="label text-grey">
            Expected timeline
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {timelines.map((t) => (
              <label key={t} className="cursor-pointer">
                <input
                  type="radio"
                  name="timeline"
                  value={t}
                  checked={values.timeline === t}
                  onChange={set("timeline")}
                  onBlur={blur("timeline")}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-11 items-center border border-charcoal/20 px-4 text-sm transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-copper hover:border-charcoal">
                  {t}
                </span>
              </label>
            ))}
          </div>
          {show("timeline") ? (
            <p id={`${id("timeline")}-error`} className="meta mt-2 text-[#a2462e]">
              {show("timeline")}
            </p>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="mt-16">
        <legend className="display-s mb-8">Tell us more</legend>
        <FieldShell id={id("message")} label="Project description" error={show("message")}>
          <textarea
            id={id("message")}
            name="message"
            rows={6}
            maxLength={MESSAGE_MAX + 200}
            placeholder="Who will use the space, what is not working today, anything you already know you want."
            value={values.message}
            onChange={set("message")}
            onBlur={blur("message")}
            aria-invalid={Boolean(show("message"))}
            aria-describedby={[describedBy("message"), `${uid}-count`].filter(Boolean).join(" ")}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </FieldShell>
        <p id={`${uid}-count`} className={`meta mt-2 text-right ${values.message.length > MESSAGE_MAX ? "text-[#a2462e]" : "text-taupe"}`}>
          {values.message.length} / {MESSAGE_MAX}
        </p>
      </fieldset>

      <div className="mt-12 flex flex-col gap-6 border-t border-charcoal/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="meta max-w-sm text-grey">We would normally reply within two working days. In this demo, nothing is sent.</p>
        <button type="submit" className={buttonClass("solid")}>
          Send inquiry
          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
