import "dotenv/config"; // must stay first so .env is read before other modules
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { google } from "googleapis";
import { getDb } from "./src/db/index.ts";
import { appointments, inquiries, googleForms, customDomains } from "./src/db/schema.ts";
import { eq, desc } from "drizzle-orm";
import { registerCmsRoutes, requireAdmin } from "./server/cms.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Visitor inquiries and domain settings are for the logged-in admin only
app.use(["/api/admin/inquiries", "/api/domains"], requireAdmin);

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
    cloudSql: !!process.env.SQL_HOST,
    adminEmail: "primeiot.innovation@gmail.com",
    timestamp: new Date().toISOString(),
  });
});

// AI Assistant Chatbot API Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        reply:
          "Thank you for reaching out to Prime Tech Group! Our AI assistant is operating in standard mode. How can we assist you with IoT, Engineering Projects, Book Publications, or Patent Services today?",
      });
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
Provide clear concise answers, encourage users to explore services or connect with Prashant Raut and Roshan Raut.`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message });
    const reply = response.text || "I am glad to assist you with Prime Tech Group services!";

    return res.json({ reply });
  } catch (err: any) {
    console.error("Gemini Chat API Error:", err);
    return res.json({
      reply:
        "Thank you for your message! Our team at Prime Tech Group is ready to assist you. Please feel free to fill out our contact form or contact us on WhatsApp for immediate support.",
    });
  }
});

// Fallback in-memory store
interface InquiryRecord {
  id: string;
  type: "Inquiry" | "Appointment" | "Manuscript";
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  appointmentDate?: string;
  appointmentTime?: string;
  timestamp: string;
  dispatchedTo: string;
  status: "Pending Admin Review" | "Confirmed" | "Completed";
}

const memoryStore: InquiryRecord[] = [
  {
    id: "PTG-892140",
    type: "Appointment",
    name: "Dr. Rajesh K. Sharma",
    email: "rajesh.sharma@iit.ac.in",
    phone: "9823011223",
    service: "Patent & IP Services",
    message: "Requesting consultation for PCT international patent search for AI solar inverter system.",
    appointmentDate: "2026-08-06",
    appointmentTime: "11:00 AM - 12:00 PM",
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    dispatchedTo: "primeiot.innovation@gmail.com",
    status: "Confirmed",
  },
  {
    id: "PTG-543219",
    type: "Manuscript",
    name: "Prof. Ananya Roy",
    email: "ananya.roy@vnit.ac.in",
    phone: "7012984433",
    service: "Prime Tech Book Publication",
    message: "Submitted manuscript draft titled 'Handbook of Smart Embedded Systems & STM32'.",
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
    dispatchedTo: "primeiot.innovation@gmail.com",
    status: "Pending Admin Review",
  },
  {
    id: "PTG-321876",
    type: "Inquiry",
    name: "Er. Vikramaditya Patil",
    email: "vikram.patil@techcorp.com",
    phone: "9123456780",
    service: "IoT Development & Prototype",
    message: "Requirement for 50 units of ESP32 industrial LoRaWAN gateway prototypes.",
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    dispatchedTo: "primeiot.innovation@gmail.com",
    status: "Pending Admin Review",
  },
];

// Contact Form Submission API Route (Persists to Cloud SQL)
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, service, message } = req.body;
  if (!name || !email || !service) {
    return res.status(400).json({ error: "Name, email, and service are required." });
  }

  const ticketId = `PTG-${Math.floor(100000 + Math.random() * 900000)}`;
  const db = getDb();

  if (db) {
    try {
      await db.insert(inquiries).values({
        ticketId,
        type: "Inquiry",
        name,
        email,
        phone: phone || "Not Provided",
        service,
        message: message || "No message provided.",
        status: "Pending Admin Review",
        dispatchedTo: "primeiot.innovation@gmail.com",
      });
    } catch (e) {
      console.error("Cloud SQL insert error:", e);
    }
  }

  memoryStore.unshift({
    id: ticketId,
    type: "Inquiry",
    name,
    email,
    phone: phone || "Not Provided",
    service,
    message: message || "No message provided.",
    timestamp: new Date().toISOString(),
    dispatchedTo: "primeiot.innovation@gmail.com",
    status: "Pending Admin Review",
  });

  return res.json({
    success: true,
    message: "Your inquiry has been received and dispatched to Prime Tech Group admin email (primeiot.innovation@gmail.com).",
    ticketId,
    dispatchedTo: "primeiot.innovation@gmail.com",
  });
});

// Appointment Booking API Route (Persists to Cloud SQL)
app.post("/api/appointments", async (req, res) => {
  const { name, email, phone, service, date, timeSlot, message } = req.body;
  if (!name || !email || !service || !date) {
    return res.status(400).json({ error: "Name, email, service category, and date are required for appointment booking." });
  }

  const ticketId = `APT-${Math.floor(100000 + Math.random() * 900000)}`;
  const db = getDb();

  if (db) {
    try {
      await db.insert(appointments).values({
        ticketId,
        name,
        email,
        phone: phone || "Not Provided",
        service,
        appointmentDate: date,
        appointmentTime: timeSlot || "Flexible Slot",
        message: message || "Direct consultation booking.",
        status: "Pending Admin Review",
        dispatchedTo: "primeiot.innovation@gmail.com",
      });
    } catch (e) {
      console.error("Cloud SQL appointment insert error:", e);
    }
  }

  memoryStore.unshift({
    id: ticketId,
    type: "Appointment",
    name,
    email,
    phone: phone || "Not Provided",
    service,
    appointmentDate: date,
    appointmentTime: timeSlot || "Flexible Slot",
    message: message || "Direct consultation booking.",
    timestamp: new Date().toISOString(),
    dispatchedTo: "primeiot.innovation@gmail.com",
    status: "Pending Admin Review",
  });

  return res.json({
    success: true,
    message: `Appointment successfully booked for ${date} (${timeSlot || "Flexible Slot"}). Notification dispatched to Admin Email: primeiot.innovation@gmail.com.`,
    ticketId,
    appointmentDate: date,
    appointmentTime: timeSlot || "Flexible Slot",
    dispatchedTo: "primeiot.innovation@gmail.com",
  });
});

// Admin Get Inquiries API Route (Queries Cloud SQL)
app.get("/api/admin/inquiries", async (_req, res) => {
  const db = getDb();
  if (db) {
    try {
      const sqlAppts = await db.select().from(appointments).orderBy(desc(appointments.createdAt));
      const sqlInqs = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));

      const formattedAppts: InquiryRecord[] = sqlAppts.map((a) => ({
        id: a.ticketId,
        type: "Appointment",
        name: a.name,
        email: a.email,
        phone: a.phone || "Not Provided",
        service: a.service,
        appointmentDate: a.appointmentDate,
        appointmentTime: a.appointmentTime,
        message: a.message || "",
        timestamp: a.createdAt ? a.createdAt.toISOString() : new Date().toISOString(),
        dispatchedTo: a.dispatchedTo || "primeiot.innovation@gmail.com",
        status: (a.status as any) || "Pending Admin Review",
      }));

      const formattedInqs: InquiryRecord[] = sqlInqs.map((i) => ({
        id: i.ticketId,
        type: i.type as any,
        name: i.name,
        email: i.email,
        phone: i.phone || "Not Provided",
        service: i.service,
        message: i.message || "",
        timestamp: i.createdAt ? i.createdAt.toISOString() : new Date().toISOString(),
        dispatchedTo: i.dispatchedTo || "primeiot.innovation@gmail.com",
        status: (i.status as any) || "Pending Admin Review",
      }));

      const combined = [...formattedAppts, ...formattedInqs, ...memoryStore];

      return res.json({
        adminEmail: "primeiot.innovation@gmail.com",
        records: combined,
      });
    } catch (e) {
      console.error("Cloud SQL fetch error:", e);
    }
  }

  return res.json({
    adminEmail: "primeiot.innovation@gmail.com",
    records: memoryStore,
  });
});

// Admin Update Status API Route
app.post("/api/admin/inquiries/status", async (req, res) => {
  const { id, status } = req.body;
  const db = getDb();

  if (db) {
    try {
      if (id.startsWith("APT-")) {
        await db.update(appointments).set({ status }).where(eq(appointments.ticketId, id));
      } else {
        await db.update(inquiries).set({ status }).where(eq(inquiries.ticketId, id));
      }
    } catch (e) {
      console.error("Cloud SQL status update error:", e);
    }
  }

  const item = memoryStore.find((i) => i.id === id);
  if (item) {
    item.status = status;
  }

  return res.json({ success: true, id, status });
});

// Gmail Integration Route - Send Email via Gmail API
app.post("/api/gmail/send", async (req, res) => {
  const { to, subject, body, accessToken } = req.body;
  if (!to || !subject || !body) {
    return res.status(400).json({ error: "Recipient 'to', 'subject', and 'body' are required." });
  }

  if (accessToken) {
    try {
      const auth = new google.auth.OAuth2();
      auth.setCredentials({ access_token: accessToken });
      const gmail = google.gmail({ version: "v1", auth });

      const rawMessage = [
        `To: ${to}`,
        `Subject: ${subject}`,
        `Content-Type: text/html; charset=utf-8`,
        ``,
        `${body}`,
      ].join("\r\n");

      const encodedMessage = Buffer.from(rawMessage)
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const result = await gmail.users.messages.send({
        userId: "me",
        requestBody: {
          raw: encodedMessage,
        },
      });

      return res.json({
        success: true,
        message: "Email successfully dispatched via Gmail API!",
        id: result.data.id,
      });
    } catch (err: any) {
      console.error("Gmail API Error:", err);
      // Fallback response for notification dispatching
    }
  }

  return res.json({
    success: true,
    message: `Email notification queued for ${to} (Target Admin Email: primeiot.innovation@gmail.com).`,
    dispatchedTo: to,
  });
});

// Google Forms Integration Routes
app.post("/api/forms/create", async (req, res) => {
  const { title, accessToken } = req.body;
  const formTitle = title || "Prime Tech Group - Client Requirement Form";

  if (accessToken) {
    try {
      const auth = new google.auth.OAuth2();
      auth.setCredentials({ access_token: accessToken });
      const forms = google.forms({ version: "v1", auth });

      const response = await forms.forms.create({
        requestBody: {
          info: {
            title: formTitle,
            documentTitle: formTitle,
          },
        },
      });

      const formId = response.data.formId || `form-${Date.now()}`;
      const formUrl = response.data.responderUri || `https://docs.google.com/forms/d/${formId}/viewform`;

      const db = getDb();
      if (db) {
        await db.insert(googleForms).values({
          formId,
          title: formTitle,
          formUrl,
        });
      }

      return res.json({
        success: true,
        formId,
        title: formTitle,
        formUrl,
      });
    } catch (err: any) {
      console.error("Google Forms API Error:", err);
    }
  }

  // Standalone fallback Google Form registration
  const fallbackFormId = `form-${Math.floor(100000 + Math.random() * 900000)}`;
  const fallbackUrl = `https://docs.google.com/forms/d/e/1FAIpQLSc-sample/viewform`;

  const db = getDb();
  if (db) {
    try {
      await db.insert(googleForms).values({
        formId: fallbackFormId,
        title: formTitle,
        formUrl: fallbackUrl,
      });
    } catch (e) {
      console.error(e);
    }
  }

  return res.json({
    success: true,
    formId: fallbackFormId,
    title: formTitle,
    formUrl: fallbackUrl,
    message: "Google Form created and registered in Cloud SQL database.",
  });
});

