import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

const looks = {
  primary: "bg-blue text-white hover:bg-blue-dark",
  light: "bg-white text-navy hover:bg-sky",
  outline: "border border-blue text-blue hover:bg-blue hover:text-white",
  outlineLight: "border border-white/60 text-white hover:bg-white hover:text-navy hover:border-white",
};
export type Look = keyof typeof looks;
export const buttonClass = (look: Look = "primary", extra = "") =>
  `inline-flex min-h-13 items-center justify-center gap-2.5 rounded-md px-6 py-3 text-center font-semibold leading-tight transition duration-200 active:translate-y-px disabled:opacity-60 ${looks[look]} ${extra}`;

export function Button({ href, look, children, className }: { href: string; look?: Look; children: ReactNode; className?: string }) {
  return <Link href={href} className={buttonClass(look, className)}>{children}</Link>;
}

/** An underlined link with a 44px target. */
export function TextLink({ href, children, light }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[0.35em] transition-colors ${light ? "text-white decoration-azure hover:decoration-white" : "text-blue decoration-azure hover:decoration-blue"}`}>
      {children}
    </Link>
  );
}

/** A fact the company still has to confirm. It is dashed and labelled before launch, and left out of the live site. */
export function ToAdd({ children }: { children: ReactNode }) {
  if (site.live) return null;
  return <span className="inline-block max-w-full rounded-md border border-dashed border-current px-2.5 py-0.5 text-[0.9375rem] font-medium">To add: {children}</span>;
}

export function Heading({ title, children, light, id }: { title: ReactNode; children?: ReactNode; light?: boolean; id?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-title">{title}</h2>
      {children && <p className={`mt-5 max-w-2xl text-lead ${light ? "text-pale" : "text-soft"}`}>{children}</p>}
    </div>
  );
}
