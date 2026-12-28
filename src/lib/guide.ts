/** Answers questions straight from the website's facts, in English, Marathi or Hindi. Used when no AI key is set. */
import { COMPANY_INFO } from "../data/companyData";
import { Fact, Kind } from "./knowledge";

export interface GuideAnswer {
  text: string;
  /** Where the visitor can go from the answer: page ids or "book:<id>" */
  pages: string[];
}
type Lang = "en" | "mr" | "hi";
type Say = Record<Lang, string>;

const phones = () => COMPANY_INFO.contacts.map((c) => `${c.name}: ${c.phone}`).join("\n");

/* ---------- language ---------- */
const HI = /(^|\s)(है|हैं|क्या|कैसे|कितना|नमस्ते|namaste|कितनी|कितने|कौन|मुझे|चाहिए|का|की|के|में|बताओ|बताइए|hai|hain|kya|kaise|kitna|kitni|kaun|mujhe|chahiye|batao|bataye|kaunsi|mein)(?=\s|$|[?.,!])/gi;
const MR = /(^|\s)(आहे|आहेत|काय|कसे|कसा|कशी|किती|कोण|मला|पाहिजे|हवे|हवी|हवं|चे|ची|चा|मध्ये|सांगा|सांग|नमस्कार|namaskar|कोणती|कोणते|ahe|ahet|aahe|aahet|kay|kaay|kase|kasa|kashi|kiti|kon|kuthe|mala|pahije|pahijje|havi|have|madhe|madhil|sanga|sang|konti|konte|kontya|konta|tumchi|tumche|tumcha|tumchya|cha|chi|che)(?=\s|$|[?.,!])/gi;
const language = (q: string): Lang => {
  const mr = (q.match(MR) || []).length;
  const hi = (q.match(HI) || []).length;
  if (!mr && !hi) return /[\u0900-\u097f]/.test(q) ? "mr" : "en";
  // "have" is also an English word, so one weak hit in an English sentence is not Marathi
  if (mr === 1 && !hi && /\b(have|do|you|the|is|what|which)\b/i.test(q) && /\bhave\b/i.test(q)) return "en";
  return hi > mr ? "hi" : "mr";
};

