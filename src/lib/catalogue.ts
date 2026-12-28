import { PUBLISHED_BOOKS } from "../data/publicationData";

export interface CatalogueBook {
  /** "upload-17" or the id of a built-in book; used in the page address */
  id: string;
  title: string;
  author: string;
  type: string;
  year: string;
  pages: string;
  isbn: string;
  language: string;
  price: number | null;
  pdf?: string;
  /** larger = newer */
  order: number;
  upload?: any;
}

/** Tidies titles typed in capitals and removes author names typed into the title. */
export const tidyTitle = (s: string) => {
  const t = s.replace(/\sAUTHORS?\s.*$/i, "").replace(/\s+/g, " ").trim();
  if (t !== t.toUpperCase()) return t;
  const small = /^(And|Of|In|The|For|To|With|A|An|On)$/;
  return t
    .toLowerCase()
    .replace(/(^|[\s(:-])([a-z])/g, (_, a, b) => a + b.toUpperCase())
    .split(" ")
    .map((w, i, all) => (i > 0 && !all[i - 1].endsWith(":") && small.test(w) ? w.toLowerCase() : w))
    .join(" ");
};
const num = (v: unknown) => {
  const m = String(v ?? "").replace(/,/g, "").match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
};
const clean = (v: unknown) => String(v ?? "").replace(/\s+/g, " ").trim();
const LANGUAGES: Record<string, string> = { eng: "English", ene: "English", en: "English", mar: "Marathi", hin: "Hindi" };

export const languageName = (v: string) => LANGUAGES[v.trim().toLowerCase()] || v;

export function buildCatalogue(uploads: any[]): CatalogueBook[] {
  const seen = new Set<string>();
  const fromAdmin = uploads
    .map((u): CatalogueBook => {
      const d = u.details || {};
      const language = clean(d.Language);
      return {
        id: `upload-${u.id}`,
        title: tidyTitle(clean(u.title)),
        author: clean(d.Author),
        type: clean(d.Type) || "Books",
        year: clean(d.Year),
        pages: clean(d.Pages),
        isbn: clean(d.ISBN),
        language: languageName(language),
        price: num(d.Price),
        pdf: `/api/publications/${u.id}/pdf`,
        order: 1000 + Number(u.id),
        upload: u,
      };
    })
    .filter((b) => !b.isbn || (!seen.has(b.isbn) && !!seen.add(b.isbn)));
  const builtIn = PUBLISHED_BOOKS.map(
    (b, i): CatalogueBook => ({
      id: b.id,
      title: b.title,
      author: b.authors.map((a) => a.name).join(", "),
      type: "University Textbooks",
      year: b.editionDate?.match(/20\d\d/)?.[0] || "",
      pages: clean(b.pages),
      isbn: b.isbn,
      language: clean(b.language).split("(")[0].trim(),
      price: num(b.price),
      order: 100 - i,
    })
  );
  return [...fromAdmin, ...builtIn];
}

/** Every word must match somewhere, so "ai gite" finds the AI book by Dr. Gite. */
export const matchesBook = (b: CatalogueBook, query: string) => {
  const hay = `${b.title} ${b.author} ${clean(b.upload?.details?.Editor)} ${clean(b.upload?.details?.Reviewer)} ${b.type} ${b.isbn} ${b.isbn.replace(/\D/g, "")} ${b.year} ${b.language}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};

/** Same category first, then shared authors, then newest. */
export const relatedBooks = (book: CatalogueBook, all: CatalogueBook[]) => {
  const words = (s: string) => new Set(s.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 4));
  const author = words(book.author);
  const title = words(book.title);
  const shared = (a: Set<string>, s: string) => [...words(s)].filter((w) => a.has(w)).length;
  return all
    .filter((b) => b.id !== book.id)
    .map((b) => ({ b, n: shared(author, b.author) * 2 + shared(title, b.title) * 2 + (b.type === book.type ? 1 : 0) }))
    .sort((x, y) => y.n - x.n || y.b.order - x.b.order)
    .slice(0, 3)
    .map((x) => x.b);
};
