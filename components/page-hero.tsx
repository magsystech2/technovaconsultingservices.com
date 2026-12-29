import Link from "next/link";
import type { ReactNode } from "react";
import { Photo, type PhotoName } from "./photo";

type Props = {
  title: string;
  /** The end of the headline, in light blue. */
  accent: string;
  lead: ReactNode; photo: PhotoName; alt: string;
  /** A short line above the headline. */
  eyebrow?: string;
  /** Tailwind classes: how wide the headline may run, and which part of the photo stays in view. */
  measure?: string; focus?: string;
  /** For a page whose form should stay in sight. */
  short?: boolean;
  /** Buttons under the text. */
  children?: ReactNode;
};

/** The opening every page shares: words on navy, a photo on the right half. Phones get the photo under the words. */
export function PageHero({ title, accent, lead, photo, alt, eyebrow, measure = "max-w-[13ch]", focus = "object-[50%_30%]", short, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white lg:bg-[linear-gradient(90deg,var(--color-night)_20%,var(--color-dusk)_50%)]">
      <div className={`wrap flex flex-col justify-center pt-11 pb-10 sm:py-16 ${short ? "lg:min-h-[28rem] lg:pt-14 lg:pb-28" : "lg:min-h-[min(52rem,42vw,calc(100svh-13rem))] lg:py-10"}`}>
        <div className="lg:w-1/2 lg:pr-16">
          {eyebrow && <p className="mb-7 flex items-center gap-3 text-[0.75rem] leading-snug font-bold tracking-[0.13em] text-[#c5e3ff] uppercase before:h-0.5 before:w-8 before:shrink-0 before:bg-glow sm:text-[0.8125rem]">{eyebrow}</p>}
          <h1 className={`${measure} text-hero`}>{title} <span className="text-glow">{accent}</span></h1>
          <p className="mt-6 max-w-[31rem] text-lead text-[#dbe6f5] 2xl:max-w-[37rem] 2xl:text-[1.4375rem]">{lead}</p>
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:left-[calc(50%-2.5rem)] lg:-z-10">
        <Photo name={photo} first alt={alt} className={`w-full object-cover ${short ? "aspect-[2/1]" : "aspect-[5/4]"} sm:aspect-[16/9] lg:aspect-auto lg:h-full ${focus}`} />
        <div className="absolute inset-y-0 left-0 hidden w-8 bg-[linear-gradient(90deg,var(--color-dusk),transparent)] lg:block" />
      </div>
    </section>
  );
}

/** The white strip of links under an opening. */
export function HeroStrip({ label, items }: { label: string; items: { href: string; title: string; text?: string }[] }) {
  return (
    <nav aria-label={label} className="border-b border-line bg-white">
      <ul className={`wrap grid divide-y divide-line lg:divide-y-0 lg:py-7 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {items.map((o) => (
          <li key={o.href} className="lg:border-l lg:border-line lg:pr-4 lg:pl-7 xl:pl-9 lg:first:border-0 lg:first:pl-0">
            <Link href={o.href} className="group flex min-h-14 flex-col justify-center py-4 lg:min-h-11 lg:py-1">
              <span className="font-display text-[1.1875rem] leading-tight font-semibold tracking-tight text-blue underline decoration-transparent decoration-2 underline-offset-[0.3em] transition-colors group-hover:decoration-azure xl:text-[1.3125rem]">{o.title}</span>
              {o.text && <span className="mt-2 text-[1rem] text-soft">{o.text}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