/* ---------- words ---------- */
/** What visitors write → the word used in the facts. Latin entries match a whole word, Devanagari ones the start of a word. */
const GLOSSARY: Record<string, string> = {
  book: "book books pustak pustake pustaka pustakanchi kitab kitabe textbook textbooks catalogue पुस्तक किताब",
  price: "price prices cost costs rate kimat kimmat kimti keemat daam kharch paise charge charges fee fees quote किंमत किमत कीमत खर्च पैसे फी शुल्क दाम",
  author: "author authors writer writers written wrote lekhak lihile lihila likha लेखक लिहिल लिखा",
  editor: "editor editors editorial sampadak संपादक सम्पादक",
  reviewer: "reviewer reviewers parikshak समीक्षक परीक्षक",
  board: "board mandal मंडळ मंडल बोर्ड",
  isbn: "isbn आयएसबीएन",
  pages: "pages paan pane पाने पृष्ठ पेज",
  language: "language bhasha भाषा",
  edition: "edition aavrutti आवृत्ती संस्करण",
  buy: "buy order purchase vikat ghyaycha ghyaychi kharedi kharidna milel delivery विकत खरेदी खरीद ऑर्डर मिळेल",
  publish: "publish publishing publisher prakashit prakashan chhapaycha print printing प्रकाशित प्रकाशन छापा छपा प्रिंट",
  publication: "publication publications पब्लिकेशन",
  journal: "journal journals pjsei जर्नल",
  paper: "paper papers article articles manuscript manuscripts पेपर शोधनिबंध",
  research: "research sanshodhan shodh संशोधन शोध रिसर्च",
  submit: "submit submission pathvaycha pathvayche dyaycha bhejna सबमिट पाठव भेज",
  status: "status track tracking स्टेटस स्थिती ट्रॅक",
  review: "review पुनरावलोकन रिव्ह्यू",
  apc: "apc waiver waivers",
  issn: "issn doi scopus ugc",
  patent: "patent patents invention पेटंट पेटेंट शोध लावला",
  trademark: "trademark logo brand ट्रेडमार्क ब्रँड लोगो",
  copyright: "copyright कॉपीराइट",
  project: "project projects prakalp synopsis प्रोजेक्ट प्रकल्प",
  diploma: "diploma डिप्लोमा",
  iot: "iot esp32 arduino embedded sensor sensors firmware आयओटी सेन्सर सेंसर",
  pcb: "pcb",
  thesis: "thesis phd dissertation प्रबंध थीसिस",
  plagiarism: "plagiarism turnitin copy प्लेजरिझम",
  internship: "internship internships training certificate इंटर्नशिप प्रशिक्षण ट्रेनिंग",
  software: "software website app apps सॉफ्टवेअर वेबसाइट",
  contact: "contact phone number call whatsapp email mail address office location sampark patta संपर्क फोन नंबर पत्ता पता ऑफिस कार्यालय",
  time: "time days long duration vel divas din वेळ दिवस दिन समय",
  steps: "steps process procedure how kase kasa kashi kaise प्रक्रिया कसे कसा कशी कैसे",
  service: "service services seva सेवा",
  company: "company about karta kaam kam करता काम कंपनी",
  appointment: "appointment meeting consultation bhet भेट मीटिंग अपॉइंटमेंट",
};
/** Subjects: replaced by, or completed with, the words used in titles. */
const SUBJECTS: Record<string, string[]> = { ai: ["artificial", "intelligence"], एआय: ["artificial", "intelligence"], ml: ["machine", "learning"], sheti: ["agriculture"], krushi: ["agriculture"], शेती: ["agriculture"], कृषी: ["agriculture"], कृषि: ["agriculture"], rasayan: ["chemistry"], रसायन: ["chemistry"], रसायनशास्त्र: ["chemistry"], agri: ["agriculture"] };
/** Topic words that also name something particular, so they are searched for too. */
const ALSO_SEARCH = /^(esp32|arduino|sensors?|embedded|firmware|pcb|diploma|training|logo|brand|turnitin|phd|software|website|apps?|certificate)$/;
const LOOKUP = Object.entries(GLOSSARY).flatMap(([to, from]) => from.split(" ").map((w) => ({ w, to })));
const STOP = new Set(
  "a an the and or of in on for to is are was do does did you your yours we our i me my it its this that these those with by from at as be can could will would should please tell give show want need have has had any all about there here what which who whom when where why much many more most hi hello list name names details detail info information available latest new one some get got know also ok yes no not if so than then thank thanks new-one ahe ahet aahe aahet kay kaay kiti kon mala pahije pahijje madhe madhil sanga sang konti konte kontya konta tumchi tumche tumcha tumchya cha chi che la ne ka ki ke hai hain kya kitna kitni kaun mujhe chahiye batao bataye mein aur ani ho nahi tumhi amhi tyachi tyacha tyache hyachi hyacha yachi yacha tya hya ti te to uska uski uske iska iski iske baddal vishayi please var mahiti sagle sagli sarv kuthe havi have mr mrs ms dr prof sir prime tech group primetech primetechgroup website".split(" ")
);

const words = (s: string) => s.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
const DEV: Record<string, string> = { क: "k", ख: "k", ग: "g", घ: "g", च: "c", छ: "c", ज: "j", झ: "j", ट: "t", ठ: "t", ड: "d", ढ: "d", ण: "n", त: "t", थ: "t", द: "d", ध: "d", न: "n", प: "p", फ: "f", ब: "b", भ: "b", म: "m", य: "y", र: "r", ल: "l", ळ: "l", व: "v", श: "s", ष: "s", स: "s", ह: "h", "ं": "n", "ँ": "n" };
/** Consonants only, so "वेल्डिंग" meets "welding". */
const bones = (w: string) =>
  /[\u0900-\u097f]/.test(w)
    ? [...w].map((c) => DEV[c] || "").join("").replace(/(.)\1+/g, "$1")
    : w.replace(/ph/g, "f").replace(/sh/g, "s").replace(/ch/g, "c").replace(/([kgtdbj])h/g, "$1").replace(/w/g, "v").replace(/q/g, "k").replace(/z/g, "j").replace(/x/g, "ks").replace(/[aeiou]/g, "").replace(/(.)\1+/g, "$1");

