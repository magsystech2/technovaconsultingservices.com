// Lists what is still missing before the site can go live. Run it with: npm run launch-check
// "npm run build" runs it too, and stops a live build (NEXT_PUBLIC_SITE_LIVE=true) while something essential is missing.
import { existsSync, readFileSync } from "node:fs";

for (const f of [".env.local", ".env"]) if (existsSync(f)) process.loadEnvFile(f);
if (process.argv.includes("--if-live") && process.env.NEXT_PUBLIC_SITE_LIVE !== "true") process.exit(0);
const { site, testimonials } = await import("../content/site.ts");

const must = {
  email: "public business email", legalName: "registered company name",
  resumeRetention: "how long resumes are kept", privacyDate: "date the privacy page was approved",
};
const nice = { phone: "phone number", equalOpportunity: "approved equal opportunity statement", address: "mailing address", founded: "year founded", headquarters: "headquarters", leadership: "leadership", linkedin: "LinkedIn page" };
const env = { RESEND_API_KEY: "email service key", INQUIRY_FROM: "sender address", BUSINESS_INBOX: "inbox for messages" };

const missing = [
  ...Object.entries(must).filter(([k]) => !site[k]).map(([k, v]) => `content/site.ts  ${k}: ${v}`),
  ...Object.entries(env).filter(([k]) => !process.env[k]).map(([k, v]) => `environment      ${k}: ${v}`),
];
const optional = [
  ...Object.entries(nice).filter(([k]) => !site[k]).map(([k, v]) => `content/site.ts  ${k}: ${v}`),
  ...(testimonials.length ? [] : ["content/site.ts  testimonials: real quotes, with permission"]),
  ...(process.env.JOBS_FEED_URL ? [] : ["environment      JOBS_FEED_URL: job listings feed"]),
];
if (process.env.INQUIRY_OUTBOX) missing.push("environment      INQUIRY_OUTBOX must be empty on the live site");
if (readFileSync("app/privacy/page.tsx", "utf8").includes("DRAFT")) missing.push("app/privacy/page.tsx  still marked DRAFT: have it checked, then remove the mark");

console.log(missing.length ? `Needed before launch (${missing.length}):\n  - ${missing.join("\n  - ")}` : "Nothing essential is missing.");
if (optional.length) console.log(`\nOptional, left out of the live site while empty (${optional.length}):\n  - ${optional.join("\n  - ")}`);
process.exitCode = missing.length ? 1 : 0;
