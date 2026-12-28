/**
 * Super Admin / CMS backend (additive module – registered from server.ts).
 *
 * - Login:  password (SUPER_ADMIN_PASSWORD) or Google (allowed e-mails only)
 * - Session: HMAC-signed bearer token (8h)
 * - Storage: Supabase (table cms_content), else PostgreSQL (SQL_HOST), else JSON files (CMS_DATA_DIR)
 * - Public:  GET  /api/cms/content
 * - Admin:   PUT  /api/admin/content, backups, restore, session, login
 *
 * Existing routes of the site are NOT touched.
 */
import type { Express, Request, Response, NextFunction } from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { createPool } from "../src/db/index.ts";
import { registerLibraryRoutes } from "./library.ts";
import { registerBoardRoutes } from "./board.ts";
import { registerChatRoutes } from "./chat.ts";
import { registerSubmissionRoutes } from "./submissions.ts";
import { hasSupabase, supabase } from "./supabase.ts";

const IS_PROD = process.env.NODE_ENV === "production";
const SESSION_HOURS = 8;
const MAX_CONTENT_BYTES = 8 * 1024 * 1024;
const MAX_BACKUPS = 30;

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */
const allowedEmails = (process.env.SUPER_ADMIN_EMAILS || "primeiot.innovation@gmail.com")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

let adminPassword = process.env.SUPER_ADMIN_PASSWORD || "";
let generatedPassword = false;
if (!adminPassword && !IS_PROD) {
  adminPassword = crypto.randomBytes(9).toString("base64url");
  generatedPassword = true;
}

// Must be the same on every server instance, otherwise admins are logged out at random on Vercel.
// Falls back to a value derived from the existing server secrets; changing the password ends all sessions.
const sessionSecret =
  process.env.ADMIN_SESSION_SECRET ||
  (process.env.SUPABASE_SERVICE_ROLE_KEY
    ? crypto.createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY).update(`admin-session:${adminPassword}`).digest("hex")
    : crypto.randomBytes(32).toString("hex"));

let firebaseApiKey = "";
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(process.cwd(), "firebase-applet-config.json"), "utf8"));
  firebaseApiKey = cfg.apiKey || "";
} catch {
  /* optional */
}

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
const b64 = (s: string) => Buffer.from(s).toString("base64url");
const sign = (data: string) => crypto.createHmac("sha256", sessionSecret).update(data).digest("base64url");

const safeEqual = (a: string, b: string) => {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
};

const issueToken = (email: string) => {
  const payload = b64(JSON.stringify({ email, exp: Date.now() + SESSION_HOURS * 3600 * 1000 }));
  return `${payload}.${sign(payload)}`;
};

const verifyToken = (token: string | undefined): { email: string } | null => {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (!safeEqual(sig, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Date.now()) return null;
    return { email: String(data.email) };
  } catch {
    return null;
  }
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : undefined;
  const session = verifyToken(token);
  if (!session) return res.status(401).json({ error: "Not authorized. Please log in again." });
  (req as any).admin = session;
  next();
};

/* Simple in-memory login throttle */
const attempts = new Map<string, { count: number; resetAt: number }>();
const throttled = (ip: string) => {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.resetAt < now) return false;
  return rec.count >= 8;
};
const registerFailure = (ip: string) => {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.resetAt < now) attempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  else rec.count += 1;
};

/* ------------------------------------------------------------------ */
/* Storage (PostgreSQL if configured, otherwise JSON files)            */
/* ------------------------------------------------------------------ */
const DATA_DIR = path.resolve(process.env.CMS_DATA_DIR || path.join(process.cwd(), "cms-data"));
const usePg = () => !!process.env.SQL_HOST;
let pgReady: Promise<void> | null = null;

const ensurePg = () => {
  if (!pgReady) {
    pgReady = createPool()
      .query(
        `CREATE TABLE IF NOT EXISTS cms_content (
           key text PRIMARY KEY,
           value jsonb NOT NULL,
           updated_at timestamptz DEFAULT now()
         )`
      )
      .then(() => undefined);
  }
  return pgReady;
};

const fileFor = (key: string) => path.join(DATA_DIR, `${encodeURIComponent(key)}.json`);

