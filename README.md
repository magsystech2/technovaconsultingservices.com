# TechNova Consulting Services website

Five pages (Home, About Us, Services, Careers, Contact Us) plus Privacy, with working business and resume forms.
Built with Next.js, React, TypeScript, Tailwind CSS and Lucide icons.

**The site is live at <https://technovaconsultingservices.com>**, hosted on Netlify. Saving code here does not change the
website: see [Update the live site](#update-the-live-site).

On your own computer it runs in preview mode: dashed "To add" boxes mark missing facts, demo job listings are labelled,
and search engines are told to stay away. A live build refuses to run while an essential fact is missing.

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
| `npm run launch-check` | Lists facts and settings that are still missing |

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
| `NEXT_PUBLIC_SITE_LIVE` | Yes, on the host | `true` lets search engines in and hides placeholders and demo items |
| `RESEND_API_KEY` | Yes, on the host | Secret key of the email service |
| `INQUIRY_FROM` | Yes, on the host | Sender, on a domain verified with the email service |
| `BUSINESS_INBOX` | Yes, on the host | Where business inquiries arrive |
| `CANDIDATE_INBOX` | No | Where resumes arrive; otherwise they go to `BUSINESS_INBOX` |
| `JOBS_FEED_URL` | No | JSON feed of job listings |
| `INQUIRY_OUTBOX` | Never on the host | `local` saves messages on your computer instead of emailing them |

## The forms

Both forms are sent by email through [Resend](https://resend.com), from `send.technovaconsultingservices.com`. Its free
plan allows 100 emails a day and 3,000 a month. If the four form settings are missing, the forms say honestly that nothing
was sent.

After changing anything about the forms, send one inquiry and one resume through the real site and check that both arrive.
To replace the key, create a new one in Resend with "Sending access" only, save it on Netlify, and publish again.

**Built-in protection:** checks on the server as well as in the browser, PDF and Word files only, 4 MB limit, a look
inside each file to confirm its type, no Word files with macros, a hidden trap for robots, a limit of five messages per
visitor in ten minutes, and a check that requests come from this website.

**Not included:** virus scanning. Open resumes with an up-to-date antivirus. The message limit is counted per server
copy, so add your host's rate limiting if the form is ever attacked.

## Connect job listings

Set `JOBS_FEED_URL` to an HTTPS address that returns the list described in `lib/jobs.ts`. If your ATS uses other field
names, translate them in that one file. Without a feed, the live page invites people to send a resume instead.

## Update the live site

The website is a [Netlify](https://www.netlify.com) project. It is not connected to this repository, so publish by hand:

```bash
npx netlify-cli deploy --prod
```

The first time on a new computer, run `npx netlify-cli login` and `npx netlify-cli link` before it. The change is public
as soon as the command finishes, so run `npm run build` and look at the pages first. Netlify already has the settings from
the table above, including `NEXT_PUBLIC_SITE_LIVE`.

To go back to an earlier version, open **Deploys** in Netlify, choose that version and publish it.

Any host that runs Node.js also works: `npm install`, `npm run build`, `npm run start`. GitHub Pages does not, because the
forms need a server.

## Domain

The domain is registered at GoDaddy, which also holds its DNS settings. Two records lead to the website:

| Type | Name | Value |
|---|---|---|
| A | `@` | `75.2.60.5` |
| CNAME | `www` | `technova-consulting-preview.netlify.app` |

Do not touch the nameservers, MX or TXT records, or the records under `send`: the company email and the forms depend on
them. Netlify creates and renews the HTTPS certificate for both addresses by itself.

## When the content changes

Run `npm run launch-check`, and have the owner confirm:

- the industries, technologies and services listed are ones the company offers
- the mission, vision, values and commitments, including "We ask you before we send your resume to any employer"
- the privacy page, checked by someone who knows the rules where the company works; when its text changes, change
  `privacyDate` in `content/site.ts` too
- whether staffing or recruiting needs a license or registration in any new state served

## Credits

Typefaces: Red Hat Display and Red Hat Text, SIL Open Font License (`app/fonts/LICENSE.txt`). Icons: Lucide, ISC License.
The office photos (`team`, `talk`, `advice`, `plan`, `desk`, `call`) are AI-generated: the people are not real, so never
present them as TechNova staff, clients or offices.
