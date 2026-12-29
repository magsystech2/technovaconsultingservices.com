"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { InquiryForm } from "./inquiry-form";
import { areaTitle } from "@/content/careers";
import { serviceTitle } from "@/content/services";
import type { Kind } from "@/lib/inquiry/fields";

const ways = [
  { kind: "business", title: "For companies", text: "Hire talent or get advice" },
  { kind: "candidate", title: "For candidates", text: "Send a resume or ask a question" },
] as const;

/** Two pathways on the contact page. The address decides which one is open, so every button can link straight to it. */
export function Pathways({ kind, preset }: { kind: Kind; preset?: string }) {
  return (
    <div>
      <nav aria-label="Choose a form" className="grid grid-cols-2 border-b border-line">
        {ways.map((w) => (
          <Link key={w.kind} href={`/contact?for=${w.kind}`} replace scroll={false} aria-current={w.kind === kind ? "true" : undefined}
            className="-mb-px border-b-4 border-transparent px-1 pt-2 pb-4 text-soft transition-colors hover:border-azure hover:text-blue aria-[current=true]:border-blue aria-[current=true]:text-navy sm:px-4">
            <b className="block font-display text-[1.25rem] leading-snug sm:text-sub">{w.title}</b>
            <span className="mt-1 block text-[0.9375rem] leading-snug">{w.text}</span>
          </Link>
        ))}
      </nav>
      <div className="pt-8"><InquiryForm key={`${kind}-${preset}`} kind={kind} preset={preset} /></div>
    </div>
  );
}

export function PathwaysFromAddress() {
  const q = useSearchParams();
  const kind: Kind = q.get("for") === "candidate" ? "candidate" : "business";
  const wanted = q.get(kind === "business" ? "service" : "area") ?? "";
  return <Pathways kind={kind} preset={(kind === "business" ? serviceTitle(wanted) : areaTitle(wanted)) ? wanted : undefined} />;
}

/** The candidate form on the careers page, with the field already chosen when the address names one. */
export function ApplyFromAddress() {
  const area = useSearchParams().get("area") ?? "";
  const preset = areaTitle(area) ? area : undefined;
  return <InquiryForm key={preset} kind="candidate" preset={preset} />;
}