const fileOrPgStore = {
  async get(key: string): Promise<any | null> {
    if (usePg()) {
      try {
        await ensurePg();
        const r = await createPool().query("SELECT value FROM cms_content WHERE key = $1", [key]);
        return r.rows[0]?.value ?? null;
      } catch (e) {
        console.error("CMS pg get failed, falling back to file store:", e);
      }
    }
    try {
      return JSON.parse(fs.readFileSync(fileFor(key), "utf8"));
    } catch {
      return null;
    }
  },
  async set(key: string, value: any): Promise<void> {
    if (usePg()) {
      try {
        await ensurePg();
        await createPool().query(
          `INSERT INTO cms_content (key, value, updated_at) VALUES ($1, $2::jsonb, now())
           ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
          [key, JSON.stringify(value)]
        );
        return;
      } catch (e) {
        console.error("CMS pg set failed, falling back to file store:", e);
      }
    }
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = fileFor(key) + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(value));
    fs.renameSync(tmp, fileFor(key));
  },
  async list(prefix: string): Promise<string[]> {
    if (usePg()) {
      try {
        await ensurePg();
        const r = await createPool().query("SELECT key FROM cms_content WHERE key LIKE $1 ORDER BY key DESC", [prefix + "%"]);
        return r.rows.map((x: any) => x.key);
      } catch (e) {
        console.error("CMS pg list failed:", e);
      }
    }
    try {
      return fs
        .readdirSync(DATA_DIR)
        .filter((f) => f.endsWith(".json"))
        .map((f) => decodeURIComponent(f.replace(/\.json$/, "")))
        .filter((k) => k.startsWith(prefix))
        .sort()
        .reverse();
    } catch {
      return [];
    }
  },
  async del(key: string): Promise<void> {
    if (usePg()) {
      try {
        await ensurePg();
        await createPool().query("DELETE FROM cms_content WHERE key = $1", [key]);
        return;
      } catch (e) {
        console.error("CMS pg delete failed:", e);
      }
    }
    try {
      fs.unlinkSync(fileFor(key));
    } catch {
      /* ignore */
    }
  },
};

/* Supabase errors are passed on, so the admin sees "could not publish" instead of a false success. */
const supabaseStore: typeof fileOrPgStore = {
  async get(key) {
    const rows = await supabase(`/rest/v1/cms_content?select=value&key=eq.${encodeURIComponent(key)}`);
    return rows[0]?.value ?? null;
  },
  async set(key, value) {
    await supabase("/rest/v1/cms_content?on_conflict=key", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
    });
  },
  async list(prefix) {
    const rows = await supabase(`/rest/v1/cms_content?select=key&key=like.${encodeURIComponent(prefix)}*&order=key.desc`);
    return rows.map((r: any) => r.key);
  },
  async del(key) {
    await supabase(`/rest/v1/cms_content?key=eq.${encodeURIComponent(key)}`, { method: "DELETE" });
  },
};
const store = hasSupabase() ? supabaseStore : fileOrPgStore;

/** Express 4 does not catch async errors itself; without this a database error would hang the request. */
const safe =
  (fn: (req: Request, res: Response) => Promise<any>) =>
  (req: Request, res: Response) => {
    fn(req, res).catch((e) => {
      console.error("CMS error:", e);
      res.status(503).json({ error: "The database could not be reached. Please try again." });
    });
  };

/* ------------------------------------------------------------------ */
/* Content model + validation                                          */
/* ------------------------------------------------------------------ */
const emptyContent = () => ({
  version: 0,
  updatedAt: null as string | null,
  updatedBy: null as string | null,
  texts: [] as any[],
  images: [] as any[],
  links: [] as any[],
  hidden: [] as any[],
  styles: [] as any[],
  collections: {} as Record<string, any>,
  settings: {
    announcement: { enabled: false, text: "", link: "", linkLabel: "", tone: "info" },
    customCss: "",
    pages: {} as Record<string, { enabled?: boolean; title?: string }>,
  },
});

const isObj = (v: any) => v && typeof v === "object" && !Array.isArray(v);

const sanitize = (input: any) => {
  const base = emptyContent();
  if (!isObj(input)) return base;
  const arr = (v: any, max = 5000) => (Array.isArray(v) ? v.filter(isObj).slice(0, max) : []);
  base.texts = arr(input.texts);
  base.images = arr(input.images);
  base.links = arr(input.links);
  base.hidden = arr(input.hidden);
  base.styles = arr(input.styles);
  base.collections = isObj(input.collections) ? input.collections : {};
  const s = isObj(input.settings) ? input.settings : {};
  const a = isObj(s.announcement) ? s.announcement : {};
  base.settings = {
    announcement: {
      enabled: !!a.enabled,
      text: String(a.text || "").slice(0, 400),
      link: String(a.link || "").slice(0, 500),
      linkLabel: String(a.linkLabel || "").slice(0, 60),
      tone: ["info", "success", "warning"].includes(a.tone) ? a.tone : "info",
    },
    customCss: String(s.customCss || "").slice(0, 60000),
    pages: isObj(s.pages) ? s.pages : {},
  };
  return base;
};

/* ------------------------------------------------------------------ */
/* Routes                                                              */
/* ------------------------------------------------------------------ */
export function registerCmsRoutes(app: Express) {
  if (generatedPassword) {
    console.log(
      "\n┌──────────────────────────────────────────────────────────────┐\n" +
        "│  SUPER ADMIN  →  http://localhost:3000/admin                  │\n" +
        `│  Temporary password: ${adminPassword.padEnd(40)}│\n` +
        "│  Set SUPER_ADMIN_PASSWORD in .env to use your own password.   │\n" +
        "└──────────────────────────────────────────────────────────────┘\n"
    );
  } else if (!adminPassword) {
    console.warn("CMS: SUPER_ADMIN_PASSWORD is not set – password login is disabled (Google login still works).");
  }

  registerLibraryRoutes(app, requireAdmin);
  registerSubmissionRoutes(app, requireAdmin);
  registerBoardRoutes(app, requireAdmin);
  registerChatRoutes(app, async () => sanitize(await store.get("content")));

  /* Public content for the website */
  app.get("/api/cms/content", async (_req, res) => {
    let saved: any = {};
    try {
      saved = (await store.get("content")) || {};
    } catch (e) {
      // the website still opens with its original content
      console.error("CMS content could not be loaded:", e);
      return res.status(503).json({ error: "Content is temporarily unavailable." });
    }
    const content = sanitize(saved);
    content.version = Number(saved.version) || 0;
    content.updatedAt = saved.updatedAt || null;
    res.setHeader("Cache-Control", "no-store");
    res.json({ content });
  });

  /* Login with password */
  app.post("/api/admin/login", (req, res) => {
    const ip = String(req.ip || "unknown");
    if (throttled(ip)) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
    const password = String(req.body?.password || "");
    if (!adminPassword) return res.status(503).json({ error: "Password login is not configured on the server." });
    if (!password || !safeEqual(password, adminPassword)) {
      registerFailure(ip);
      return res.status(401).json({ error: "Incorrect password." });
    }
    res.json({ token: issueToken(allowedEmails[0] || "super-admin"), email: allowedEmails[0] || "super-admin" });
  });

  /* Login with Google (Firebase ID token) – only allowed e-mails */
  app.post("/api/admin/google", async (req, res) => {
    const ip = String(req.ip || "unknown");
    if (throttled(ip)) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
    const idToken = String(req.body?.idToken || "");
    if (!idToken || !firebaseApiKey) return res.status(400).json({ error: "Google sign-in is not available." });
    try {
      const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseApiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const data: any = await r.json();
      const user = data?.users?.[0];
      const email = String(user?.email || "").toLowerCase();
      if (!r.ok || !user || !user.emailVerified || !allowedEmails.includes(email)) {
        registerFailure(ip);
        return res.status(403).json({ error: "This Google account is not a Super Admin." });
      }
      res.json({ token: issueToken(email), email });
    } catch (e) {
      console.error("CMS google login error:", e);
      res.status(500).json({ error: "Could not verify Google account." });
    }
  });

  app.get("/api/admin/session", requireAdmin, (req, res) => {
    res.json({ ok: true, email: (req as any).admin.email, storage: hasSupabase() ? "supabase" : usePg() ? "postgresql" : "files" });
  });

  /* Save content (creates a backup of the previous version) */
  app.put("/api/admin/content", requireAdmin, safe(async (req, res) => {
    const raw = JSON.stringify(req.body?.content ?? null);
    if (Buffer.byteLength(raw) > MAX_CONTENT_BYTES) {
      return res.status(413).json({ error: "Content is too large (max 8 MB). Use smaller images." });
    }
    const next: any = sanitize(req.body?.content);
    const prev = await store.get("content");
    if (prev) {
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      await store.set(`backup:${stamp}`, prev);
      const keys = await store.list("backup:");
      for (const k of keys.slice(MAX_BACKUPS)) await store.del(k);
    }
    next.version = (Number(prev?.version) || 0) + 1;
    next.updatedAt = new Date().toISOString();
    next.updatedBy = (req as any).admin.email;
    await store.set("content", next);
    res.json({ ok: true, content: next });
  }));

  app.get("/api/admin/backups", requireAdmin, safe(async (_req, res) => {
    const keys = await store.list("backup:");
    res.json({ backups: keys.map((k) => ({ id: k.replace("backup:", ""), at: k.replace("backup:", "").replace(/T(\d\d)-(\d\d)-(\d\d)-(\d+)Z/, "T$1:$2:$3.$4Z") })) });
  }));

  app.post("/api/admin/backups/restore", requireAdmin, safe(async (req, res) => {
    const id = String(req.body?.id || "");
    if (!/^[0-9TZ-]+$/.test(id)) return res.status(400).json({ error: "Invalid backup id." });
    const backup = await store.get(`backup:${id}`);
    if (!backup) return res.status(404).json({ error: "Backup not found." });
    const current = await store.get("content");
    if (current) await store.set(`backup:${new Date().toISOString().replace(/[:.]/g, "-")}`, current);
    const next: any = sanitize(backup);
    next.version = (Number(current?.version) || 0) + 1;
    next.updatedAt = new Date().toISOString();
    next.updatedBy = (req as any).admin.email;
    await store.set("content", next);
    res.json({ ok: true, content: next });
  }));
}
