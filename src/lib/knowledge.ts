/** Everything the website knows, as short facts. Prime AI answers only from these. */
import { COMPANY_INFO, CORE_PILLARS, IOT_SERVICES } from "../data/companyData";
import { AUTHOR_GUIDELINES_CHECKLIST, JOURNAL_METADATA, JOURNAL_TRACKS, PEER_REVIEW_STAGES, PUBLISHED_JOURNAL_PAPERS } from "../data/journalData";
import { CONSULTANCY_SERVICES, ONLINE_SERVICES } from "../data/onlineServicesData";
import { PATENT_SERVICES, PATENT_WORKFLOW_STEPS } from "../data/patentData";
import { ENGINEERING_PROJECTS } from "../data/projectsData";
import { PUBLISHED_BOOKS, PUBLISHING_SERVICES_LIST, PUBLISHING_STEPS } from "../data/publicationData";
import { AREAS, BoardMember } from "./board";
import { buildCatalogue, tidyTitle } from "./catalogue";

export type Kind = "company" | "book" | "publishing" | "paper" | "journal" | "board" | "iot" | "project" | "patent" | "service" | "document";

export interface Fact {
  /** What the assistant writes to link here: "book:upload-17" or a page id such as "patents" */
  ref: string;
  kind: Kind;
  title: string;
  /** Labelled details, e.g. { Author: "…", Price: "₹200" }. Empty values are left out. */
  fields: Record<string, string>;
  text: string;
}

export interface LiveData {
  /** Published rows of library_files, with their section in `category` */
  uploads: any[];
  board: BoardMember[];
}

const line = (v: unknown) => String(v ?? "").replace(/\s+/g, " ").trim();
const list = (v: unknown) => (Array.isArray(v) ? v.map(line).filter(Boolean).join(", ") : line(v));
const fields = (o: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, line(v)]).filter(([, v]) => v)) as Record<string, string>;
/** Descriptions that only repeat the title and authors say nothing new. */
const useful = (text: string, title: string) => (text.length > title.length + 60 ? text : "");

