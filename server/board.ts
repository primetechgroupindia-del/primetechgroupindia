/** Editorial board: editors and reviewers of the books and the journal, with profile photos. */
import type { Express, Request, RequestHandler, Response } from "express";
import crypto from "crypto";
import { AREAS, ROLES } from "../src/lib/board.ts";
import { hasSupabase, storageBase, supabase } from "./supabase.ts";

const BUCKET = "profiles";
const PHOTO = /^[0-9a-f-]{36}\.(jpg|webp)$/;
const TABLE = "/rest/v1/board_members";
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const handle =
  (fn: (req: Request, res: Response) => Promise<any>, message: string): RequestHandler =>
  (req, res) => {
    fn(req, res).catch((e) => {
      console.error("Board error:", e);
      res.status(503).json({ error: message });
    });
  };

const photoUrl = (path: string | null) => (path ? `${storageBase()}/object/public/${BUCKET}/${path}` : null);
const rank = (role: string) => (ROLES.indexOf(role) + ROLES.length + 1) % (ROLES.length + 1);
const byRole = (rows: any[]) => rows.sort((a, b) => rank(a.role) - rank(b.role) || a.sort_order - b.sort_order || a.id - b.id);
const removePhoto = (path?: string | null) =>
  path ? supabase(`/storage/v1/object/${BUCKET}/${path}`, { method: "DELETE", body: "{}" }).catch((e) => console.error("Old photo not removed:", e)) : undefined;

function clean(b: any): { row?: any; error?: string } {
  const row = {
    name: str(b.name, 150),
    role: str(b.role, 40),
    area: str(b.area, 10),
    designation: str(b.designation, 200),
    institution: str(b.institution, 250),
    country: str(b.country, 80),
    expertise: str(b.expertise, 400),
    bio: str(b.bio, 3000),
    orcid: str(b.orcid, 60).replace(/^https?:\/\/orcid\.org\//i, ""),
    profile_url: str(b.profile_url, 400),
    email: str(b.email, 200),
    photo_path: PHOTO.test(String(b.photo_path || "")) ? String(b.photo_path) : null,
    published: b.published !== false,
  };
  if (!row.name) return { error: "Please enter the name." };
  if (!ROLES.includes(row.role)) return { error: "Please choose a role." };
  if (!Object.hasOwn(AREAS, row.area)) return { error: "Please choose journal, books or both." };
  if (row.orcid && !/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(row.orcid)) return { error: "The ORCID should look like 0000-0002-1825-0097." };
  if (row.profile_url && !/^https?:\/\/[^\s"'<>]+$/i.test(row.profile_url)) return { error: "The profile link should start with https://" };
  return { row };
}

/** Visible members without private details. */
export async function publicBoard() {
  const rows = await supabase(`${TABLE}?select=id,name,role,area,designation,institution,country,expertise,bio,orcid,profile_url,photo_path,sort_order&published=is.true&limit=500`);
  return byRole(rows).map(({ photo_path, sort_order, email, published, created_at, ...m }) => ({ ...m, photo: photoUrl(photo_path) }));
}

export function registerBoardRoutes(app: Express, requireAdmin: RequestHandler) {
  // Public: no email addresses, only members the admin has made visible
  app.get("/api/board", handle(async (_req, res) => {
    if (!hasSupabase()) return res.json({ members: [] });
    res.json({ members: await publicBoard() });
  }, "The editorial board could not be loaded."));

  app.get("/api/admin/board", requireAdmin, handle(async (_req, res) => {
    const rows = await supabase(`${TABLE}?select=*&limit=500`);
    res.json({ members: byRole(rows).map((m) => ({ ...m, photo: photoUrl(m.photo_path) })) });
  }, "The editorial board could not be loaded. Please try again."));

  app.post("/api/admin/board/photo-url", requireAdmin, handle(async (req, res) => {
    const ext = req.body?.type === "image/webp" ? "webp" : "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const signed = await supabase(`/storage/v1/object/upload/sign/${BUCKET}/${path}`, { method: "POST", body: "{}" });
    res.json({ path, contentType: ext === "webp" ? "image/webp" : "image/jpeg", uploadUrl: storageBase() + signed.url });
  }, "The photo could not be uploaded. Please try again."));

  app.post("/api/admin/board/save", requireAdmin, handle(async (req, res) => {
    const { row, error } = clean(req.body || {});
    if (error) return res.status(400).json({ error });
    const id = Number(req.body.id);
    if (Number.isInteger(id) && id > 0) {
      const [old] = await supabase(`${TABLE}?select=photo_path&id=eq.${id}`);
      if (!old) return res.status(404).json({ error: "This member was already deleted." });
      await supabase(`${TABLE}?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(row) });
      if (old.photo_path !== row.photo_path) await removePhoto(old.photo_path);
    } else {
      // new members go to the end of their role
      await supabase(TABLE, { method: "POST", body: JSON.stringify({ ...row, sort_order: Math.floor(Date.now() / 1000) }) });
    }
    res.json({ ok: true });
  }, "The member could not be saved. Please try again."));

  // ids of one role, in the order they should appear
  app.post("/api/admin/board/order", requireAdmin, handle(async (req, res) => {
    const ids = (Array.isArray(req.body?.ids) ? req.body.ids : []).map(Number).filter((n: number) => Number.isInteger(n) && n > 0).slice(0, 300);
    await Promise.all(ids.map((id: number, i: number) => supabase(`${TABLE}?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ sort_order: i + 1 }) })));
    res.json({ ok: true });
  }, "The order could not be saved. Please try again."));

  app.post("/api/admin/board/delete", requireAdmin, handle(async (req, res) => {
    const id = Number(req.body?.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "Choose a member first." });
    const [old] = await supabase(`${TABLE}?select=photo_path&id=eq.${id}`);
    await supabase(`${TABLE}?id=eq.${id}`, { method: "DELETE" });
    await removePhoto(old?.photo_path);
    res.json({ ok: true });
  }, "The member could not be deleted. Please try again."));
}
