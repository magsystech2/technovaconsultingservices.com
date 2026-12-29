export type Service = { slug: string; title: string; text: string; value: string; cta: string };
export type ServiceGroup = { slug: string; title: string; short: string; lead: string; services: Service[] };

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "it-consulting",
    title: "IT Consulting",
    short: "Clear advice on what to build, buy, fix or retire, and hands-on help to get it done.",
    lead: "For companies that need a technology decision made well, and then carried out.",
    services: [
      { slug: "technology-consulting", title: "Technology consulting", text: "An outside view of the systems you run today: what to keep, what to fix and what to replace.", value: "A short list of decisions, in order of business impact.", cta: "Review our systems" },
      { slug: "digital-transformation", title: "Digital transformation", text: "Moving manual or aging processes onto modern software, one process at a time.", value: "Less rework and faster service, with each step proven before the next.", cta: "Plan a first step" },
      { slug: "software-development-support", title: "Software development support", text: "Experienced engineers who join your team to design, build, test and release.", value: "Delivery keeps moving when your own team is at capacity.", cta: "Add development support" },
      { slug: "cloud-infrastructure", title: "Cloud and infrastructure consulting", text: "Planning, moving and running systems in the cloud, with cost and security considered from the start.", value: "Infrastructure that grows with demand, and a bill you can explain.", cta: "Talk about cloud" },
      { slug: "technology-strategy", title: "Technology strategy and advisory", text: "A practical roadmap that ties technology spending to business goals.", value: "Leaders agree on what comes first, and why.", cta: "Build a roadmap" },
    ],
  },
  {
    slug: "it-staffing",
    title: "IT Staffing and Recruitment",
    short: "Contract, contract-to-hire and direct hire technology staffing, from a single role to a full team.",
    lead: "For teams with open technology roles and too little time to fill them well.",
    services: [
      { slug: "contract-staffing", title: "Contract staffing", text: "IT consultants for a fixed period, a project or a peak in workload.", value: "The skills when you need them, without a permanent commitment.", cta: "Request contract talent" },
      { slug: "contract-to-hire", title: "Contract-to-hire staffing", text: "A consultant starts on contract. You decide on a permanent offer once you have worked together.", value: "Both sides know the fit before they commit.", cta: "Start with a contract" },
      { slug: "direct-hire", title: "Direct and permanent placement", text: "We search, screen and introduce candidates for permanent roles on your own payroll.", value: "A long-term hire without carrying the whole search yourself.", cta: "Fill a permanent role" },
      { slug: "technical-recruitment", title: "Technical recruitment", text: "Screening built around the skills the job needs, not only the keywords on a resume.", value: "Your engineers spend interview time on people worth meeting.", cta: "Start a technical search" },
      { slug: "executive-search", title: "Executive and specialized talent sourcing", text: "Discreet searches for technology leaders and hard-to-find skills.", value: "Reach people who are not answering job ads.", cta: "Discuss a private search" },
    ],
  },
  {
    slug: "technology-talent",
    title: "Technology Talent Solutions",
    short: "Specialists in software, data, AI, cloud and delivery who can join the team you already have.",
    lead: "For leaders who know the skill they are missing and want someone who has done it before.",
    services: [
      { slug: "software-engineering", title: "Software engineering talent", text: "Full stack, backend, frontend and mobile developers, and quality engineers.", value: "More capacity without lowering your engineering standards.", cta: "Find engineers" },
      { slug: "data-analytics", title: "Data and analytics professionals", text: "Data engineers, data scientists and analysts who turn raw data into something people use.", value: "Reports and models the business can rely on.", cta: "Find data talent" },
      { slug: "ai-machine-learning", title: "AI and machine learning talent", text: "Engineers who take models from experiment to production, and keep testing them there.", value: "AI work that reaches users, not only a demo.", cta: "Find AI talent" },
      { slug: "cloud-devops", title: "Cloud and DevOps professionals", text: "Cloud engineers, site reliability engineers and platform specialists.", value: "Releases become routine instead of events.", cta: "Find cloud talent" },
      { slug: "product-project", title: "Product and project management professionals", text: "Product managers, project managers, business analysts and scrum masters.", value: "Clear priorities, and someone accountable for the date.", cta: "Find delivery leads" },
    ],
  },
  {
    slug: "workforce-solutions",
    title: "Workforce Solutions",
    short: "Support for your own HR and hiring teams, from job descriptions to longer-term workforce plans.",
    lead: "For HR and talent teams who want a stronger hiring process of their own.",
    services: [
      { slug: "talent-acquisition", title: "Talent acquisition support", text: "Recruiters who work beside your HR team during a hiring push.", value: "More hiring capacity without adding permanent HR staff.", cta: "Support our HR team" },
      { slug: "recruitment-process", title: "Recruitment process support", text: "Help with job descriptions, interview stages, scorecards and offers.", value: "A quicker, fairer process that good candidates stay in.", cta: "Improve our process" },
      { slug: "workforce-planning", title: "Workforce planning", text: "Setting the skills you have against the ones your plans will need.", value: "You start the search before the gap slows you down.", cta: "Plan our workforce" },
      { slug: "talent-sourcing", title: "Strategic talent sourcing", text: "Building a pool of suitable people for roles you fill again and again.", value: "Shorter searches for repeat roles.", cta: "Build a talent pool" },
    ],
  },
];

export const serviceTitle = (slug: string) =>
  slug === "not-sure" ? "Not sure yet" : serviceGroups.flatMap((g) => g.services).find((s) => s.slug === slug)?.title;