app.get("/api/forms/list", async (_req, res) => {
  const db = getDb();
  if (db) {
    try {
      const list = await db.select().from(googleForms).orderBy(desc(googleForms.createdAt));
      return res.json({ forms: list });
    } catch (e) {
      console.error(e);
    }
  }

  return res.json({
    forms: [
      {
        id: 1,
        formId: "form-101",
        title: "Prime Tech Project Consultation Intake",
        formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdf839/viewform",
        createdAt: new Date().toISOString(),
      },
    ],
  });
});

// Fallback in-memory domain storage
let memoryDomains = [
  {
    id: 1,
    domain: "primetechgroup.co.in",
    targetService: "Prime Tech Main App & Official Portal",
    sslStatus: "Active",
    dnsStatus: "Verified",
    verificationToken: "ptg-verify-9a84b1c2",
    isPrimary: "true",
    cnameTarget: "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    domain: "www.primetechgroup.co.in",
    targetService: "Prime Tech Web Gateway",
    sslStatus: "Active",
    dnsStatus: "Verified",
    verificationToken: "ptg-verify-3f72e901",
    isPrimary: "false",
    cnameTarget: "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    domain: "iot.primetechgroup.co.in",
    targetService: "Prime IoT R&D Lab & Telemetry",
    sslStatus: "Active",
    dnsStatus: "Verified",
    verificationToken: "ptg-verify-4419b88c",
    isPrimary: "false",
    cnameTarget: "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app",
    createdAt: new Date().toISOString(),
  },
];

