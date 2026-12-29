import Link from "next/link";
import { ContactDetails } from "@/components/contact-details";
import { HeroStrip, PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { ServicePanels } from "@/components/service-panels";
import { Button, Heading, TextLink } from "@/components/ui";
import { hiringAreas } from "@/content/careers";
import { links, site, testimonials } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/",
  "IT Consulting & IT Staffing Services USA | TechNova",
  "TechNova Consulting Services helps US companies with IT consulting, contract IT staffing, direct hire and technical recruiting. Hire talent or submit your resume.",
);

const reasons = [
  ["One team for the plan and the people", "Consulting and hiring often sit with different suppliers. With us, the people who understand your technology goals also help define the roles you need."],
  ["The role is clear before the search starts", "We agree the must-have skills, the working arrangement and who decides. You review fewer candidates, and they fit better."],
  ["A hiring model that suits the work", "Contract for a deadline, contract-to-hire when you want to be sure, direct hire for the long term. We help you choose."],
  ["Straight answers for both sides", "Clients hear when a requirement is unrealistic. Candidates hear where they stand."],
];

const industries = [
  ["Technology and software", "Product engineering, platform teams and release support"],
  ["Financial services and insurance", "Secure systems, data quality and reporting"],
  ["Healthcare and life sciences", "Patient data, system integration and privacy"],
  ["Retail and e-commerce", "Online stores, inventory and customer data"],
  ["Manufacturing and logistics", "Planning systems, connected equipment and tracking"],
  ["Telecom and media", "Large-scale networks, streaming and billing"],
];

const models = [
  { slug: "contract-staffing", title: "Contract", best: "You have a deadline, a project or a gap to cover.", how: "A consultant joins for an agreed period. Extend it or end it as the work changes.", line: "contract" },
  { slug: "contract-to-hire", title: "Contract-to-hire", best: "You want to work together before you decide.", how: "The person starts on contract. At an agreed point, you choose whether to make a permanent offer.", line: "both" },
  { slug: "direct-hire", title: "Direct hire", best: "The role is permanent from day one.", how: "We search and screen. You interview, choose and employ the person directly.", line: "direct" },
];

const skills = [
  ["Software engineering", "Java, C# and .NET, Python, JavaScript and TypeScript, React, Angular, Node.js, iOS and Android"],
  ["Data and analytics", "SQL, Snowflake, Databricks, Apache Spark, Power BI, Tableau"],
  ["AI and machine learning", "PyTorch, TensorFlow, language model applications, model testing and monitoring"],
  ["Cloud and DevOps", "AWS, Microsoft Azure, Google Cloud, Kubernetes, Terraform, automated releases"],
  ["Product and project delivery", "Product discovery, roadmaps, business analysis, Agile and Scrum, program management"],
];

