import "dotenv/config"; // must stay first so .env is read before other modules
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { registerCmsRoutes } from "./server/cms.ts";
import { hasSupabase } from "./server/supabase.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Vercel sets the visitor address itself, so it can be trusted for rate limits
if (process.env.VERCEL) app.set("trust proxy", true);

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    company: "Prime Tech Group",
    database: hasSupabase(),
    ai: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// Super Admin / CMS routes (additive – does not change any route above)
registerCmsRoutes(app);

// Start Express and Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Prime Tech Group Server running on http://0.0.0.0:${PORT}`);
  });
}

// On Vercel the app is exported and run as a function, so it must not listen on a port
if (!process.env.VERCEL) {
  startServer();
}

export default app;
