"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { FileText, Upload } from "lucide-react";
import { hiringAreas } from "@/content/careers";
import { serviceGroups } from "@/content/services";
import { FIELDS, FILE_TYPES, LIMITS, TRAP, fileError, validate, type Errors, type Kind } from "@/lib/inquiry/fields";
import { buttonClass } from "./ui";

type Reply = { ok: boolean; mode?: string; message?: string; errors?: Errors };

/** The business and candidate forms. The rules live in lib/inquiry/fields.ts and are checked again on the server. */
export function InquiryForm({ kind, preset }: { kind: Kind; preset?: string }) {
  const business = kind === "business";
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "test">("idle");
  const [problem, setProblem] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const id = (f: string) => `${kind}-${f}`;

  useEffect(() => { opened.current = Date.now(); }, []);
  useEffect(() => { if (state === "sent" || state === "test") done.current?.focus(); }, [state]);

  const show = (e: Errors) => {
    setErrors(e);
    const first = [...FIELDS[kind].slice(0, -1), "resume", "message"].find((f) => e[f]);
    if (first) form.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
  };
  const clear = (f: string) => errors[f] && setErrors(({ [f]: _, ...rest }) => rest);

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (state === "sending") return;
    setProblem("");
    const data = new FormData(ev.currentTarget);
    const values = Object.fromEntries(FIELDS[kind].map((f) => [f, String(data.get(f) ?? "").trim()]));
    const found = validate(kind, values);
    if (!business) { const bad = fileError(file); if (bad) found.resume = bad; }
    if (Object.keys(found).length) return show(found);

    data.set("kind", kind);
    data.set("elapsed", String(Date.now() - opened.current));
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: data });
      const reply: Reply = await res.json();
      if (reply.ok) return setState(reply.mode === "saved-locally" ? "test" : "sent");
      setState("idle");
      setProblem(reply.message ?? "Your message was not sent. Please try again.");
      if (reply.errors) show(reply.errors);
    } catch {
      setState("idle");
      setProblem("Your message was not sent. Check your connection and try again.");
    }
  }

  if (state === "sent" || state === "test") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-lg bg-sky p-7 outline-none sm:p-10">
        <h3 className="text-[1.75rem] leading-tight tracking-tight">{business ? "Thank you. We have your message." : "Thank you. We have your resume."}</h3>
        <p className="mt-3 max-w-lg text-lead text-ink">{business ? "We will read it and reply by email." : "We will read it and email you if we see a good match, or if we have a question."}</p>
        {state === "test" && <p className="mt-5 text-soft"><b className="text-ink">Test mode:</b> this was saved in the .outbox folder on this computer. Nothing was emailed.</p>}
      </div>
    );
  }

  const field = (f: string, label: string, input: (p: Record<string, unknown>) => ReactNode, o: { wide?: boolean; optional?: boolean; hint?: string } = {}) => {
    const notes = [errors[f] && `${id(f)}-error`, o.hint && `${id(f)}-hint`].filter(Boolean).join(" ") || undefined;
    return (
      <div className={o.wide ? "sm:col-span-2" : ""}>
        <label htmlFor={id(f)} className="mb-1.5 block font-semibold">{label}{o.optional && <span className="font-normal text-soft"> (optional)</span>}</label>
        {input({ id: id(f), name: f, maxLength: LIMITS[f], "aria-invalid": errors[f] ? true : undefined, "aria-describedby": notes, "aria-required": !o.optional || undefined, onChange: () => clear(f), className: "field" })}
        {o.hint && <p id={`${id(f)}-hint`} className="mt-1.5 text-[0.9375rem] text-soft">{o.hint}</p>}
        {errors[f] && <p id={`${id(f)}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-error">{errors[f]}</p>}
      </div>
    );
  };

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label={business ? "Business inquiry" : "Candidate inquiry"} className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
      {field("name", "Full name", (p) => <input {...p} type="text" autoComplete="name" />, { wide: !business })}
      {business && field("company", "Company name", (p) => <input {...p} type="text" autoComplete="organization" />)}
      {field("email", business ? "Business email" : "Email", (p) => <input {...p} type="email" inputMode="email" autoComplete="email" />)}
      {field("phone", "Phone number", (p) => <input {...p} type="tel" autoComplete="tel" />, { optional: true })}
      {business
        ? field("service", "Service required", (p) => (
            <select {...p} defaultValue={preset ?? ""}>
              <option value="" disabled>Choose a service</option>
              <option value="not-sure">Not sure yet</option>
              {serviceGroups.map((g) => <optgroup key={g.slug} label={g.title}>{g.services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}</optgroup>)}
            </select>
          ), { wide: true })
        : field("area", "Area of expertise", (p) => (
            <select {...p} defaultValue={preset ?? ""}>
              <option value="" disabled>Choose your area</option>
              {hiringAreas.map((a) => <option key={a.slug} value={a.slug}>{a.title}</option>)}
            </select>
          ), { wide: true })}
      {!business && field("resume", "Resume", ({ maxLength: _, className: __, ...p }) => (
        <div className={`relative flex min-h-24 items-center gap-4 rounded-md border-2 border-dashed px-5 py-4 transition-colors focus-within:border-blue focus-within:bg-sky hover:border-blue hover:bg-mist ${errors.resume ? "border-error" : "border-[#7a8aa5]"}`}>
          {file ? <FileText aria-hidden="true" className="size-7 shrink-0 text-blue" strokeWidth={1.5} /> : <Upload aria-hidden="true" className="size-7 shrink-0 text-blue" strokeWidth={1.5} />}
          <span className="min-w-0" aria-hidden="true">
            <b className={`block font-semibold ${file ? "truncate" : ""}`}>{file ? file.name : "Choose a file or drop it here"}</b>
            {file && <span className="text-[0.9375rem] text-soft">{file.size < 1048576 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / 1048576).toFixed(1)} MB`}. Choose again to replace it.</span>}
          </span>
          <input {...p} type="file" accept={FILE_TYPES} className="absolute inset-0 size-full cursor-pointer opacity-0" onChange={(e) => { setFile(e.target.files?.[0] ?? null); clear("resume"); }} />
        </div>
      ), { wide: true, hint: "PDF or Word (.docx), up to 4 MB." })}
      {field("message", business ? "What do you need?" : "Message", (p) => <textarea {...p} rows={5} />, { wide: true, optional: !business })}

      {/* Hidden from people. Robots fill it in, and their messages are dropped. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden"><label>Leave this empty<input name={TRAP} type="text" tabIndex={-1} autoComplete="off" /></label></div>

      <div className="sm:col-span-2">
        <p className="mb-5 text-[0.9375rem] text-soft">
          {business ? "We use these details only to answer your inquiry." : "Please leave out your Social Security number, date of birth and other sensitive details."} <Link href="/privacy" className="font-medium text-blue underline underline-offset-4">Privacy</Link>
        </p>
        <div role="alert">{problem && <p className="mb-5 rounded-md border-l-4 border-error bg-[#fdf0ef] px-4 py-3 font-medium text-error">{problem}</p>}</div>
        <button type="submit" disabled={state === "sending"} className={buttonClass("primary", "w-full sm:w-auto")}>
          {state === "sending" ? "Sending…" : business ? "Send Inquiry" : "Submit Your Resume"}
        </button>
        <noscript><p className="mt-4 font-medium">This form needs JavaScript. Please turn it on, or contact us directly.</p></noscript>
      </div>
    </form>
  );
}
