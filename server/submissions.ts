/** Everything visitors send from the website: saved in the Supabase `submissions` table. */
import type { Express, Request, RequestHandler, Response } from "express";
import crypto from "crypto";
import { hasSupabase, storageBase, supabase } from "./supabase.ts";

const BUCKET = "manuscripts";
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const FILE_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
const PREFIX: Record<string, string> = {
  Inquiry: "PTG",
  Appointment: "APT",
  Manuscript: "PJSEI",
  "Book Proposal": "BOOK",
  "Reviewer Application": "REV",
  Newsletter: "NEWS",
};
export const STATUSES = [
  "New",
  "In Progress",
  "Confirmed",
  "Completed",
  "Initial Screening",
  "Under Peer Review",
  "Revisions Required",
  "Accepted",
  "Published",
  "Rejected",
];

const TRY_AGAIN = "We could not save your request just now. Please try again, or contact us on WhatsApp or phone.";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FILE_PATH = /^[0-9a-f-]{36}\.(pdf|docx?)$/;
// Ambiguous characters (0/O, 1/I) left out so tickets are easy to read over the phone
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const ticketFor = (type: string) =>
  `${PREFIX[type]}-${Array.from(crypto.randomBytes(8), (b) => ALPHABET[b % ALPHABET.length]).join("")}`;
const str = (v: unknown, max: number) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, max) : "");

/* Without Supabase, local development keeps submissions in memory. Production refuses instead of losing them. */
const devRows: any[] = [];
const canUseMemory = () => !hasSupabase() && process.env.NODE_ENV !== "production" && !process.env.VERCEL;

/* Simple per-visitor limit against spam */
const hits = new Map<string, { count: number; resetAt: number }>();
export const rateLimit =
  (name: string, max: number, minutes: number): RequestHandler =>
  (req, res, next) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
    const key = `${name}:${req.ip}`;
    const rec = hits.get(key);
    if (!rec || rec.resetAt < now) hits.set(key, { count: 1, resetAt: now + minutes * 60000 });
    else if (++rec.count > max) {
      res.status(429).json({ error: "Too many requests. Please wait a few minutes and try again." });
      return;
    }
    next();
  };

const handle =
  (fn: (req: Request, res: Response) => Promise<any>, message = TRY_AGAIN): RequestHandler =>
  (req, res) => {
    fn(req, res).catch((e) => {
      console.error("Submission error:", e);
      res.status(503).json({ error: message });
    });
  };

async function save(type: string, body: any) {
  const row = {
    ticket_id: ticketFor(type),
    type,
    name: str(body.name, 200),
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    service: str(body.service, 400),
    message: str(body.message, 6000),
    appointment_date: str(body.date, 20) || null,
    appointment_time: str(body.timeSlot, 60) || null,
    details: Object.fromEntries(
      Object.entries(body.details && typeof body.details === "object" ? body.details : {})
        .slice(0, 20)
        .map(([k, v]) => [k.slice(0, 40), str(v, 2000)])
        .filter(([, v]) => v)
    ),
    file_path: FILE_PATH.test(String(body.filePath || "")) ? String(body.filePath) : null,
    file_name: str(body.fileName, 200) || null,
    status: type === "Manuscript" ? "Initial Screening" : "New",
  };
  if (canUseMemory()) devRows.unshift({ ...row, created_at: new Date().toISOString() });
  else await supabase("/rest/v1/submissions", { method: "POST", body: JSON.stringify(row) });
  return row;
}

const toRecord = (r: any) => ({
  id: r.ticket_id,
  type: r.type,
  name: r.name,
  email: r.email,
  phone: r.phone,
  service: r.service,
  message: r.message,
  appointmentDate: r.appointment_date,
  appointmentTime: r.appointment_time,
  details: r.details || {},
  fileName: r.file_path ? r.file_name || "Manuscript" : null,
  status: r.status,
  timestamp: r.created_at,
});

