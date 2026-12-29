import { HeroStrip, PageHero } from "@/components/page-hero";
import { Button, TextLink } from "@/components/ui";
import { serviceGroups } from "@/content/services";
import { links } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/services",
  "IT Consulting, IT Staffing Solutions & Technical Recruiting | TechNova",
  "IT consulting, contract IT staffing, contract-to-hire, direct hire technology staffing, software engineering recruitment and workforce planning for US companies.",
);

const ask = (slug: string) => `/contact?for=business&service=${slug}#inquiry`;

export default function Services() {
  return (
    <>
      <PageHero photo="advice" alt="An adviser and a client working through a plan at a table" title="Advice, people," accent="or both."
        lead="IT consulting and technology staffing for US companies. Start with the part you need today." />
      <HeroStrip label="Service categories" items={serviceGroups.map((g) => ({ href: `#${g.slug}`, title: g.title }))} />

      {serviceGroups.map((g, i) => {
        const night = i === 2;
        const cards = i % 2 === 1;
        return (
          <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-title`} className={["bg-white", "bg-mist", "bg-navy text-white", "bg-white"][i]}>
            <div className="wrap band">
              <div className="max-w-3xl">
                <h2 id={`${g.slug}-title`} className="text-title">{g.title}</h2>
                <p className={`mt-5 max-w-2xl text-lead ${night ? "text-pale" : "text-soft"}`}>{g.lead}</p>
              </div>
              {cards ? (
                <div className={`mt-12 grid gap-5 md:grid-cols-2 ${g.services.length === 5 ? "xl:grid-cols-6" : ""}`}>
                  {g.services.map((s, n) => (
                    <article key={s.slug} className={`group flex flex-col rounded-lg border border-line bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-[0_18px_40px_-22px_rgb(10_29_68/.45)] sm:p-8 ${g.services.length === 5 ? (n < 3 ? "xl:col-span-2" : "xl:col-span-3") : ""} ${g.services.length === 5 && n === 4 ? "md:col-span-2 xl:col-span-3" : ""}`}>
                      <h3 className="text-sub">{s.title}</h3>
                      <p className="mt-3 text-soft">{s.text}</p>
                      <p className="mt-5 border-l-4 border-azure pl-4 font-medium">{s.value}</p>
                      <div className="mt-auto pt-5"><TextLink href={ask(s.slug)}>{s.cta}</TextLink></div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-12">
                  {g.services.map((s) => (
                    <article key={s.slug} className={`grid gap-x-12 gap-y-3 border-t py-8 lg:grid-cols-[1.1fr_1.5fr_1.3fr] ${night ? "border-white/20" : "border-line"}`}>
                      <h3 className="text-sub">{s.title}</h3>
                      <p className={night ? "text-pale" : "text-soft"}>{s.text}</p>
                      <div>
                        <p className="font-medium">{s.value}</p>
                        <TextLink href={ask(s.slug)} light={night}>{s.cta}</TextLink>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="bg-blue text-white">
        <div className="wrap flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <h2 className="max-w-[20ch] text-title">Not sure which one fits? Describe the problem.</h2>
          <Button href={links.talk} look="light" className="shrink-0">Talk to Our Team</Button>
        </div>
      </section>
    </>
  );
}