/** Shows how long each hiring model lasts and where the decision falls. */
function ModelLine({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 300 40" className="h-10 w-full max-w-75" aria-hidden="true">
      {kind !== "direct" && <path d={kind === "both" ? "M8 20H140" : "M8 20H200"} stroke="#0b57d0" strokeWidth="4" strokeDasharray="10 7" />}
      {kind === "both" && <path d="M156 20H300" stroke="#0a1d44" strokeWidth="6" />}
      {kind === "direct" && <path d="M8 20H300" stroke="#0a1d44" strokeWidth="6" />}
      <circle cx="8" cy="20" r="7" fill={kind === "direct" ? "#0a1d44" : "#0b57d0"} />
      {kind === "both" && <path d="M148 6 162 20 148 34 134 20Z" fill="#3aa9ff" />}
      {kind === "contract" && <path d="M204 9V31" stroke="#0b57d0" strokeWidth="4" />}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <PageHero photo="team" alt="Five people talking around a table in a bright office" eyebrow="U.S.-based technology partner" measure="max-w-[20ch] [&>span]:block lg:whitespace-nowrap" title="IT Consulting &" accent="Technology Staffing"
        lead={<>TechNova helps companies across the U.S. plan software projects, hire IT professionals, and build teams for <span className="whitespace-nowrap">long-term</span> growth.</>}>
        <Button href={links.hire} look="light">Hire Talent</Button>
        <Button href={links.jobs} look="outlineLight">Explore IT Jobs</Button>
      </PageHero>
      <HeroStrip label="Main services" items={[
        { href: "/services#it-consulting", title: "IT Consulting", text: "Plan and deliver software projects." },
        { href: "/services#it-staffing", title: "Technology Staffing", text: "Fill technical roles on your team." },
        { href: "/services#technology-talent", title: "Talent Solutions", text: "Plan future hires and close skills gaps." },
      ]} />

      <section className="wrap band grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <h2 className="text-title">Connecting Technology, Talent &amp; Innovation.</h2>
        <div className="self-end">
          <p className="text-lead text-soft">TechNova Consulting Services helps organizations accelerate business growth through innovative technology consulting, strategic workforce solutions, and exceptional talent.</p>
          <div className="mt-4"><TextLink href="/about">About TechNova</TextLink></div>
        </div>
      </section>

      <section className="wrap pb-[clamp(4.5rem,3rem+6vw,8.5rem)]" aria-labelledby="services">
        <Heading id="services" title="What we do" />
        <div className="mt-10"><ServicePanels /></div>
      </section>

      <section className="bg-mist">
        <div className="wrap band grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start"><Heading title="Why choose TechNova?">Technology plans fail for lack of people as often as for lack of tools. We work on both.</Heading>
            <Photo name="plan" alt="Two people working through a plan drawn on paper" className="cut mt-10 aspect-[4/3] w-full object-cover" /></div>
          <ul>
            {reasons.map(([title, text]) => (
              <li key={title} className="rise border-t border-line py-8 first:border-0 first:pt-0 last:pb-0">
                <h3 className="text-sub">{title}</h3>
                <p className="mt-3 max-w-xl text-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <Heading title="Industries we support">The skills are similar. The rules, risks and pace are not, so we ask about your industry first.</Heading>
        <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
          {industries.map(([name, need]) => (
            <div key={name} className="border-t border-line py-6">
              <dt className="font-display text-sub font-semibold">{name}</dt>
              <dd className="mt-1.5 text-soft">{need}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-sky">
        <div className="wrap band">
          <Heading title="Three ways to bring people in">Our talent solutions differ in who decides, and when.</Heading>
          <div className="mt-14 grid gap-14 lg:grid-cols-3 lg:gap-10">
            {models.map((m) => (
              <article key={m.slug} className="rise flex flex-col">
                <ModelLine kind={m.line} />
                <h3 className="mt-5 font-display text-[2rem] leading-tight font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-4 text-lead text-ink">{m.best}</p>
                <p className="mt-3 text-soft">{m.how}</p>
                <div className="mt-auto pt-4"><TextLink href={`/contact?for=business&service=${m.slug}#inquiry`}>Ask about {m.title.toLowerCase()}</TextLink></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep text-white">
        <div className="wrap band">
          <Heading title="Technology capabilities" light>The skills we advise on and recruit for.</Heading>
          <dl className="mt-12">
            {skills.map(([area, list]) => (
              <div key={area} className="grid gap-2 border-t border-white/20 py-7 lg:grid-cols-[1fr_2fr] lg:gap-16">
                <dt className="font-display text-sub font-semibold">{area}</dt>
                <dd className="max-w-3xl text-lead text-pale">{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-blue text-white">
        <div className="wrap flex flex-col gap-9 py-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:py-24">
          <div>
            <h2 className="max-w-[16ch] text-title">Tell us the role, or the problem behind it.</h2>
            <p className="mt-5 max-w-xl text-lead">You may need one engineer, a whole team, or a second opinion before you hire anyone.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href={links.hire} look="light">Hire Talent</Button>
            <Button href={links.talk} look="outlineLight">Talk to Our Team</Button>
          </div>
        </div>
      </section>

      <section className="wrap band grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <Heading title="Looking for your next role?">Choose your field and send your resume. We use it to match you with roles that suit your skills and plans.</Heading>
          <div className="mt-8"><Button href={links.resume}>Submit Your Resume</Button></div>
        </div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2">
          {hiringAreas.map((a) => (
            <li key={a.slug} className="border-t border-line">
              <Link href={`/careers?area=${a.slug}#apply`} className="flex min-h-16 items-center py-3 font-semibold text-navy transition-colors hover:text-blue">{a.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      {(testimonials.length > 0 || !site.live) && (
        <section className="bg-mist">
          <div className="wrap band">
            <h2 className="text-sub">What clients and candidates say</h2>
            {testimonials.length ? (
              <div className="mt-10 grid gap-12 lg:grid-cols-2">
                {testimonials.map((t) => (
                  <figure key={t.name}>
                    <blockquote className="font-display text-title font-medium">“{t.quote}”</blockquote>
                    <figcaption className="mt-6 text-soft"><b className="text-ink">{t.name}</b><br />{t.role}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-lg border-2 border-dashed border-soft/60 p-7 sm:p-12">
                <p className="max-w-[24ch] font-display text-title font-medium text-soft">A real quote goes here.</p>
                <p className="mt-6 max-w-xl text-soft">Placeholder. Add a client or candidate’s own words, name and role, with their written permission. This section stays off the live site until then.</p>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="wrap band grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading title="Talk to our team">Choose the form that fits, and it reaches the right person.</Heading>
          <ContactDetails className="mt-7" />
        </div>
        <ul className="self-center">
          {[
            ["/contact?for=business#inquiry", "I need talent or advice", "For companies hiring, planning a project or looking for a consultant."],
            ["/contact?for=candidate#inquiry", "I am looking for work", "For professionals who want to ask a question or share a resume."],
          ].map(([href, title, text]) => (
            <li key={href} className="border-t border-line last:border-b">
              <Link href={href} className="group block py-8">
                <span className="font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-navy underline decoration-transparent decoration-2 underline-offset-[0.3em] transition-colors group-hover:text-blue group-hover:decoration-azure">{title}</span>
                <span className="mt-2 block text-soft">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
