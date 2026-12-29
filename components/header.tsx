"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { links, nav } from "@/content/site";
import { Logo } from "./logo";
import { Button } from "./ui";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // While the phone menu is open the page behind it neither scrolls nor takes focus. Escape closes it.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    behind.forEach((e) => (e.inert = true));
    document.body.style.overflow = "hidden";
    addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => {
      behind.forEach((e) => (e.inert = false));
      document.body.style.overflow = "";
      removeEventListener("keydown", esc);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const here = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="TechNova Consulting Services, home" onClick={() => setOpen(false)}><Logo /></Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={here(n.href)} className="relative flex min-h-11 items-center px-3.5 font-medium whitespace-nowrap text-ink transition-colors after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blue after:transition-transform hover:text-blue hover:after:scale-x-100 aria-[current=page]:text-blue aria-[current=page]:after:scale-x-100">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden gap-3 lg:flex">
          <div className="hidden xl:block"><Button href={links.resume} look="outline">Submit Your Resume</Button></div>
          <Button href={links.hire}>Hire Talent</Button>
        </div>

        <button ref={toggle} type="button" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)} className="-mr-2 grid size-12 place-items-center rounded-md text-navy hover:bg-mist lg:hidden">
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div id="phone-menu" hidden={!open} className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-white lg:hidden">
        <nav aria-label="Phone" className="wrap flex min-h-full flex-col justify-between gap-8 py-6">
          <ul>
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line">
                <Link href={n.href} aria-current={here(n.href)} onClick={() => setOpen(false)} className="flex min-h-16 items-center font-display text-2xl font-semibold tracking-tight text-navy aria-[current=page]:text-blue">{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 pb-4" onClick={() => setOpen(false)}>
            <Button href={links.hire}>Hire Talent</Button>
            <Button href={links.resume} look="outline">Submit Your Resume</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