export function buildFacts({ uploads, board }: LiveData): Fact[] {
  const facts: Fact[] = [];
  const add = (ref: string, kind: Kind, title: string, f: Record<string, unknown>, text: unknown = "") =>
    title && facts.push({ ref, kind, title: line(title), fields: fields(f), text: line(text) });

  add("contact", "company", COMPANY_INFO.name, {
    Tagline: COMPANY_INFO.tagline,
    Phone: COMPANY_INFO.contacts?.map((c) => `${c.name} ${c.phone}`).join(", "),
    Email: COMPANY_INFO.email,
    Office: COMPANY_INFO.headOffice,
  });
  CORE_PILLARS.forEach((p) => add("about", "company", p.title, {}, p.desc));

  const builtIn = new Map(PUBLISHED_BOOKS.map((b) => [b.id, b]));
  buildCatalogue(uploads.filter((u) => u.category === "books")).forEach((b) => {
    const own = builtIn.get(b.id);
    const d = b.upload?.details || {};
    add(
      `book:${b.id}`,
      "book",
      b.title,
      {
        Author: b.author,
        Editor: d.Editor,
        Reviewer: d.Reviewer,
        Price: b.price ? `₹${b.price}` : "",
        ISBN: b.isbn,
        Pages: b.pages.replace(/\s*pages?/i, ""),
        Year: b.year,
        Edition: d.Edition ? line(d.Edition).replace(/^0+(?=\d)/, "") : own?.edition,
        Language: b.language,
        Category: b.type,
        Course: own ? [own.universityOrBoard, own.scheme, own.targetAudience].map(line).filter(Boolean).join("; ") : "",
        Syllabus: own?.syllabus?.flatMap((s) => s.chapters.map((c) => c.title)).join("; "),
      },
      own ? own.description : useful(line(d.Description), b.title)
    );
  });
  PUBLISHING_SERVICES_LIST.forEach((s) => add("publication", "publishing", s.title, { Includes: list(s.deliverables) }, s.desc));
  add("publication", "publishing", "How a book is published", {}, PUBLISHING_STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join(" "));

  const j = JOURNAL_METADATA;
  add("pjsei-journal", "journal", `${j.name} (${j.shortName})`, {
    Publisher: j.publisher,
    ISSN: j.issnStatus,
    DOI: j.doiStatus,
    Frequency: j.frequency,
    Review: j.reviewProcess,
    Access: j.accessType,
    "Current issue": `${j.currentIssue?.volume}, ${j.currentIssue?.issue}. ${j.currentIssue?.status}`,
    "First decision": j.callForPapers?.firstDecision,
  }, j.tagline);
  add("pjsei-journal", "journal", "Journal publication charge (APC) and waivers", {}, [j.apcInfo?.inauguralOffer, j.apcInfo?.standardInfo, j.apcInfo?.waivers].filter(Boolean).join(" "));
  add("pjsei-journal", "journal", "Subjects the journal accepts", {}, JOURNAL_TRACKS.map((t) => t.label).join("; "));
  add("pjsei-journal", "journal", "How to submit a paper and check its status", {}, "Download the Word or LaTeX template on the Journal page and submit the paper online. You get a tracking ID that starts with PJSEI. Enter it under Track Manuscript Status to see the progress.");
  add("pjsei-journal", "journal", "Peer review steps and time", {}, PEER_REVIEW_STAGES.map((s, i) => `${i + 1}. ${s.title} (${s.duration})`).join("; "));
  AUTHOR_GUIDELINES_CHECKLIST.forEach((g) => add("pjsei-journal", "journal", g.heading, {}, g.rule));

  PUBLISHED_JOURNAL_PAPERS.forEach((p) => add("pjsei-journal", "paper", p.title, { Authors: list(p.authors), Volume: p.volume, Issue: p.issue, Year: p.year, DOI: p.doi }, p.abstract));
  uploads.filter((u) => u.category !== "books").forEach((u) => {
    const { Type, Description, ...d } = u.details || {};
    // "Vijaykumar1" carries the number of an affiliation footnote
    const Authors = line(d.Authors).replace(/(\p{L})\d+/gu, "$1");
    add(u.category === "other" ? "publication" : "pjsei-journal", u.category === "other" ? "document" : "paper", tidyTitle(line(u.title)), { ...d, Authors, Type }, line(Description).slice(0, 1500));
  });

  board.forEach((m) =>
    add(m.area === "books" ? "publication" : "pjsei-journal", "board", m.name, {
      Role: m.role,
      For: AREAS[m.area],
      Designation: m.designation,
      Institution: m.institution,
      Country: m.country,
      "Areas of work": m.expertise,
    }, m.bio.slice(0, 600))
  );

  IOT_SERVICES.forEach((s) => add("iot", "iot", s.title, { Technology: list(s.tech) }, s.desc));
  ENGINEERING_PROJECTS.forEach((p) => add("projects", "project", p.title, { Field: p.domain, Level: p.level, Technology: list(p.technologies), Features: list(p.features) }, p.description));
  PATENT_SERVICES.forEach((s) => add("patents", "patent", s.title, { Time: s.timeline, Includes: list(s.deliverables) }, s.description));
  add("patents", "patent", "Steps of a patent", {}, PATENT_WORKFLOW_STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join(" "));
  ONLINE_SERVICES.forEach((s) => add("online-services", "service", s.title, { Includes: list(s.deliverables) }, s.description));
  CONSULTANCY_SERVICES.forEach((s) => add("online-services", "service", s.title, {}, s.desc));
  return facts;
}

/** The facts as plain text for the AI model. */
export const factsText = (facts: Fact[]) =>
  facts.map((f) => `[${f.ref}] (${f.kind}) ${f.title}${Object.entries(f.fields).map(([k, v]) => ` | ${k}: ${v}`).join("")}${f.text ? ` | ${f.text}` : ""}`).join("\n");
