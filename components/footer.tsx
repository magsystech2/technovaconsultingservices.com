import Link from "next/link";
import { links, nav, site } from "@/content/site";
import { serviceGroups } from "@/content/services";
import { ContactDetails } from "./contact-details";
import { Logo } from "./logo";

const item = "inline-flex min-h-11 items-center text-pale transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.3fr_1.8fr] lg:py-20">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-pale">IT consulting, technology staffing and talent solutions for companies in the United States.</p>
        </div>
        <nav aria-label="Pages">
          <h2 className="text-base font-semibold">Company</h2>
          <ul className="mt-2">{nav.map((n) => <li key={n.href}><Link className={item} href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="text-base font-semibold">Services</h2>
          <ul className="mt-2">
            {serviceGroups.map((g) => <li key={g.slug}><Link className={item} href={`/services#${g.slug}`}>{g.title}</Link></li>)}
            <li><Link className={item} href={links.resume}>Submit Your Resume</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold">Contact</h2>
          <ContactDetails className="mt-2 text-pale" />
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5 text-[0.9375rem] text-pale">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <Link className={item} href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
