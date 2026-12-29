import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { serviceTitle } from "@/content/services";
import { areaTitle } from "@/content/careers";
import type { Kind } from "./fields";
import type { Resume } from "./resume";

export type Outcome = "sent" | "saved-locally" | "not-connected" | "failed";

const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();
const list = (s?: string) => (s ?? "").split(",").map((x) => x.trim()).filter(Boolean);

export async function deliver(kind: Kind, v: Record<string, string>, resume?: Resume): Promise<Outcome> {
  const topic = kind === "business" ? serviceTitle(v.service) : areaTitle(v.area);
  const subject = oneLine(kind === "business" ? `Business inquiry: ${v.company} (${topic})` : `Candidate: ${v.name} (${topic})`).slice(0, 180);
  const text = [
    `Name: ${v.name}`,
    kind === "business" && `Company: ${v.company}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || "not given"}`,
    `${kind === "business" ? "Service" : "Area of expertise"}: ${topic}`,
    resume && `Resume: ${resume.name} (attached; not scanned for viruses)`,
    "",
    v.message || "No message.",
  ].filter((l) => l !== false && l !== undefined).join("\n");

  // Testing on your own computer: keep the message in a folder and email nobody.
  if (process.env.INQUIRY_OUTBOX === "local") {
    const dir = path.join(process.cwd(), ".outbox", `${new Date().toISOString().replace(/[:.]/g, "-")}-${kind}`);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "message.txt"), `Subject: ${subject}\n\n${text}\n`);
    if (resume) await writeFile(path.join(dir, resume.name), resume.bytes);
    return "saved-locally";
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  const to = kind === "candidate" && list(process.env.CANDIDATE_INBOX).length ? list(process.env.CANDIDATE_INBOX) : list(process.env.BUSINESS_INBOX);
  if (!key || !from || !to.length) return "not-connected";

  try {
    const res = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": randomUUID() },
      body: JSON.stringify({
        from, to, subject, text,
        reply_to: v.email,
        attachments: resume ? [{ filename: resume.name, content: resume.bytes.toString("base64"), content_type: resume.type }] : undefined,
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) return "sent";
    console.error(`[inquiry] email service answered ${res.status}`); // never log what the visitor wrote
  } catch (e) {
    console.error("[inquiry] email service could not be reached:", e instanceof Error ? e.name : "unknown");
  }
  return "failed";
}
