/**
 * Registry of every editable data set of the website.
 *
 * The original data files stay untouched. When the Super Admin changes a
 * collection, the saved value is applied IN PLACE onto the same array/object
 * the components already import – so no component needs to change.
 */
import { deepClone } from "./utils";
import {
  PUBLISHED_BOOKS,
  PUBLISHING_SERVICES_LIST,
  PUBLISHING_STEPS,
} from "../data/publicationData";
import {
  JOURNAL_METADATA,
  JOURNAL_TRACKS,
  EDITORIAL_BOARD_MEMBERS,
  PUBLISHED_JOURNAL_PAPERS,
  PEER_REVIEW_STAGES,
  AUTHOR_GUIDELINES_CHECKLIST,
} from "../data/journalData";
import { COMPANY_INFO, IOT_SERVICES, CORE_PILLARS } from "../data/companyData";
import { ENGINEERING_PROJECTS } from "../data/projectsData";
import { PATENT_SERVICES, PATENT_WORKFLOW_STEPS } from "../data/patentData";
import { ONLINE_SERVICES, CONSULTANCY_SERVICES } from "../data/onlineServicesData";
import { GALLERY_ITEMS, BLOG_POSTS, TESTIMONIALS } from "../data/galleryAndBlogData";

export interface CollectionDef {
  key: string;
  label: string;
  group: string;
  description: string;
  kind: "array" | "object";
  ref: any;
  /** blank item used by "Add new" (inferred from existing items when omitted) */
  template?: any;
  /** shown on the site? (false = data exists but no page renders it yet) */
  notShown?: boolean;
}

const D = (
  key: string,
  label: string,
  group: string,
  description: string,
  ref: any,
  extra: Partial<CollectionDef> = {}
): CollectionDef => ({
  key,
  label,
  group,
  description,
  kind: Array.isArray(ref) ? "array" : "object",
  ref,
  ...extra,
});

export const COLLECTIONS: CollectionDef[] = [
  D("company", "Company Info, Contacts & Stats", "General", "Name, tagline, phones, e-mail, address, map and homepage statistics.", COMPANY_INFO),
  D("pillars", "About – Core Pillars", "General", "The pillar cards on the About page.", CORE_PILLARS),

  D("books", "Published Books", "Publication", "Books shown on the PrimeTech Publication page.", PUBLISHED_BOOKS),
  D("publishing-services", "Publishing Services", "Publication", "Service cards on the Publication page.", PUBLISHING_SERVICES_LIST),
  D("publishing-steps", "Publishing Process Steps", "Publication", "Step-by-step publishing process.", PUBLISHING_STEPS),

  D("journal-meta", "Journal Details (PJSEI)", "Journal", "Journal name, ISSN status, scope and metadata.", JOURNAL_METADATA),
  D("journal-tracks", "Journal Research Tracks", "Journal", "Subject tracks of the journal.", JOURNAL_TRACKS),
  D("journal-papers", "Published Journal Papers", "Journal", "Add papers once an issue is published.", PUBLISHED_JOURNAL_PAPERS, {
    template: {
      id: "paper-new",
      title: "",
      authors: [""],
      affiliations: [""],
      abstract: "",
      keywords: [""],
      track: "Artificial Intelligence & Data Science",
      volume: "1",
      issue: "1",
      year: new Date().getFullYear(),
      pages: "",
      doi: "",
      pdfUrl: "",
      citationsCount: 0,
      viewsCount: 0,
      downloadsCount: 0,
      receivedDate: "",
      acceptedDate: "",
      publishedDate: "",
      openAccess: true,
      correspondingAuthorEmail: "",
    },
  }),
  D("journal-board", "Editorial Board Members", "Journal", "Editors, advisory and reviewer board.", EDITORIAL_BOARD_MEMBERS, {
    template: {
      id: "member-new",
      name: "",
      role: "Associate Editor",
      designation: "",
      institution: "",
      department: "",
      country: "India",
      specialization: [""],
      avatarUrl: "",
      orcid: "",
      email: "",
    },
  }),
  D("journal-review", "Peer Review Stages", "Journal", "Stages of the double-blind review.", PEER_REVIEW_STAGES),
  D("journal-guidelines", "Author Guidelines", "Journal", "Checklist for authors.", AUTHOR_GUIDELINES_CHECKLIST),

  D("iot-services", "Prime IoT Services", "Services", "Cards on the Prime IoT page.", IOT_SERVICES),
  D("projects", "Engineering Projects", "Services", "Project catalogue.", ENGINEERING_PROJECTS),
  D("patent-services", "Patent & IP Services", "Services", "Patent / trademark / copyright services.", PATENT_SERVICES),
  D("patent-steps", "Patent Workflow Steps", "Services", "Steps shown on the Patent page.", PATENT_WORKFLOW_STEPS),
  D("online-services", "Online Services", "Services", "Online service catalogue.", ONLINE_SERVICES),
  D("consultancy", "Consultancy Services", "Services", "Consultancy cards on the Online Services page.", CONSULTANCY_SERVICES),

  D("gallery", "Gallery Items", "Extra (not on site yet)", "Gallery component exists but is not placed on a page.", GALLERY_ITEMS, { notShown: true }),
  D("blog", "Blog Posts", "Extra (not on site yet)", "Blog component exists but is not placed on a page.", BLOG_POSTS, { notShown: true }),
  D("testimonials", "Testimonials", "Extra (not on site yet)", "Testimonials component exists but is not placed on a page.", TESTIMONIALS, { notShown: true }),
];

/** Snapshot of the factory data, taken once at start-up (for "Reset to default"). */
const DEFAULTS: Record<string, any> = Object.fromEntries(COLLECTIONS.map((c) => [c.key, deepClone(c.ref)]));

export const getDefault = (key: string) => deepClone(DEFAULTS[key]);
export const getCurrent = (key: string) => deepClone(COLLECTIONS.find((c) => c.key === key)?.ref);
export const getDef = (key: string) => COLLECTIONS.find((c) => c.key === key);

const replaceInPlace = (target: any, value: any) => {
  if (Array.isArray(target) && Array.isArray(value)) {
    target.splice(0, target.length, ...deepClone(value));
  } else if (target && value && typeof target === "object" && typeof value === "object") {
    Object.keys(target).forEach((k) => delete target[k]);
    Object.assign(target, deepClone(value));
  }
};

/** Apply saved collection overrides (and restore defaults for keys without one). */
export function applyCollections(collections: Record<string, any>) {
  COLLECTIONS.forEach((c) => {
    const saved = collections?.[c.key];
    const next = saved !== undefined && saved !== null ? saved : DEFAULTS[c.key];
    if (c.kind === "array" && !Array.isArray(next)) return;
    if (c.kind === "object" && (typeof next !== "object" || Array.isArray(next))) return;
    replaceInPlace(c.ref, next);
  });
}

/** Infer a blank item from existing items (union of keys). */
export function inferTemplate(items: any[]): any {
  const blank = (v: any): any => {
    if (Array.isArray(v)) return [];
    if (typeof v === "number") return 0;
    if (typeof v === "boolean") return false;
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
    return "";
  };
  const merged: Record<string, any> = {};
  items.forEach((it) => {
    if (it && typeof it === "object") {
      Object.entries(it).forEach(([k, v]) => {
        if (!(k in merged) || (Array.isArray(merged[k]) && merged[k].length === 0 && Array.isArray(v) && v.length)) merged[k] = v;
      });
    }
  });
  if (items.length && typeof items[0] !== "object") return "";
  return blank(merged);
}