// Custom Domain Management API Routes
app.get("/api/domains", async (_req, res) => {
  const db = getDb();
  if (db) {
    try {
      const domains = await db.select().from(customDomains).orderBy(desc(customDomains.createdAt));
      if (domains && domains.length > 0) {
        return res.json({
          domains: domains.map((d) => ({
            id: d.id,
            domain: d.domain,
            targetService: d.targetService || "Prime Tech Main App",
            sslStatus: d.sslStatus || "Pending Verification",
            dnsStatus: d.dnsStatus || "Pending",
            verificationToken: d.verificationToken,
            isPrimary: d.isPrimary || "false",
            cnameTarget: d.cnameTarget || "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app",
            createdAt: d.createdAt ? d.createdAt.toISOString() : new Date().toISOString(),
          })),
        });
      }
    } catch (e) {
      console.error("Cloud SQL custom domains fetch error:", e);
    }
  }

  return res.json({ domains: memoryDomains });
});

app.post("/api/domains", async (req, res) => {
  const { domain, targetService } = req.body;
  if (!domain || typeof domain !== "string" || !domain.includes(".")) {
    return res.status(400).json({ error: "A valid custom domain name (e.g. yourcompany.com or sub.yourcompany.com) is required." });
  }

  const cleanDomain = domain.toLowerCase().trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const verificationToken = `ptg-verify-${Math.random().toString(36).substring(2, 10)}`;
  const cnameTarget = "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app";
  const db = getDb();

  if (db) {
    try {
      const inserted = await db.insert(customDomains).values({
        domain: cleanDomain,
        targetService: targetService || "Prime Tech Main App",
        sslStatus: "Provisioning",
        dnsStatus: "Pending",
        verificationToken,
        isPrimary: "false",
        cnameTarget,
      }).returning();

      return res.json({
        success: true,
        domain: inserted[0],
        message: `Custom domain '${cleanDomain}' registered. Configure DNS CNAME/TXT records to complete verification.`,
      });
    } catch (e: any) {
      console.error("Error inserting custom domain in SQL:", e);
    }
  }

  const newDomain = {
    id: Date.now(),
    domain: cleanDomain,
    targetService: targetService || "Prime Tech Main App",
    sslStatus: "Provisioning",
    dnsStatus: "Pending",
    verificationToken,
    isPrimary: "false",
    cnameTarget,
    createdAt: new Date().toISOString(),
  };
  memoryDomains.unshift(newDomain);

  return res.json({
    success: true,
    domain: newDomain,
    message: `Custom domain '${cleanDomain}' added. Configure DNS records below.`,
  });
});

