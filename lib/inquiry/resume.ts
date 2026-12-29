import { fileError } from "./fields";

export type Resume = { name: string; type: string; bytes: Buffer };

/** Checks what the file really is, not only what it is called. */
export async function readResume(file: File | null): Promise<{ resume: Resume } | { error: string }> {
  const problem = fileError(file);
  if (problem || !file) return { error: problem ?? "Attach your resume." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const pdf = /\.pdf$/i.test(file.name);
  const real = pdf
    ? bytes.subarray(0, 5).toString("latin1") === "%PDF-"
    : bytes.subarray(0, 4).toString("latin1") === "PK\x03\x04" && bytes.includes("word/document.xml") && !bytes.includes("vbaProject.bin");
  if (!real) return { error: "This file could not be read as a PDF or Word document. Save it again and retry." };
  const base = file.name.replace(/\.[^.]*$/, "").normalize("NFKD").replace(/[^\w -]+/g, "").trim().slice(0, 80) || "resume";
  return {
    resume: { name: `${base}.${pdf ? "pdf" : "docx"}`, bytes, type: pdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  };
}
