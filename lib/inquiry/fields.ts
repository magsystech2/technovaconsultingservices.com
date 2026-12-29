// Shared by the form in the browser and by the server, so both apply the same rules.
import { serviceTitle } from "@/content/services";
import { areaTitle } from "@/content/careers";

export type Kind = "business" | "candidate";
export type Errors = Record<string, string>;

export const MAX_FILE = 4 * 1024 * 1024; // hosts cap a whole request at about 4.5 to 6 MB
export const FILE_TYPES = ".pdf,.docx";
export const TRAP = "fax_extension"; // hidden from people; robots fill it in
export const LIMITS: Record<string, number> = { name: 100, company: 150, email: 200, phone: 40, service: 60, area: 60, message: 4000 };

export const FIELDS: Record<Kind, string[]> = {
  business: ["name", "company", "email", "phone", "service", "message"],
  candidate: ["name", "email", "phone", "area", "message"],
};

const EMAIL = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\.]{2,}$/;

export function validate(kind: Kind, v: Record<string, string>): Errors {
  const e: Errors = {};
  if (!v.name) e.name = "Enter your full name.";
  if (kind === "business" && !v.company) e.company = "Enter your company name.";
  if (!v.email) e.email = "Enter your email address.";
  else if (!EMAIL.test(v.email)) e.email = "Enter an email address like name@company.com.";
  if (v.phone && !(/^[+()\d\s.\-x]+$/i.test(v.phone) && v.phone.replace(/\D/g, "").length >= 7)) e.phone = "Enter a phone number with area code, or leave it empty.";
  if (kind === "business" && !serviceTitle(v.service)) e.service = "Choose a service, or “Not sure yet”.";
  if (kind === "candidate" && !areaTitle(v.area)) e.area = "Choose your area of expertise.";
  if (kind === "business" && v.message.length < 10) e.message = "Tell us a little about what you need.";
  for (const f of FIELDS[kind]) if (v[f].length > LIMITS[f]) e[f] = `Keep this under ${LIMITS[f].toLocaleString("en-US")} characters.`;
  return e;
}

export function fileError(file: { name: string; size: number } | null): string | undefined {
  if (!file || !file.size) return "Attach your resume as a PDF or Word (.docx) file.";
  if (!/\.(pdf|docx)$/i.test(file.name)) return "Use a PDF or Word (.docx) file.";
  if (file.size > MAX_FILE) return "This file is larger than 4 MB. Attach a smaller one.";
}
