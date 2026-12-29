import type { ReactNode } from "react";
import { ToAdd } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = { ...pageMeta("/privacy", "Privacy | TechNova Consulting Services", "What TechNova Consulting Services does with the information and resumes you send through this website."), };

// DRAFT. Have someone who knows the rules where the company works check this text. Then remove the word at the start
// of this line; "npm run launch-check" looks for it.
const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-12"><h2 className="text-[1.75rem] leading-tight tracking-tight">{title}</h2><div className="mt-4 grid gap-4 text-soft [&_b]:text-ink [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">{children}</div></section>
);

export default function Privacy() {
  return (
    <div className="wrap band">
      <div className="max-w-3xl">
        <h1 className="text-hero text-navy">Privacy</h1>
        <p className="mt-6 text-lead text-soft">What happens to the information and resumes you send through this website.</p>
        <div className="mt-6"><ToAdd>this page is a draft and needs to be checked</ToAdd></div>

        <Part title="Who we are">
          <p>{site.legalName ?? site.name} {!site.legalName && <ToAdd>registered company name</ToAdd>} runs this website. {site.email ? <>For anything about your information, write to {site.email}.</> : <>For anything about your information, write to <ToAdd>contact email</ToAdd></>}</p>
        </Part>
        <Part title="What we collect">
          <ul>
            <li><b>From companies:</b> your name, company, business email, phone number if you give one, the service you ask about and your message.</li>
            <li><b>From candidates:</b> your name, email, phone number if you give one, your area of expertise, your message and your resume.</li>
            <li><b>From every visitor:</b> the company that hosts this website keeps technical records, such as your IP address, to run the site and protect it. Our form also uses your IP address for a few minutes to stop spam.</li>
          </ul>
          <p>We use no advertising or visitor tracking, and we set no cookies.</p>
        </Part>
        <Part title="How we use it">
          <p>We use company details to answer your inquiry. We use candidate details to consider you for roles and to contact you about them. We do not sell your information.</p>
          <p>We send your resume to an employer only after you agree.</p>
        </Part>
        <Part title="What not to send">
          <p>Please do not send your Social Security number, date of birth, bank details, health information or identity documents through this website.</p>
        </Part>
        <Part title="Who else handles it">
          <p>Service providers handle information for us. Netlify hosts the website. Resend passes on form messages, including resumes, and keeps a copy for 30 days. Microsoft provides our email.</p>
        </Part>
        <Part title="How long we keep it">
          <p>We keep resumes for {site.resumeRetention ?? <ToAdd>period, for example 12 months</ToAdd>} after our last contact, and then delete them. You can ask us to delete yours sooner.</p>
        </Part>
        <Part title="Your choices">
          <p>You can ask what we hold about you, and ask us to correct or delete it. Depending on the state you live in, you may have more rights.</p>
        </Part>
        <Part title="Changes">
          <p>If this page changes, the date here changes too. Last updated: {site.privacyDate ?? <ToAdd>date of approval</ToAdd>}</p>
        </Part>
      </div>
    </div>
  );
}
