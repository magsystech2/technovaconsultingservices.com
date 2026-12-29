import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";

/** Email, phone and address from content/site.ts. A line that is not filled in there is left out. */
export function ContactDetails({ className = "" }: { className?: string }) {
  const rows = [
    { key: "email", icon: Mail, value: site.email, href: (v: string) => `mailto:${v}` },
    { key: "phone", icon: Phone, value: site.phone, href: (v: string) => `tel:${v.replace(/[^+\d]/g, "")}` },
    { key: "address", icon: MapPin, value: site.address, href: null },
  ] as const;
  const shown = rows.filter((r) => r.value);
  return (
    <div className={className}>
      <ul>
        {shown.map(({ key, icon: Icon, value, href }) => (
          <li key={key} className="flex min-h-11 items-center gap-3">
            <Icon aria-hidden="true" className="size-5 shrink-0 opacity-80" strokeWidth={1.75} />
            {href ? <a href={href(value!)} className="inline-flex min-h-11 min-w-0 items-center underline decoration-current/40 underline-offset-4 hover:decoration-current"><span className="min-w-0 [overflow-wrap:anywhere]">{key === "email" ? <>{value!.split("@")[0]}@<wbr />{value!.split("@")[1]}</> : value}</span></a> : <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
