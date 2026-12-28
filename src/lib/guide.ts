import { COMPANY_INFO } from "../data/companyData";
import { ENGINEERING_PROJECTS } from "../data/projectsData";

export interface GuideAnswer {
  text: string;
  /** Pages the visitor can open from the answer (route ids). */
  pages: string[];
}

const phones = () => COMPANY_INFO.contacts.map((c) => `${c.name}: ${c.phone}`).join("\n");

/** Topics in the words visitors use: English, Marathi and Hindi, in both scripts. */
const TOPICS: { words: string[]; text: () => string; pages: string[] }[] = [
  {
    words: ["contact", "phone", "number", "call", "whatsapp", "email", "address", "office", "sampark", "patta", "संपर्क", "फोन", "नंबर", "पत्ता", "पता"],
    text: () => `You can reach us directly:\n${phones()}\nEmail: ${COMPANY_INFO.email}\nOffice: ${COMPANY_INFO.headOffice}`,
    pages: ["contact"],
  },
  {
    words: ["patent", "trademark", "copyright", "invention", "logo", "brand", "पेटंट", "पेटेंट", "ट्रेडमार्क", "कॉपीराइट", "शोध लावला"],
    text: () => "We help with prior-art search, drafting and filing for patents, trademarks, copyright and design registration. The first step is a prior-art search, which shows whether your idea is new. Please do not publish the idea before filing.",
    pages: ["patents", "contact"],
  },
  {
    words: ["track", "tracking", "status", "manuscript id", "स्टेटस", "स्थिती"],
    text: () => "Open the Journal page and choose Track Manuscript Status, then enter the tracking ID that starts with PJSEI.",
    pages: ["pjsei-journal"],
  },
  {
    words: ["journal", "research paper", "paper", "pjsei", "manuscript", "publish paper", "issn", "scopus", "ieee", "plagiarism", "turnitin", "जर्नल", "पेपर", "संशोधन", "शोध"],
    text: () => "PJSEI, our peer-reviewed journal, is accepting papers for Volume 1, Issue 1. You can download the Word or LaTeX template and submit your paper online. For formatting or plagiarism checks, see Online Services.",
    pages: ["pjsei-journal", "online-services"],
  },
  {
    words: ["book", "isbn", "publish", "publication", "author", "textbook", "print", "pustak", "kitab", "पुस्तक", "किताब", "प्रकाशन", "प्रकाशित", "लेखक"],
    text: () => "We publish textbooks, question banks and monographs with ISBN, typesetting, cover design and printing. On the Publication page you can see our books or send a proposal for your own.",
    pages: ["publication", "contact"],
  },
  {
    words: ["iot", "esp32", "arduino", "stm32", "raspberry", "sensor", "pcb", "embedded", "firmware", "automation", "drone", "robot", "सेन्सर", "सेंसर", "आयओटी"],
    text: () => "Prime IoT covers embedded firmware, PCB design, sensors, wireless networks, 3D-printed enclosures and dashboards, from a single prototype to an industrial system.",
    pages: ["iot", "projects"],
  },
  {
    words: ["project", "final year", "diploma", "btech", "mtech", "engineering student", "synopsis", "prakalp", "प्रोजेक्ट", "प्रकल्प", "डिप्लोमा"],
    text: () => "We guide Diploma, BE/BTech, MTech and MSc projects in electronics, AI, mechanical, civil and other fields. Browse the catalogue by domain and level, or tell us your own topic.",
    pages: ["projects", "contact"],
  },
  {
    words: ["thesis", "phd", "dissertation", "cad", "solidworks", "ansys", "internship", "training", "website", "app", "software", "थीसिस", "प्रबंध", "इंटर्नशिप", "प्रशिक्षण"],
    text: () => "Our Online Services cover thesis guidance, paper formatting, CAD and simulation, software and app development, and internships.",
    pages: ["online-services", "contact"],
  },
  {
    words: ["price", "cost", "fee", "charges", "quote", "kiti", "kharch", "paise", "किंमत", "खर्च", "फी", "पैसे", "कीमत", "दर"],
    text: () => `The price depends on your requirement, so we give a quote after a short discussion. Send an inquiry or call us:\n${phones()}`,
    pages: ["contact"],
  },
  {
    words: ["appointment", "meeting", "consultation", "slot", "भेट", "मीटिंग", "वेळ"],
    text: () => "Use Book a consultation on the Home page to choose a date and time. We will contact you to confirm it.",
    pages: ["home"],
  },
];

const latinWord = (text: string, word: string) =>
  /^[a-z0-9 ]+$/.test(word) ? new RegExp(`(^|[^a-z0-9])${word}(s|es)?($|[^a-z0-9])`).test(text) : text.includes(word);

/** Answers from the website's own information. Used when the AI service is not available. */
export function guideAnswer(question: string): GuideAnswer {
  const q = question.toLowerCase();
  const best = TOPICS.map((t) => ({ t, score: t.words.reduce((n, w) => n + (latinWord(q, w) ? w.length : 0), 0) })).sort((a, b) => b.score - a.score)[0];
  if (!best.score && /^\W*(hi|hello|hey|namaste|namaskar|नमस्कार|नमस्ते|हाय|हॅलो)/.test(q)) {
    return { text: "Hello! What do you need help with: a project, IoT, a book, a research paper or a patent?", pages: ["projects", "publication"] };
  }
  if (!best.score) {
    return {
      text: `I could not find that on our website. Tell me if it is about a project, IoT, a book, a research paper or a patent, or ask our team:\n${phones()}`,
      pages: ["contact"],
    };
  }
  let text = best.t.text();
  if (best.t.pages.includes("projects")) {
    const terms = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !["project", "projects", "for", "and", "the", "about", "want", "need", "tell"].includes(w));
    const hits = ENGINEERING_PROJECTS.map((p) => {
      const hay = `${p.title} ${p.domain} ${p.technologies.join(" ")}`.toLowerCase();
      return { p, n: terms.filter((w) => hay.includes(w)).length };
    })
      .filter((x) => x.n)
      .sort((a, b) => b.n - a.n)
      .slice(0, 2);
    if (hits.length) text += `\n\nFrom our catalogue:\n${hits.map((h) => `• ${h.p.title}`).join("\n")}`;
  }
  return { text, pages: best.t.pages };
}
