export const hiringAreas = [
  { slug: "software-engineering", title: "Software Engineering" },
  { slug: "full-stack", title: "Full Stack Development" },
  { slug: "backend-frontend", title: "Backend and Frontend Development" },
  { slug: "data", title: "Data Engineering and Data Science" },
  { slug: "cloud-devops", title: "Cloud and DevOps" },
  { slug: "ai-ml", title: "AI and Machine Learning" },
  { slug: "product-management", title: "Product Management" },
  { slug: "business-analysis", title: "Business Analysis" },
  { slug: "project-management", title: "Project Management" },
  { slug: "other", title: "Other IT and business roles" },
];

export const areaTitle = (slug: string) => hiringAreas.find((a) => a.slug === slug)?.title;

export type Job = { id: string; title: string; type: string; location: string; summary: string; area: string; url?: string; demo?: boolean };

// Shown only before launch, to demonstrate the layout. They are not vacancies.
export const demoJobs: Job[] = [
  { id: "demo-1", title: "Data Engineer", type: "Contract", location: "Location", summary: "Two lines on the project, the main technology and the length of the contract.", area: "data", demo: true },
  { id: "demo-2", title: "Full Stack Developer", type: "Contract-to-hire", location: "Location", summary: "Two lines on the product, the team and what happens after the contract period.", area: "full-stack", demo: true },
  { id: "demo-3", title: "Technical Project Manager", type: "Direct hire", location: "Location", summary: "Two lines on the program, the people involved and what success looks like.", area: "project-management", demo: true },
];
