/** Super Admin file library: files in Supabase Storage, details in the library_files table. */
import type { Express, RequestHandler, Request, Response } from "express";
import crypto from "crypto";

const BUCKET = "library";
const MAX_BYTES = 50 * 1024 * 1024;
const CATEGORIES = ["books", "journals", "research-papers", "other"];
const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

async function supabase(route: string, init: RequestInit = {}): Promise<any> {
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!url || !key) throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.");
  const res = await fetch(url + route, {
    ...init,
    headers: { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}), "Content-Type": "application/json", ...(init.headers || {}) },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.message || data?.error || `Supabase error ${res.status}`);
  return data;
}

const handle = (fn: (req: Request, res: Response) => Promise<any>): RequestHandler => (req, res) => {
  fn(req, res).catch((e) => {
    console.error("Library error:", e);
    res.status(500).json({ error: e.message || "Upload service failed." });
  });
};

const cleanDetails = (d: any) =>
  Object.fromEntries(
    Object.entries(d && typeof d === "object" ? d : {})
      .slice(0, 15)
      .map(([k, v]) => [k.slice(0, 40), String(v ?? "").slice(0, 2000)])
  );

const base = () => (process.env.SUPABASE_URL || "").replace(/\/+$/, "") + "/storage/v1";
const validPath = (p: string) => /^(books|journals|research-papers|other)\/[0-9a-f-]{36}\.(pdf|docx?|jpe?g|png)$/.test(p);

export function registerLibraryRoutes(app: Express, requireAdmin: RequestHandler) {
  // Public: only items the Super Admin has made visible.
  app.get("/api/publications", handle(async (req, res) => {
    const category = String(req.query.category || "");
    if (!CATEGORIES.includes(category)) return res.status(400).json({ error: "Unknown section." });
    res.json({ items: await supabase(`/rest/v1/library_files?select=id,title,details,size_bytes&published=is.true&category=eq.${category}&order=created_at.desc`) });
  }));

  // Public: short-lived link to a visible PDF.
  app.get("/api/publications/:id/pdf", handle(async (req, res) => {
    const id = String(req.params.id);
    const rows = /^\d+$/.test(id) ? await supabase(`/rest/v1/library_files?select=path&published=is.true&id=eq.${id}`) : [];
    if (!rows.length) return res.status(404).json({ error: "This publication is not available." });
    const signed = await supabase(`/storage/v1/object/sign/${BUCKET}/${rows[0].path}`, { method: "POST", body: JSON.stringify({ expiresIn: 3600 }) });
    res.redirect(base() + signed.signedURL);
  }));

  app.post("/api/admin/library/update", requireAdmin, handle(async (req, res) => {
    const { path, title, details, published } = req.body || {};
    if (!validPath(String(path))) return res.status(400).json({ error: "Invalid file path." });
    if (published && !String(path).endsWith(".pdf")) return res.status(400).json({ error: "Only PDF files can be shown on the website." });
    await supabase(`/rest/v1/library_files?path=eq.${encodeURIComponent(path)}`, {
      method: "PATCH",
      body: JSON.stringify({
        ...(title ? { title: String(title).slice(0, 300) } : {}),
        ...(details ? { details: cleanDetails(details) } : {}),
        ...(typeof published === "boolean" ? { published } : {}),
      }),
    });
    res.json({ ok: true });
  }));

  app.get("/api/admin/library", requireAdmin, handle(async (_req, res) => {
    res.json({ files: await supabase("/rest/v1/library_files?select=*&order=created_at.desc") });
  }));

  // Step 1: hand the browser a one-time upload URL, so the file goes straight to Supabase.
  app.post("/api/admin/library/upload-url", requireAdmin, handle(async (req, res) => {
    const { fileName, size, category } = req.body || {};
    const ext = String(fileName || "").split(".").pop()!.toLowerCase();
    if (!TYPES[ext] || !CATEGORIES.includes(category)) return res.status(400).json({ error: "Only PDF, Word, JPG and PNG files are allowed." });
    if (!(Number(size) > 0 && Number(size) <= MAX_BYTES)) return res.status(400).json({ error: "File must be under 50 MB." });
    const path = `${category}/${crypto.randomUUID()}.${ext}`;
    const signed = await supabase(`/storage/v1/object/upload/sign/${BUCKET}/${path}`, { method: "POST", body: "{}" });
    res.json({ path, contentType: TYPES[ext], uploadUrl: base() + signed.url });
  }));

  // Step 2: after the upload succeeds, save the details.
  app.post("/api/admin/library", requireAdmin, handle(async (req, res) => {
    const { path, title, fileName, size, details, published } = req.body || {};
    if (!validPath(String(path))) return res.status(400).json({ error: "Invalid file path." });
    await supabase("/rest/v1/library_files", {
      method: "POST",
      body: JSON.stringify({
        path,
        category: String(path).split("/")[0],
        title: String(title || fileName || "Untitled").slice(0, 300),
        file_name: String(fileName || "").slice(0, 300),
        size_bytes: Number(size) || 0,
        details: cleanDetails(details),
        published: !!published && String(path).endsWith(".pdf"),
      }),
    });
    res.json({ ok: true });
  }));

  // Private bucket: links expire after 1 hour.
  app.post("/api/admin/library/open", requireAdmin, handle(async (req, res) => {
    const path = String(req.body?.path);
    if (!validPath(path)) return res.status(400).json({ error: "Invalid file path." });
    const signed = await supabase(`/storage/v1/object/sign/${BUCKET}/${path}`, { method: "POST", body: JSON.stringify({ expiresIn: 3600 }) });
    res.json({ url: base() + signed.signedURL });
  }));

  app.post("/api/admin/library/delete", requireAdmin, handle(async (req, res) => {
    const path = String(req.body?.path);
    if (!validPath(path)) return res.status(400).json({ error: "Invalid file path." });
    await supabase(`/storage/v1/object/${BUCKET}/${path}`, { method: "DELETE", body: "{}" });
    await supabase(`/rest/v1/library_files?path=eq.${encodeURIComponent(path)}`, { method: "DELETE" });
    res.json({ ok: true });
  }));
}
