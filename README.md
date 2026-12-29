# TechNova Consulting Services website

Five pages (Home, About Us, Services, Careers, Contact Us) plus Privacy, with working business and resume forms.
Built with Next.js, React, TypeScript, Tailwind CSS and Lucide icons.

**The site is in preview mode.** Dashed "To add" boxes mark missing facts, demo job listings are labelled, and search
engines are told to stay away. A live build refuses to run until the essential facts are filled in.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. In this mode the forms work, but nothing is emailed: each message and resume is saved in
the `.outbox` folder.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you edit it |
| `npm run build` | Makes the production version |
| `npm run start` | Runs the production version |
| `npm run typecheck` | Checks the code for mistakes |
| `npm run launch-check` | Lists what is still missing before launch |

## Where things are

```text
app/                 One folder per page, plus the sitemap, robots file and form address
  api/inquiry/       Receives both forms
components/          Reusable parts: header, footer, buttons, forms, service cards, page openings, photos
content/             The words and facts you are most likely to change
  site.ts            Contact details, company facts, testimonials, menu
  services.ts        All 19 services
  careers.ts         Hiring areas and demo listings
lib/inquiry/         Form rules, file checks, spam limits and email delivery
lib/jobs.ts          Connection point for an ATS or job board
public/images/       Pictures
scripts/             The launch check
```

## Settings

Copy names from `.env.example`. Set real values in your host's environment settings, never in the code.

| Name | Needed | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_LIVE` | At launch | `true` lets search engines in and hides placeholders and demo items |
| `RESEND_API_KEY` | At launch | Secret key of the email service |
| `INQUIRY_FROM` | At launch | Sender, on a domain verified with the email service |
| `BUSINESS_INBOX` | At launch | Where business inquiries arrive |
| `CANDIDATE_INBOX` | No | Where resumes arrive; otherwise they go to `BUSINESS_INBOX` |
| `JOBS_FEED_URL` | No | JSON feed of job listings |
| `INQUIRY_OUTBOX` | Never on the host | `local` saves messages on your computer instead of emailing them |

## Connect the forms

Until this is done, the live forms say honestly that nothing was sent.

1. Create an account at [Resend](https://resend.com). The free plan allows 100 emails a day and 3,000 a month.
2. Add the domain `send.technovaconsultingservices.com` there. Resend lists a few DNS records.
3. Add those records in GoDaddy. They all belong to `send`, so your Microsoft 365 email is not affected.
   Do not change the existing MX or TXT records of the main domain.
4. Create an API key with "Sending access" only, and set the four form settings above on your host.
5. Send one inquiry and one resume through the real site, and check that both arrive.

**Built-in protection:** checks on the server as well as in the browser, PDF and Word files only, 4 MB limit, a look
inside each file to confirm its type, no Word files with macros, a hidden trap for robots, a limit of five messages per
visitor in ten minutes, and a check that requests come from this website.

**Not included:** virus scanning. Open resumes with an up-to-date antivirus. The message limit is counted per server
copy, so add your host's rate limiting if the form is ever attacked.

## Connect job listings

Set `JOBS_FEED_URL` to an HTTPS address that returns the list described in `lib/jobs.ts`. If your ATS uses other field
names, translate them in that one file. Without a feed, the live page invites people to send a resume instead.

## Host it

Recommended: [Netlify](https://www.netlify.com), which supports Next.js without extra setup. `netlify.toml` is ready.

1. Put this folder in a private GitHub repository.
2. In Netlify choose **Add new project**, then import the repository.
3. Add the settings from the table. Leave `NEXT_PUBLIC_SITE_LIVE` as `false` and test on the temporary address first.
4. When everything is confirmed, set it to `true` and deploy again.

Any host that runs Node.js also works: `npm install`, `npm run build`, `npm run start`.

## Point the domain at it

The domain is registered at GoDaddy, which also holds its DNS settings.

1. In Netlify, open **Domain management** and add `technovaconsultingservices.com`.
2. In GoDaddy, open the domain's DNS page and note the current values, so you can go back.
3. Change two records only:

| Type | Name | Value |
|---|---|---|
| A | `@` | `75.2.60.5` (replaces the Website Builder entry) |
| CNAME | `www` | the address Netlify shows, ending in `.netlify.app` |

Do not touch the nameservers, MX or TXT records: the company email depends on them. The change can take up to a day.

**HTTPS:** Netlify creates and renews the certificate by itself once the domain points to it. If the padlock is missing
after a day, open Domain management, then HTTPS, and choose to verify the DNS configuration.

## Before launch

Run `npm run launch-check`, then have the owner confirm:

- the industries, technologies and services listed are ones the company offers
- the mission, vision, values and commitments, including "We ask you before we send your resume to any employer"
- the privacy page, checked by someone who knows the rules in the company's state
- whether staffing or recruiting needs a license or registration in the states served

## Credits

Typefaces: Red Hat Display and Red Hat Text, SIL Open Font License (`app/fonts/LICENSE.txt`). Icons: Lucide, ISC License.
The office photos (`team`, `talk`, `advice`, `plan`, `desk`, `call`) are AI-generated: the people are not real, so never
present them as TechNova staff, clients or offices.