export function registerSubmissionRoutes(app: Express, requireAdmin: RequestHandler) {
  const limit = rateLimit("submit", 10, 15);

  app.post("/api/submissions", limit, handle(async (req, res) => {
    const body = req.body || {};
    const type = String(body.type || "");
    if (!Object.hasOwn(PREFIX, type)) return res.status(400).json({ error: "Unknown form." });
    if (!EMAIL.test(str(body.email, 200))) return res.status(400).json({ error: "Please enter a valid email address." });
    if (type !== "Newsletter" && !str(body.name, 200)) return res.status(400).json({ error: "Please enter your name." });
    if (type === "Appointment") {
      const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10); // India time
      const date = str(body.date, 20);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) return res.status(400).json({ error: "Please choose a date from today onwards." });
    }
    const row = await save(type, body);
    res.json({ success: true, ticketId: row.ticket_id, status: row.status });
  }));

  // One-time link so the author's file goes straight to private storage
  app.post("/api/submissions/upload-url", rateLimit("upload", 5, 15), handle(async (req, res) => {
    const ext = String(req.body?.fileName || "").split(".").pop()!.toLowerCase();
    const size = Number(req.body?.size);
    if (!Object.hasOwn(FILE_TYPES, ext)) return res.status(400).json({ error: "Please choose a PDF or Word file." });
    if (!(size > 0 && size <= MAX_FILE_BYTES)) return res.status(400).json({ error: "The file must be under 25 MB." });
    const path = `${crypto.randomUUID()}.${ext}`;
    const signed = await supabase(`/storage/v1/object/upload/sign/${BUCKET}/${path}`, { method: "POST", body: "{}" });
    res.json({ path, contentType: FILE_TYPES[ext], uploadUrl: storageBase() + signed.url });
  }, "The file could not be uploaded. Please try again, or email it to us."));

  // Authors check their manuscript with the tracking ID; no personal details are returned
  app.get("/api/manuscripts/:id", rateLimit("track", 30, 15), handle(async (req, res) => {
    const id = String(req.params.id).toUpperCase();
    let row: any;
    if (/^PJSEI-[2-9A-HJ-NP-Z]{8}$/.test(id)) {
      row = canUseMemory()
        ? devRows.find((r) => r.ticket_id === id)
        : (await supabase(`/rest/v1/submissions?select=ticket_id,service,status,created_at&type=eq.Manuscript&ticket_id=eq.${id}`))[0];
    }
    if (!row) return res.status(404).json({ error: "No manuscript found with this tracking ID." });
    res.json({ id: row.ticket_id, track: row.service, status: row.status, submittedAt: row.created_at });
  }, "Tracking is not available right now. Please try again shortly."));

  app.get("/api/admin/inquiries", requireAdmin, handle(async (_req, res) => {
    const rows = canUseMemory() ? devRows : await supabase("/rest/v1/submissions?select=*&order=created_at.desc&limit=1000");
    res.json({ records: rows.map(toRecord), statuses: STATUSES });
  }, "Inquiries could not be loaded. Please try again."));

  app.post("/api/admin/inquiries/status", requireAdmin, handle(async (req, res) => {
    const id = str(req.body?.id, 40);
    const status = String(req.body?.status || "");
    if (!STATUSES.includes(status)) return res.status(400).json({ error: "Unknown status." });
    if (canUseMemory()) {
      const row = devRows.find((r) => r.ticket_id === id);
      if (row) row.status = status;
    } else {
      await supabase(`/rest/v1/submissions?ticket_id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ status }) });
    }
    res.json({ success: true, id, status });
  }, "The status could not be saved. Please try again."));

  app.post("/api/admin/inquiries/delete", requireAdmin, handle(async (req, res) => {
    const id = str(req.body?.id, 40);
    if (!id) return res.status(400).json({ error: "Choose a message first." });
    if (canUseMemory()) {
      const i = devRows.findIndex((r) => r.ticket_id === id);
      if (i >= 0) devRows.splice(i, 1);
    } else {
      const filter = `/rest/v1/submissions?ticket_id=eq.${encodeURIComponent(id)}`;
      const [row] = await supabase(`${filter}&select=file_path`);
      if (row?.file_path) await supabase(`/storage/v1/object/${BUCKET}/${row.file_path}`, { method: "DELETE", body: "{}" });
      await supabase(filter, { method: "DELETE" });
    }
    res.json({ success: true });
  }, "The message could not be deleted. Please try again."));

  app.post("/api/admin/inquiries/file", requireAdmin, handle(async (req, res) => {
    const id = str(req.body?.id, 40);
    const [row] = await supabase(`/rest/v1/submissions?select=file_path&ticket_id=eq.${encodeURIComponent(id)}`);
    if (!row?.file_path) return res.status(404).json({ error: "No file was attached." });
    const signed = await supabase(`/storage/v1/object/sign/${BUCKET}/${row.file_path}`, { method: "POST", body: JSON.stringify({ expiresIn: 3600 }) });
    res.json({ url: storageBase() + signed.signedURL });
  }, "The file could not be opened. Please try again."));
}
