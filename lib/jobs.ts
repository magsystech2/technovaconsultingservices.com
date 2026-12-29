import { site } from "@/content/site";
import { demoJobs, type Job } from "@/content/careers";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Job listings, ready for an ATS or job board.
 * Set JOBS_FEED_URL to a JSON address that returns:
 *   [{ "id": "123", "title": "…", "type": "Contract", "location": "…", "summary": "…", "area": "data", "url": "https://…" }]
 * If your ATS uses other field names, translate them here; the pages only know the Job type.
 */
export async function getJobs(): Promise<Job[]> {
  const feed = process.env.JOBS_FEED_URL;
  if (!feed) return site.live ? [] : demoJobs;
  try {
    const res = await fetch(feed, { next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const rows: unknown = await res.json();
    if (!Array.isArray(rows)) throw new Error("the feed is not a list");
    return rows
      .map((r): Job => {
        const url = text(r?.url, 500);
        return { id: text(r?.id, 80), title: text(r?.title, 140), type: text(r?.type, 60), location: text(r?.location, 120), summary: text(r?.summary, 400), area: text(r?.area, 60), url: url.startsWith("https://") ? url : undefined };
      })
      .filter((j) => j.id && j.title);
  } catch (e) {
    console.error("[jobs] feed could not be read:", e instanceof Error ? e.message : e);
    return [];
  }
}