/** One letter wrong, missing, extra or swapped. */
const near = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
};
/** 0 to 1: how well a word of the question fits a word of a fact. */
const fit = (q: string, w: string) => {
  if (q === w) return 1;
  if (/[\u0900-\u097f]/.test(q)) {
    const b = bones(q);
    return b.length >= 3 && b === bones(w) ? 0.8 : 0;
  }
  if (q.length >= 4 && w.startsWith(q)) return 0.85;
  if (w.length >= 5 && q.startsWith(w)) return 0.85; // "weldingche"
  if (q.length >= 5 && /^[a-z]+$/.test(q) && near(q, w)) return 0.7;
  return 0;
};

interface Query {
  lang: Lang;
  /** Topics from the glossary */
  about: Set<string>;
  /** Words that can name a book, a person or a technology */
  terms: string[];
}
const read = (question: string): Query => {
  const about = new Set<string>();
  const terms: string[] = [];
  for (const w of words(question)) {
    const hits = LOOKUP.filter((g) => (/[\u0900-\u097f]/.test(g.w) ? w.startsWith(g.w) : w === g.w));
    hits.forEach((h) => about.add(h.to));
    if (SUBJECTS[w]) terms.push(...SUBJECTS[w]);
    else if (ALSO_SEARCH.test(w)) terms.push(w);
    else if (!hits.length && !STOP.has(w) && (w.length > 1 || /\d/.test(w) || w === "c") && !/^(आहे|आहेत|काय|किती|कोण|मला|पाहिजे|सांगा|सांग|मध्ये|है|हैं|क्या|का|की|के|में|और|आणि|तुमच|हवे|हवी|या|कोणत|त्या|ह्या|उस|इस|तुम्ही|आम्ही|बद्दल|आप|हम|करते|हो)/.test(w)) terms.push(w);
  }
  return { lang: language(question), about, terms };
};