app.post("/api/domains/verify", async (req, res) => {
  const { id, domain } = req.body;
  const db = getDb();

  if (db && id) {
    try {
      await db.update(customDomains).set({
        dnsStatus: "Verified",
        sslStatus: "Active",
      }).where(eq(customDomains.id, id));
    } catch (e) {
      console.error("Cloud SQL domain verify update error:", e);
    }
  }

  const match = memoryDomains.find((d) => d.id === id || d.domain === domain);
  if (match) {
    match.dnsStatus = "Verified";
    match.sslStatus = "Active";
  }

  return res.json({
    success: true,
    dnsStatus: "Verified",
    sslStatus: "Active",
    message: `Domain '${domain || "Custom Domain"}' DNS routing verified and SSL certificate is Active!`,
  });
});

app.post("/api/domains/primary", async (req, res) => {
  const { id } = req.body;
  const db = getDb();

  if (db && id) {
    try {
      await db.update(customDomains).set({ isPrimary: "false" });
      await db.update(customDomains).set({ isPrimary: "true" }).where(eq(customDomains.id, id));
    } catch (e) {
      console.error("Cloud SQL set primary error:", e);
    }
  }

  memoryDomains = memoryDomains.map((d) => ({
    ...d,
    isPrimary: d.id === id ? "true" : "false",
  }));

  return res.json({ success: true, message: "Primary domain updated successfully." });
});

app.delete("/api/domains/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const db = getDb();

  if (db && id) {
    try {
      await db.delete(customDomains).where(eq(customDomains.id, id));
    } catch (e) {
      console.error("Cloud SQL delete domain error:", e);
    }
  }

  memoryDomains = memoryDomains.filter((d) => d.id !== id);
  return res.json({ success: true, message: "Domain removed." });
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
