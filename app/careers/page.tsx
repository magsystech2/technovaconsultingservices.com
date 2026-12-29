import Link from "next/link";
import { Suspense } from "react";
import { InquiryForm } from "@/components/inquiry-form";
import { ApplyFromAddress } from "@/components/pathways";
import { PageHero } from "@/components/page-hero";
import { Button, Heading, TextLink, ToAdd } from "@/components/ui";
import { hiringAreas } from "@/content/careers";
import { links, site } from "@/content/site";
import { getJobs } from "@/lib/jobs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/careers",
  "Technology Careers: Contract and Direct Hire IT Jobs | TechNova",
  "Submit your resume to TechNova. We connect software, data, cloud, AI, product and project professionals with contract, contract-to-hire and direct hire roles in the US.",
);

const reasons = [
  ["We read before we call", "When we contact you, it is about a role that fits the resume you sent."],
  ["You know what you are applying for", "We share the work, the pay range and the interview steps before you say yes."],
  ["Your choice of arrangement", "Contract, contract-to-hire or permanent. Tell us what suits your life now."],
];

const steps = [
  ["Send your resume", "Use the form on this page. Choose the area closest to your work."],
  ["We talk", "If there is a possible match, we call to hear what you want next."],
  ["You approve", "We send your resume to an employer only after you agree."],
  ["You interview", "We help you prepare, and we pass on feedback when we receive it."],
];

export default async function Careers() {
  const jobs = await getJobs();
  const demo = jobs.some((j) => j.demo);
  return (
    <>
      <PageHero photo="desk" alt="A software engineer laughing with a colleague at her desk" title="Build Your Future" accent="with TechNova."
        lead="We connect talented professionals with opportunities that match their skills, experience, and career aspirations.">
        <Button href={links.resume} look="light">Submit Your Resume</Button>
        <Button href={links.jobs} look="outlineLight">Explore Opportunities</Button>
      </PageHero>

      <section className="wrap band">
        <Heading title="Why work with us" />
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {reasons.map(([t, x]) => <div key={t} className="border-t-4 border-azure pt-6"><h3 className="text-sub">{t}</h3><p className="mt-3 text-soft">{x}</p></div>)}
        </div>
      </section>

      <section className="bg-sky">
        <div className="wrap band grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Heading title="Areas we hire for">Choose yours to start an application.</Heading>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {hiringAreas.map((a) => <li key={a.slug} className="border-t border-navy/25"><Link href={`/careers?area=${a.slug}#apply`} className="flex min-h-16 items-center py-3 font-display text-[1.25rem] leading-snug font-semibold tracking-tight text-navy transition-colors hover:text-blue">{a.title}</Link></li>)}
          </ul>
        </div>
      </section>

      <section id="opportunities" className="wrap band">
        <Heading title="Career opportunities">
          {demo ? "The three listings below are demo content that shows the layout. They are not real vacancies." : jobs.length ? "Open roles, updated as they change." : "We have no public listings right now. Send your resume and we will contact you when a suitable role opens."}
        </Heading>
        {jobs.length > 0 && (
          <ul className="mt-12">
            {jobs.map((j) => (
              <li key={j.id} className={`grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[1.2fr_1.6fr_auto] lg:items-center ${j.demo ? "mb-4 rounded-lg border-2 border-dashed border-soft/50 px-6 sm:px-8" : "border-t border-line"}`}>
                <div>
                  {j.demo && <p className="mb-2 text-[0.9375rem] font-semibold text-blue">Demo listing</p>}
                  <h3 className="text-sub">{j.title}</h3>
                  <p className="mt-1 text-soft">{[j.type, j.location].filter(Boolean).join(", ")}</p>
                </div>
                <p className="text-soft">{j.summary}</p>
                {j.url ? <a href={j.url} className="inline-flex min-h-11 items-center font-semibold text-blue underline decoration-azure decoration-2 underline-offset-[0.35em]">Apply<span className="sr-only"> for {j.title}</span></a> : <TextLink href={`/careers?area=${j.area}#apply`}>{j.demo ? "Try the form" : "Apply"}<span className="sr-only"> for {j.title}</span></TextLink>}
              </li>
            ))}
          </ul>
        )}
        {!demo && !jobs.length && <div className="mt-8"><Button href={links.resume}>Submit Your Resume</Button></div>}
      </section>

      <section id="apply" className="bg-mist">
        <div className="wrap band grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <Heading title="Submit your resume" />
            <ol className="mt-9 grid gap-7">
              {steps.map(([t, x], i) => <li key={t} className="grid grid-cols-[2.25rem_1fr]"><span className="font-display text-[1.375rem] leading-tight font-semibold text-blue" aria-hidden="true">{i + 1}</span><div><h3 className="text-[1.1875rem] leading-snug">{t}</h3><p className="mt-1.5 text-soft">{x}</p></div></li>)}
            </ol>
            {(site.equalOpportunity || !site.live) && <p className="mt-10 border-t border-line pt-6 text-[0.9375rem] text-soft">{site.equalOpportunity ?? <ToAdd>approved equal opportunity statement</ToAdd>}</p>}
          </div>
          <div className="self-start rounded-lg bg-white p-6 sm:p-10">
            <Suspense fallback={<InquiryForm kind="candidate" />}><ApplyFromAddress /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
