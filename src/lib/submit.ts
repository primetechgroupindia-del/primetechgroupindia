export type SubmissionType = "Inquiry" | "Appointment" | "Manuscript" | "Book Proposal" | "Reviewer Application" | "Newsletter";

const OFFLINE = "We could not send this. Please check your internet connection and try again.";

async function postJson(url: string, body: unknown): Promise<any> {
  let res: Response;
  try {
    res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error(OFFLINE);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || "We could not send this. Please try again.");
  return data;
}

/** Sends a website form. Resolves only when the server has really saved it. */
export const sendSubmission = (type: SubmissionType, fields: Record<string, unknown>): Promise<{ ticketId: string; status: string }> =>
  postJson("/api/submissions", { type, ...fields });

/** Uploads a manuscript straight to private storage and returns the reference to save with the form. */
export async function uploadManuscript(file: File): Promise<{ filePath: string; fileName: string }> {
  const { path, uploadUrl, contentType } = await postJson("/api/submissions/upload-url", { fileName: file.name, size: file.size });
  let res: Response;
  try {
    res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: file });
  } catch {
    throw new Error(OFFLINE);
  }
  if (!res.ok) throw new Error("The file could not be uploaded. Please try again, or email it to us.");
  return { filePath: path, fileName: file.name };
}
