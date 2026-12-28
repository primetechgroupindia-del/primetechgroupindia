import "dotenv/config"; // must stay first so .env is read before other modules
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { registerCmsRoutes } from "./server/cms.ts";
import { rateLimit } from "./server/submissions.ts";
import { hasSupabase } from "./server/supabase.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Vercel sets the visitor address itself, so it can be trusted for rate limits
if (process.env.VERCEL) app.set("trust proxy", true);

// Initialize Gemini client lazily/safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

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

// AI Assistant Chatbot API Route
app.post("/api/chat", rateLimit("chat", 30, 15), async (req, res) => {
  try {
    const { message, history } = req.body || {};
    if (typeof message !== "string" || !message.trim() || message.length > 2000) {
      return res.status(400).json({ error: "Please enter a message (up to 2000 characters)." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // No AI key: the browser answers from the website's own information instead
      return res.json({ reply: null });
    }

    const systemInstruction = `You are "Prime AI", the official AI Assistant for Prime Tech Group (Tagline: Innovation • Engineering • Research • Publication • Intellectual Property).
You represent Prime Tech Group, a leading multidisciplinary technology, engineering, research, innovation, publication, and patent consulting organization in India.

Key Direct Contact Information:
- Prashant Raut: 7218974101
- Roshan Raut: 8007765017
- Email: primeiot.innovation@gmail.com
- Primary Registered Office: Sai Arcade, B Wing 201, Chatrapati Shivaji Maharaj Chowk, Near Kuba Hotel, Bhanunagar, Narayan Peth, Kalyan (West), Mumbai, Maharashtra 421301

Prime Tech Group key divisions:
1. Prime IoT & Innovation: Embedded Systems (ESP32, STM32, Raspberry Pi, Arduino), Industrial Automation, Smart Agriculture, Drones, CubeSats, Medical IoT, PCB Design, 3D Printing, EV Technology.
2. Engineering Projects: Diploma, BE/BTech, MTech, MSc, PhD projects across Electronics, Electrical, Mechanical, Civil, Computer Science, AI/ML, Data Science, Biomedical, Agriculture, Mechatronics, Environmental Engineering.
3. Prime Tech Publication: Academic, Engineering, Research & Non-Technical Books publishing, ISBN Assistance, Formatting, Cover Design, Distribution (Amazon KDP, Google Books), Author Portal.
4. Patent & IP Services: Patent Search, Drafting, Filing, Trademarks, Copyrights, Design Registration, Startup/MSME Registration, Technology Transfer.
5. Online Services & Research Consultancy: IEEE Paper Formatting, Plagiarism Check, Thesis Guidance, Grant Proposals, Lab Setup, Faculty Development Programs.

Important Note:
If users ask about prices or quotes, explain that Prime Tech Group provides customized proposals based on specific requirements and scope. Encourage them to contact Prashant Raut (7218974101), Roshan Raut (8007765017), or email primeiot.innovation@gmail.com for an official project proposal.

Tone: Professional, helpful, inspiring, technically knowledgeable, and polite.
Reply in the language and script of the visitor. Use plain text without markdown, and do not invent prices, dates or guarantees.
End every answer with one line naming one or two relevant pages, exactly like [[patents,contact]]. Allowed names: about, publication, pjsei-journal, iot, projects, patents, online-services, contact.
Provide clear concise answers, encourage users to explore services or connect with Prashant Raut and Roshan Raut.`;

    // Earlier turns, so follow-up questions make sense. Gemini needs the history to start with the visitor.
    const turns = (Array.isArray(history) ? history.slice(-10) : [])
      .filter((h: any) => typeof h?.text === "string" && h.text)
      .map((h: any) => ({ role: h.sender === "user" ? "user" : "model", parts: [{ text: h.text.slice(0, 2000) }] }));
    while (turns.length && turns[0].role !== "user") turns.shift();

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      history: turns,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message });
    const raw = response.text || "";
    const pages = (raw.match(/\[\[([a-z,\s-]+)\]\]/)?.[1] || "").split(",").map((p) => p.trim()).filter(Boolean).slice(0, 2);
    return res.json({ reply: raw.replace(/\[\[[^\]]*\]\]/g, "").trim() || null, pages });
  } catch (err: any) {
    console.error("Gemini Chat API Error:", err);
    return res.json({ reply: null });
  }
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