/* ---------- search ---------- */
const TITLE = 3;
interface Hit { f: Fact; score: number; strong: number; share: number }
const index = new WeakMap<Fact[], { f: Fact; title: string[]; people: string[]; rest: string[] }[]>();
const indexed = (facts: Fact[]) => {
  let ix = index.get(facts);
  if (!ix) {
    ix = facts.map((f) => {
      const { Author = "", Authors = "", Editor = "", Reviewer = "", ...rest } = f.fields;
      return { f, title: words(f.title), people: words([Author, Authors, Editor, Reviewer].join(" ")), rest: words(`${Object.values(rest).join(" ")} ${f.text}`) };
    });
    index.set(facts, ix);
  }
  return ix;
};
const search = (facts: Fact[], terms: string[]): Hit[] => {
  if (!terms.length) return [];
  const rows = indexed(facts);
  const best = (t: string, list: string[]) => list.reduce((m, w) => Math.max(m, fit(t, w)), 0);
  const table = rows.map((r) => terms.map((t) => Math.max(best(t, r.title) * TITLE, best(t, r.people) * TITLE, best(t, r.rest))));
  // a word found in few facts says more than one found everywhere
  const rare = terms.map((_, i) => Math.log(1 + rows.length / (1 + table.filter((row) => row[i]).length)));
  return rows
    .map((r, k) => ({ f: r.f, score: table[k].reduce((n, s, i) => n + s * rare[i], 0), strong: table[k].filter((s) => s >= TITLE * 0.7).length, share: table[k].filter(Boolean).length / terms.length }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score);
};

/* ---------- wording ---------- */
const L: Record<string, Say> = {
  Author: { en: "Author", mr: "लेखक", hi: "लेखक" },
  Authors: { en: "Authors", mr: "लेखक", hi: "लेखक" },
  Editor: { en: "Editor", mr: "संपादक", hi: "संपादक" },
  Reviewer: { en: "Reviewer", mr: "परीक्षक", hi: "समीक्षक" },
  Price: { en: "Price", mr: "किंमत", hi: "कीमत" },
  Pages: { en: "Pages", mr: "पाने", hi: "पृष्ठ" },
  Year: { en: "Year", mr: "वर्ष", hi: "वर्ष" },
  Edition: { en: "Edition", mr: "आवृत्ती", hi: "संस्करण" },
  Language: { en: "Language", mr: "भाषा", hi: "भाषा" },
  Category: { en: "Category", mr: "प्रकार", hi: "प्रकार" },
  Volume: { en: "Volume", mr: "खंड", hi: "खंड" },
  Issue: { en: "Issue", mr: "अंक", hi: "अंक" },
  Time: { en: "Time", mr: "वेळ", hi: "समय" },
  Includes: { en: "Includes", mr: "यात मिळतं", hi: "इसमें शामिल" },
  Technology: { en: "Technology", mr: "तंत्रज्ञान", hi: "तकनीक" },
  Role: { en: "Role", mr: "भूमिका", hi: "भूमिका" },
  Institution: { en: "Institution", mr: "संस्था", hi: "संस्था" },
  Designation: { en: "Designation", mr: "पद", hi: "पद" },
};
const label = (k: string, l: Lang) => L[k]?.[l] || k;
const rows = (f: Fact, keys: string[], l: Lang) => keys.filter((k) => f.fields[k]).map((k) => `${label(k, l)}: ${f.fields[k]}`).join("\n");
const clip = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n).replace(/\s+\S*$/, "")}…`);
const quoteLine = (l: Lang) => ({
  en: `The price depends on your requirement. Send an inquiry or call us for a quote:\n${phones()}`,
  mr: `किंमत तुमच्या गरजेवर अवलंबून असते. Quote साठी inquiry पाठवा किंवा फोन करा:\n${phones()}`,
  hi: `कीमत आपकी ज़रूरत पर निर्भर है। Quote के लिए inquiry भेजें या फ़ोन करें:\n${phones()}`,
})[l];

const TOPICS: { on: string[]; kind: Kind; page: string; say: Say }[] = [
  { on: ["patent", "trademark", "copyright"], kind: "patent", page: "patents", say: {
    en: "We help with prior-art search, drafting and filing for patents, trademarks, copyright and designs. The search comes first, because it shows whether the idea is new. Please do not publish the idea before filing.",
    mr: "आम्ही patent, trademark, copyright आणि design साठी search, drafting आणि filing करतो. आधी prior-art search होतो, त्यातून कल्पना नवीन आहे का ते कळतं. Filing आधी कल्पना कुठेही प्रसिद्ध करू नका.",
    hi: "हम patent, trademark, copyright और design के लिए search, drafting और filing करते हैं। पहले prior-art search होता है, जिससे पता चलता है कि विचार नया है या नहीं। Filing से पहले विचार कहीं प्रकाशित न करें।" } },
  { on: ["journal", "paper", "submit", "status", "review", "apc", "issn", "research"], kind: "journal", page: "pjsei-journal", say: {
    en: "PJSEI is our peer-reviewed journal, and papers are being accepted now.",
    mr: "PJSEI हे आमचं peer-reviewed journal आहे आणि सध्या papers स्वीकारले जात आहेत.",
    hi: "PJSEI हमारा peer-reviewed journal है और अभी papers स्वीकार किए जा रहे हैं।" } },
  { on: ["publish", "publication"], kind: "publishing", page: "publication", say: {
    en: "We publish textbooks, question banks, lab manuals and monographs, with ISBN help, typesetting, cover design and printing.",
    mr: "आम्ही textbooks, question banks, lab manuals आणि monographs प्रकाशित करतो. त्यात ISBN साठी मदत, typesetting, cover design आणि printing येतं.",
    hi: "हम textbooks, question banks, lab manuals और monographs प्रकाशित करते हैं। इसमें ISBN में मदद, typesetting, cover design और printing शामिल है।" } },
  { on: ["project", "diploma"], kind: "project", page: "projects", say: {
    en: "We guide Diploma, BE/BTech, MTech and MSc projects in electronics, AI, mechanical, civil and other fields. You can also bring your own topic.",
    mr: "आम्ही Diploma, BE/BTech, MTech आणि MSc projects साठी मार्गदर्शन करतो: electronics, AI, mechanical, civil आणि इतर. तुमचा स्वतःचा विषयही चालतो.",
    hi: "हम Diploma, BE/BTech, MTech और MSc projects में मार्गदर्शन करते हैं: electronics, AI, mechanical, civil और अन्य। आपका अपना विषय भी चलेगा।" } },
  { on: ["iot", "pcb"], kind: "iot", page: "iot", say: {
    en: "Prime IoT covers firmware, PCB design, sensors, wireless networks, 3D-printed enclosures and dashboards.",
    mr: "Prime IoT मध्ये firmware, PCB design, sensors, wireless networks, 3D-printed enclosures आणि dashboards येतात.",
    hi: "Prime IoT में firmware, PCB design, sensors, wireless networks, 3D-printed enclosures और dashboards आते हैं।" } },
  { on: ["thesis", "plagiarism", "internship", "software", "service"], kind: "service", page: "online-services", say: {
    en: "Our Online Services cover thesis guidance, paper formatting, plagiarism checks, CAD and simulation, software, and internships.",
    mr: "Online Services मध्ये thesis मार्गदर्शन, paper formatting, plagiarism check, CAD आणि simulation, software आणि internships आहेत.",
    hi: "Online Services में thesis मार्गदर्शन, paper formatting, plagiarism check, CAD और simulation, software और internships हैं।" } },
];

const describe = (f: Fact, l: Lang) => {
  const extra = f.kind === "patent" ? ["Time", "Includes"] : f.kind === "project" ? ["Level", "Technology"] : f.kind === "iot" ? ["Technology"] : f.kind === "service" || f.kind === "publishing" ? ["Includes"] : [];
  const numbered = /^1\. /.test(f.text) ? f.text.split(/;? (?=\d\. )/).map((s) => s.split(": ")[0]).join("\n") : clip(f.text, 420);
  if (f.fields.ISSN) return [f.title, rows(f, ["ISSN", "DOI", "Frequency", "Review", "Access", "Current issue"], l)].join("\n");
  return [f.title, numbered, rows(f, extra, l)].filter(Boolean).join("\n");
};

/* ---------- answers ---------- */
const FIELD_WORDS: [string, string[]][] = [
  ["price", ["Price"]], ["isbn", ["ISBN"]], ["author", ["Author", "Authors"]], ["editor", ["Editor"]], ["reviewer", ["Reviewer"]],
  ["pages", ["Pages"]], ["language", ["Language"]], ["edition", ["Edition", "Year"]],
];

function bookAnswer(f: Fact, q: Query): GuideAnswer {
  const { lang: l } = q;
  const asked = FIELD_WORDS.filter(([w]) => q.about.has(w)).flatMap(([, k]) => k);
  const known = asked.filter((k) => f.fields[k]);
  // "Authors" is the paper's spelling of the same question, so only a truly empty answer is reported
  const missing = asked.length > 0 && !known.length;
  const all = f.kind === "paper" ? ["Authors", "Editor", "Reviewer", "Volume", "Issue", "Year", "DOI"] : ["Author", "Editor", "Reviewer", "Price", "ISBN", "Pages", "Edition", "Year", "Language"];
  const parts = [f.title];
  if (missing) parts.push({ en: "The website does not give that detail. Please ask our team:", mr: "ही माहिती website वर दिलेली नाही. आमच्या team ला विचारा:", hi: "यह जानकारी website पर नहीं दी गई है। हमारी team से पूछें:" }[l] + `\n${phones()}`);
  else parts.push(rows(f, known.length ? known : all, l));
  if (!asked.length && f.text) parts.push(clip(f.text, 420));
  if (f.kind === "book" && (q.about.has("buy") || q.about.has("price"))) {
    parts.push({ en: "To order, open the book and press Order on WhatsApp or Order by form.", mr: "मागवण्यासाठी पुस्तक उघडा आणि Order on WhatsApp किंवा Order by form दाबा.", hi: "मँगाने के लिए पुस्तक खोलें और Order on WhatsApp या Order by form दबाएँ।" }[l]);
  }
  return { text: parts.filter(Boolean).join("\n\n"), pages: [f.ref] };
}

const listOf = (facts: Fact[], lead: string): GuideAnswer => ({
  text: `${lead}\n${facts.map((f) => `• ${f.title}${f.fields.Price ? ` (${f.fields.Price})` : ""}`).join("\n")}`,
  pages: facts.length <= 3 ? facts.map((f) => f.ref) : [facts[0].ref.startsWith("book:") ? "publication" : facts[0].ref],
});

export function guideAnswer(question: string, facts: Fact[], history: string[] = []): GuideAnswer {
  const q = read(question);
  const { lang: l, about, terms } = q;
  const has = (...w: string[]) => w.some((x) => about.has(x));
  const of = (k: Kind) => facts.filter((f) => f.kind === k);
  const books = of("book");

  if (!about.size && /^\W*(hi|hello|hey|namaste|namaskar|नमस्कार|नमस्ते|हाय|हॅलो)(\s|\W|$)/i.test(question.trim())) {
    return { text: { en: "Hello! Ask me about our books, journal, projects, IoT, patents or services.", mr: "नमस्कार! आमची पुस्तकं, journal, projects, IoT, patents किंवा services बद्दल विचारा.", hi: "नमस्ते! हमारी पुस्तकें, journal, projects, IoT, patents या services के बारे में पूछिए।" }[l], pages: ["publication", "projects"] };
  }

  /* an ISBN typed in full or in part */
  const digits = question.replace(/\D/g, "");
  const byIsbn = digits.length >= 9 && books.find((b) => (b.fields.ISBN || "").replace(/\D/g, "").includes(digits));
  if (byIsbn) return bookAnswer(byIsbn, q);

  const hits = search(facts, terms);
  const wants = FIELD_WORDS.some(([w]) => has(w)) || has("buy");

  /* editorial board */
  const person = hits.find((h) => h.f.kind === "board" && h.strong > 0 && h.strong >= Math.min(2, terms.length));
  if (person && !has("book", "paper", "price", "buy")) {
    const f = person.f;
    return { text: [f.title, rows(f, ["Role", "Designation", "Institution", "Areas of work"], l), clip(f.text, 420)].filter(Boolean).join("\n\n"), pages: [f.ref] };
  }
  const named = hits.filter((h) => (h.f.kind === "book" || h.f.kind === "paper") && h.strong > 0);
  if (has("board") || (has("editor", "reviewer") && !named.length)) {
    const area = has("book") && !has("journal") ? "book" : has("journal", "paper") && !has("book") ? "journal" : "";
    const only = has("reviewer") && !has("editor", "board") ? /reviewer/i : has("editor") && !has("reviewer", "board") ? /editor/i : /./;
    const team = of("board").filter((m) => only.test(m.fields.Role) && (!area || m.fields.For.toLowerCase().includes(area)));
    if (team.length) {
      const lead = { en: "Our editors and reviewers:", mr: "आमचे editors आणि reviewers:", hi: "हमारे editors और reviewers:" }[l];
      return { text: `${lead}\n${team.slice(0, 15).map((m) => `• ${m.title}, ${m.fields.Role}${m.fields.Institution ? ` (${m.fields.Institution})` : ""}`).join("\n")}`, pages: [area === "book" ? "publication" : "pjsei-journal"] };
    }
    return { text: { en: "The names are not on the website yet. Professors and researchers can apply for the editorial board or reviewer panel on the Journal page.", mr: "नावं अजून website वर दिलेली नाहीत. Professors आणि researchers Journal page वरून editorial board किंवा reviewer panel साठी अर्ज करू शकतात.", hi: "नाम अभी website पर नहीं हैं। Professors और researchers Journal page से editorial board या reviewer panel के लिए आवेदन कर सकते हैं।" }[l], pages: ["pjsei-journal"] };
  }

  /* a book or a paper by its title or author */
  if (named.length && !(has("publish") && !wants) && !(has("project") && !has("book", "paper")) && !(has("iot") && !has("book", "paper") && named[0].strong < terms.length)) {
    const kindOk = (h: Hit) => (has("book") ? h.f.kind === "book" : has("paper") ? h.f.kind === "paper" : true);
    const pool = named.filter(kindOk);
    const top = pool[0];
    // a question about a project topic should not end in a book that shares one common word
    const rival = hits.find((h) => !["book", "paper"].includes(h.f.kind));
    if (top && (has("book", "paper") || wants || !rival || top.score >= rival.score)) {
      const same = pool.filter((h) => h.strong === top.strong && h.score >= top.score * 0.8);
      if (same.length === 1 || (same.length > 1 && top.score > same[1].score * 1.15)) return bookAnswer(top.f, q);
      return listOf(same.map((h) => h.f), { en: `${same.length} publications match:`, mr: `यात ${same.length} प्रकाशनं मिळाली:`, hi: `इसमें ${same.length} प्रकाशन मिले:` }[l]);
    }
  }

  /* "and its price?" is about the book or paper mentioned just before */
  if (wants && !terms.length && !has("book", "patent", "project", "journal", "publish", "thesis", "service")) {
    for (const earlier of [...history].reverse()) {
      const before = search([...books, ...of("paper")], read(earlier).terms).filter((h) => h.strong > 0);
      const exact = [...books, ...of("paper")].filter((f) => earlier.includes(f.title));
      const it = exact.length === 1 ? exact[0] : before.length && (before.length === 1 || before[0].score > before[1].score * 1.15) ? before[0].f : null;
      if (it) return bookAnswer(it, q);
    }
  }

  if (has("contact")) {
    return { text: `${{ en: "You can reach us directly:", mr: "आमच्याशी थेट संपर्क करा:", hi: "हमसे सीधे संपर्क करें:" }[l]}\n${phones()}\nEmail: ${COMPANY_INFO.email}\n\n${COMPANY_INFO.headOffice}`, pages: ["contact"] };
  }
  if (has("appointment")) {
    return { text: { en: "Use Book a consultation on the Home page to choose a date and time. We will contact you to confirm it.", mr: "Home page वर Book a consultation दाबून तारीख आणि वेळ निवडा. आम्ही संपर्क करून ती नक्की करू.", hi: "Home page पर Book a consultation दबाकर तारीख और समय चुनें। हम संपर्क करके उसे पक्का करेंगे।" }[l], pages: ["home"] };
  }

  /* the whole catalogue */
  const aboutPublishing = has("publish") || (has("steps") && has("book"));
  if ((has("book") && !aboutPublishing) || (has("publication") && !has("steps", "price", "time", "journal", "paper") && !aboutPublishing)) {
    const papers = has("publication") ? of("paper") : [];
    const lead = { en: `We have ${books.length} books:`, mr: `आमची ${books.length} पुस्तकं आहेत:`, hi: `हमारी ${books.length} पुस्तकें हैं:` }[l];
    const more = papers.length ? `\n\n${{ en: "Published in our journal:", mr: "आमच्या journal मध्ये प्रकाशित:", hi: "हमारे journal में प्रकाशित:" }[l]}\n${papers.slice(0, 10).map((p) => `• ${p.title}`).join("\n")}` : "";
    return { text: listOf(books, terms.length ? `${{ en: "I found no book on exactly that.", mr: "नेमकं त्या विषयावर पुस्तक मिळालं नाही.", hi: "ठीक उस विषय पर पुस्तक नहीं मिली।" }[l]} ${lead}` : lead).text + more, pages: papers.length ? ["publication", "pjsei-journal"] : ["publication"] };
  }
  /* published papers */
  if (has("paper") && !has("submit", "steps", "price", "time", "status", "publish", "plagiarism", "review", "apc", "issn", "thesis") && of("paper").length) {
    const papers = of("paper").slice(0, 10);
    return papers.length === 1 ? bookAnswer(papers[0], { ...q, about: new Set() }) : listOf(papers, { en: "Published papers:", mr: "प्रकाशित papers:", hi: "प्रकाशित papers:" }[l]);
  }

  /* services, best matching details first */
  const plain = [...about].filter((w) => !["price", "steps", "time", "book", "buy", "service"].includes(w));
  const topic = TOPICS.map((t) => ({ t, n: t.on.filter((w) => about.has(w)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n)[0]?.t;
  if (topic) {
    const pool = of(topic.kind);
    const extra = topic.kind === "journal" && has("price", "apc") ? ["charge", "waivers"] : topic.kind === "journal" && has("submit", "status") ? ["submit", "status"] : topic.kind === "journal" && has("review", "time") ? ["review", "steps"] : topic.kind === "journal" && has("issn") ? ["issn", "pjsei"] : has("steps", "time", "publish") && !has("price") && (topic.kind === "patent" || topic.kind === "publishing") ? ["steps", "published"] : [];
    const found = search(pool, [...terms, ...plain.filter((w) => w !== topic.kind && w !== "publication" && w !== "publish"), ...extra]).filter((h) => h.strong > 0 || extra.length);
    const parts = [topic.say[l]];
    if (topic.kind === "patent" && has("time")) {
      parts.push(pool.filter((f) => f.fields.Time).map((f) => `• ${f.title}: ${f.fields.Time}`).join("\n"));
      return { text: parts.join("\n\n"), pages: [topic.page] };
    }
    if (has("price") && topic.kind !== "journal" && !terms.length) return { text: `${topic.say[l]}\n\n${quoteLine(l)}`, pages: [topic.page, "contact"] };
    if (found.length) parts.push(describe(found[0].f, l));
    else if (pool.length && topic.kind !== "journal" && !has("price")) parts.push(pool.filter((f) => !/^1\. /.test(f.text)).slice(0, 8).map((f) => `• ${f.title}`).join("\n"));
    if (topic.kind === "project" && found.length > 1) parts.push(found.slice(1, 4).map((h) => `• ${h.f.title}`).join("\n"));
    if (has("price") && topic.kind !== "journal") parts.push(quoteLine(l));
    return { text: parts.join("\n\n"), pages: [topic.page, ...(has("price") ? ["contact"] : [])] };
  }
  if (has("price", "buy")) return { text: quoteLine(l), pages: ["contact"] };
  if (has("company") || (has("service") && !terms.length)) {
    const pillars = of("company").filter((f) => f.ref === "about");
    return { text: `${{ en: "Prime Tech Group works in:", mr: "Prime Tech Group ची कामं:", hi: "Prime Tech Group के काम:" }[l]}\n${pillars.map((f) => `• ${f.title}`).join("\n")}`, pages: ["about", "online-services"] };
  }

  /* anything else the website mentions */
  const best = hits[0];
  if (best && best.share > 0.5 && (best.strong > 0 || hits.length <= 6)) {
    if (best.f.kind === "book" || best.f.kind === "paper") return bookAnswer(best.f, q);
    const others = hits.slice(1).filter((h) => h.strong > 0 && h.score > best.score * 0.6).slice(0, 3);
    return { text: [describe(best.f, l), others.map((h) => `• ${h.f.title}`).join("\n")].filter(Boolean).join("\n\n"), pages: [...new Set([best.f.ref, ...others.map((h) => h.f.ref)])].slice(0, 3) };
  }
  return {
    text: `${{ en: "I could not find that on our website. Ask about our books, journal, projects, IoT, patents or services, or talk to our team:", mr: "ही माहिती आमच्या website वर मिळाली नाही. पुस्तकं, journal, projects, IoT, patents किंवा services बद्दल विचारा, किंवा आमच्या team शी बोला:", hi: "यह जानकारी हमारी website पर नहीं मिली। पुस्तकें, journal, projects, IoT, patents या services के बारे में पूछें, या हमारी team से बात करें:" }[l]}\n${phones()}`,
    pages: ["contact"],
  };
}
