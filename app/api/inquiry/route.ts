import { NextResponse } from "next/server";
import { FIELDS, MAX_FILE, TRAP, validate, type Kind } from "@/lib/inquiry/fields";
import { sameSite, tooMany, visitor } from "@/lib/inquiry/guard";
import { readResume, type Resume } from "@/lib/inquiry/resume";
import { deliver } from "@/lib/inquiry/deliver";

export const runtime = "nodejs";

const no = (status: number, message: string, errors?: Record<string, string>) => NextResponse.json({ ok: false, message, errors }, { status });

/** Receives both forms. Everything the browser checked is checked again here. */
export async function POST(req: Request) {
  if (!sameSite(req.headers)) return no(403, "This request did not come from our website.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_FILE + 100_000) return no(413, "Your message is too large. Attach a file under 4 MB.", { resume: "This file is larger than 4 MB. Attach a smaller one." });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return no(400, "We could not read your message. Please try again.");
  }

  // Robots fill in the hidden field. Answer as usual, so they learn nothing, and send nothing.
  if (form.get(TRAP)) return NextResponse.json({ ok: true, mode: "sent" });
  if (Number(form.get("elapsed") ?? 0) < 2500) return no(400, "That was very quick. Please wait a moment and send it again.");

  const kind = form.get("kind");
  if (kind !== "business" && kind !== "candidate") return no(400, "We could not read your message. Please try again.");
  const values = Object.fromEntries(FIELDS[kind as Kind].map((f) => {
    const v = form.get(f);
    return [f, typeof v === "string" ? v.replace(/\u0000/g, "").trim() : ""];
  }));

  const errors = validate(kind, values);
  let resume: Resume | undefined;
  if (kind === "candidate") {
    const file = form.get("resume");
    const read = await readResume(file instanceof File ? file : null);
    if ("error" in read) errors.resume = read.error;
    else resume = read.resume;
  }
  if (Object.keys(errors).length) return no(422, "Please check the marked fields.", errors);
  if (tooMany(visitor(req.headers))) return no(429, "You have sent several messages in a short time. Please try again in ten minutes.");

  const outcome = await deliver(kind, values, resume);
  if (outcome === "not-connected") return no(503, "This form is not connected to an inbox yet, so nothing was sent.");
  if (outcome === "failed") return no(502, "Your message was not sent. Please try again in a few minutes.");
  return NextResponse.json({ ok: true, mode: outcome });
}
