import { Suspense } from "react";
import { ContactDetails } from "@/components/contact-details";
import { PageHero } from "@/components/page-hero";
import { Pathways, PathwaysFromAddress } from "@/components/pathways";
import { TextLink } from "@/components/ui";
import { links } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/contact",
  "Contact Us: Hire IT Talent or Submit Your Resume | TechNova",
  "Contact TechNova Consulting Services about IT consulting, contract staffing or direct hire, or send your resume. Separate forms for companies and candidates.",
);

export default function Contact() {
  return (
    <>
      <PageHero short photo="call" measure="" alt="A woman on a phone call at an office table, pen in hand" title="Talk to" accent="our team."
        lead="Tell us what you are working on. A person reads every message." />
      <section className="bg-mist">
        <div className="wrap grid grid-cols-1 gap-12 pt-10 pb-16 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:pt-0 lg:pb-24">
          <div id="inquiry" className="relative self-start rounded-lg bg-white p-5 sm:p-10 lg:col-start-2 lg:-mt-20 lg:shadow-[0_24px_60px_-30px_rgb(10_29_68/.5)]">
            <Suspense fallback={<Pathways kind="business" />}><PathwaysFromAddress /></Suspense>
          </div>
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-14">
            <h2 className="text-sub">What happens next</h2>
            <ol className="mt-4 grid gap-2.5 text-soft">
              <li>1. We read your message and reply by email.</li>
              <li>2. If it helps, we arrange a call.</li>
              <li>3. You get a clear next step, or an honest no.</li>
            </ol>
            <div className="mt-4"><TextLink href={links.jobs}>See career opportunities</TextLink></div>
            <div className="mt-8 border-t border-line pt-7">
              <h2 className="text-sub">Contact details</h2>
              <ContactDetails className="mt-3" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
