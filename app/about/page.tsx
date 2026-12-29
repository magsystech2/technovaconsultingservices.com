import { PageHero } from "@/components/page-hero";
import { Button, Heading, ToAdd } from "@/components/ui";
import { links, site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/about",
  "About Us: IT Consulting and Technology Staffing Company | TechNova",
  "TechNova Consulting Services pairs technology advice with technical recruiting for US companies. Read our mission, our values and how we work with clients and candidates.",
);

const facts = [["Founded", site.founded, "year"], ["Headquarters", site.headquarters, "city and state"], ["Leadership", site.leadership, "names and roles"]] as const;

const values = [
  ["Clarity", "We say what we can do, what we cannot, and what happens next."],
  ["Respect", "A hire changes a business and a person’s life. We treat both with care."],
  ["Curiosity", "We learn enough about the technology to ask useful questions."],
  ["Fairness", "People are considered for their skills and experience."],
  ["Follow-through", "We stay in touch after the contract is signed or the new hire has started."],
];

const steps = [
  ["Listen", "We start with the goal, the deadline and what has been tried already."],
  ["Define", "Together we write down the outcome, the skills it takes and how success will be judged."],
  ["Deliver", "Our consultants do the work, or our recruiters bring you people who can."],
  ["Follow up", "We check that the result holds, and adjust when your needs change."],
];

const why = [
  ["A technical conversation from the start", "You can talk about architecture, tools and trade-offs without translating them for a recruiter first."],
  ["Room to grow or scale back", "Begin with one person or one question. Add more only when it proves useful."],
  ["One relationship", "The same people can help with the plan, the project and the hiring."],
];

const promises = [
  { title: "To our clients", items: ["We tell you when we are not the right firm for a request.", "We present people we have spoken with, not a stack of resumes.", "We keep your plans and open roles confidential."] },
  { title: "To our candidates", items: ["We ask you before we send your resume to any employer.", "We describe the role, the pay range and the process as they are.", "We tell you when a role is filled or you are no longer being considered."] },
];

export default function About() {
  return (
    <>
      <PageHero photo="talk" alt="Three colleagues in conversation beside a tall office window" title="The right technology needs" accent="the right people."
        lead="At TechNova Consulting Services, we believe the right combination of technology, expertise, and people creates meaningful business impact. We partner with organizations to deliver technology solutions and connect them with professionals who help drive innovation and growth." />

      <section className="wrap band grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <Heading title="Who we are" />
        <div>
          <p className="text-lead">TechNova Consulting Services is an IT consulting, technology staffing and recruitment company. We serve startups, mid-sized businesses and enterprises in the United States, and the engineers, analysts and managers who want to do good work for them.</p>
          <p className="mt-5 text-soft">A technology project needs a sound decision, a workable plan and people who can deliver it. That is why we keep consulting and recruiting under one roof.</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {facts.filter(([, v]) => v || !site.live).map(([label, value, missing]) => (
              <div key={label} className="border-t border-line pt-4"><dt className="font-semibold">{label}</dt><dd className="mt-1.5 text-soft">{value ?? <ToAdd>{missing}</ToAdd>}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-blue text-white">
        <div className="wrap band grid gap-14 lg:grid-cols-2 lg:gap-20">
          {[["Our mission", "To help organizations make sound technology decisions, and to connect them with people who can carry those decisions through."], ["Our vision", "A market where companies find the skills they need without guesswork, and professionals find work that uses what they do best."]].map(([t, x]) => (
            <div key={t}><h2 className="text-lead font-semibold">{t}</h2><p className="mt-5 font-display text-[clamp(1.625rem,1.2rem+1.5vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.02em]">{x}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap band">
        <Heading title="What we value" />
        <dl className="mt-10">
          {values.map(([name, text]) => (
            <div key={name} className="rise grid gap-2 border-t border-line py-6 lg:grid-cols-[1fr_1.35fr] lg:items-baseline lg:gap-20">
              <dt className="font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.025em] text-blue">{name}</dt>
              <dd className="text-lead text-ink">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <Heading title="How we work">The same four steps, whether you need a plan, a project team or one person.</Heading>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map(([name, text], i) => (
              <li key={name} className="relative pt-9 before:absolute before:top-2 before:left-0 before:size-4 before:rotate-45 before:bg-blue after:absolute after:top-[0.9375rem] after:right-0 after:left-8 after:h-px after:bg-blue/40">
                <h3 className="text-sub">{i + 1}. {name}</h3>
                <p className="mt-3 text-soft">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap band grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <Heading title="Why businesses choose TechNova" />
        <div className="grid gap-9">
          {why.map(([t, x]) => <div key={t}><h3 className="text-sub">{t}</h3><p className="mt-2.5 max-w-xl text-soft">{x}</p></div>)}
        </div>
      </section>

      <section className="bg-sky">
        <div className="wrap band">
          <Heading title="Our commitments">We serve two sides of every hire, and we owe both the truth.</Heading>
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
            {promises.map((p) => (
              <div key={p.title}>
                <h3 className="text-sub text-blue">{p.title}</h3>
                <ul className="mt-5">{p.items.map((x) => <li key={x} className="border-t border-navy/25 py-5 text-lead">{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href={links.talk}>Talk to Our Team</Button>
            <Button href={links.resume} look="outline">Submit Your Resume</Button>
          </div>
        </div>
      </section>
    </>
  );
}
