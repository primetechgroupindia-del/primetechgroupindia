import React, { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, Check, Search, Share2, ShoppingBag, X } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { CatalogueBook, matchesBook, relatedBooks } from "../lib/catalogue";
import { BookCoverVisual } from "./BookCoverVisual";
import { drawPdfCover } from "./PublicationShelf";

const COLORS = ["#123B6D", "#7A2E1D", "#14532D", "#4A2368", "#8A5A00", "#0F4C5C"];

/** Runs a state change so that cards glide to their new place, where the browser supports it. */
const glide = (change: () => void) => {
  const doc = document as any;
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
  doc.startViewTransition(() => flushSync(change));
};

/** Small 3D book: the real first page of the PDF, drawn only when it scrolls near. */
const Cover: React.FC<{ book: CatalogueBook }> = ({ book }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [src, setSrc] = useState("");
  useEffect(() => {
    if (!book.pdf || !ref.current || (navigator as any).connection?.saveData) return;
    let gone = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        drawPdfCover(book.pdf!, 420)
          .then((img) => !gone && setSrc(img))
          .catch(() => {
            /* the title stays as the cover */
          });
      },
      { rootMargin: "200px" }
    );
    io.observe(ref.current);
    return () => {
      gone = true;
      io.disconnect();
    };
  }, [book.pdf]);

  return (
    <span ref={ref} className="book3d block w-28 shrink-0">
      <span className="book3d-body block" style={{ "--cover": COLORS[book.order % COLORS.length] } as React.CSSProperties}>
        <span className="book3d-pages" aria-hidden="true" />
        <span className="book3d-cover block text-white">
          {book.upload ? (
            <span className="block p-3 text-xs font-bold leading-snug line-clamp-6">{book.title}</span>
          ) : (
            <span aria-hidden="true" inert className="absolute top-0 left-0 w-[384px] origin-top-left scale-[0.2917]">
              <BookCoverVisual bookId={book.id} coverOnly />
            </span>
          )}
          {src && <img src={src} alt="" className="book3d-image" />}
        </span>
      </span>
    </span>
  );
};

const BookCard: React.FC<{ book: CatalogueBook; onOpen: (id: string) => void }> = ({ book, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(book.id)}
    style={{ viewTransitionName: `book-${book.id}` } as React.CSSProperties}
    className="book-card group w-full h-full flex gap-5 text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
  >
    <Cover book={book} />
    <span className="min-w-0 flex flex-col">
      <span className="text-sm font-medium text-blue-700 dark:text-blue-300">{book.type}</span>
      <span className="mt-1 text-lg font-bold leading-snug line-clamp-3 text-[#0B1E3B] dark:text-white group-hover:underline underline-offset-4">{book.title}</span>
      <span className="mt-1.5 text-sm line-clamp-2 text-slate-600 dark:text-slate-400">{book.author}</span>
      <span className="mt-auto pt-3 text-sm text-slate-600 dark:text-slate-400">
        {book.price !== null && <b className="text-base text-[#0B1E3B] dark:text-white">₹{book.price}</b>}
        {[book.pages && `${book.pages} pages`, book.year].filter(Boolean).map((x) => (
          <span key={x as string} className="ml-3 first:ml-0">{x}</span>
        ))}
      </span>
    </span>
  </button>
);

const SORTS = {
  new: { label: "Newest first", fn: (a: CatalogueBook, b: CatalogueBook) => b.order - a.order },
  title: { label: "Title A to Z", fn: (a: CatalogueBook, b: CatalogueBook) => a.title.localeCompare(b.title) },
  price: { label: "Price, low to high", fn: (a: CatalogueBook, b: CatalogueBook) => (a.price ?? 1e9) - (b.price ?? 1e9) },
};

export const BookCatalogue: React.FC<{ books: CatalogueBook[]; onOpen: (id: string) => void; onPublish: () => void }> = ({ books, onOpen, onPublish }) => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState<keyof typeof SORTS>("new");

  const found = useMemo(() => books.filter((b) => matchesBook(b, query)), [books, query]);
  const types = useMemo(() => [...new Set(books.map((b) => b.type))].map((t) => ({ t, n: found.filter((b) => b.type === t).length })), [books, found]);
  const shown = found.filter((b) => !type || b.type === type).sort(SORTS[sort].fn);

  const chip = (active: boolean) =>
    `rounded-lg px-3.5 py-2 text-sm font-semibold border transition-colors ${
      active
        ? "bg-[#0B1E3B] border-[#0B1E3B] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-slate-950"
        : "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0B1E3B] dark:hover:border-slate-400"
    }`;

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
          <input
            type="search"
            aria-label="Search books"
            placeholder="Search by title, author, subject or ISBN"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white pl-12 pr-4 py-3 text-base"
          />
        </div>
        <select
          aria-label="Sort books"
          value={sort}
          onChange={(e) => glide(() => setSort(e.target.value as keyof typeof SORTS))}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 text-base"
        >
          {Object.entries(SORTS).map(([k, s]) => (
            <option key={k} value={k}>{s.label}</option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Book type">
        <button type="button" aria-pressed={!type} onClick={() => glide(() => setType(""))} className={chip(!type)}>
          All {found.length}
        </button>
        {types.map(({ t, n }) => (
          <button key={t} type="button" aria-pressed={type === t} disabled={!n} onClick={() => glide(() => setType(type === t ? "" : t))} className={chip(type === t)}>
            {t} {n}
          </button>
        ))}
      </div>

      {shown.length ? (
        <ul className="mt-7 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {shown.map((b) => (
            <li key={b.id}>
              <BookCard book={b} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-7 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p className="font-bold text-lg text-[#0B1E3B] dark:text-white">No book matches “{query}”</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">Try one word from the title, or the author's surname.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => { setQuery(""); setType(""); }} className={`${chip(false)} inline-flex items-center gap-2`}>
              <X className="w-4 h-4" /> Clear search
            </button>
            <button type="button" onClick={onPublish} className={chip(true)}>Publish your own book</button>
          </div>
        </div>
      )}
    </div>
  );
};

/** Frame around one open book: back, order, share and similar books. */
export const BookDetailFrame: React.FC<{
  book: CatalogueBook;
  books: CatalogueBook[];
  onOpen: (id: string) => void;
  onBack: () => void;
  onOrder: () => void;
  children: React.ReactNode;
}> = ({ book, books, onOpen, onBack, onOrder, children }) => {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const data = { title: book.title, text: `${book.title}, ${book.author}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };
  const ask = `Hello PrimeTech Publication, I would like to order "${book.title}"${book.isbn ? ` (ISBN ${book.isbn})` : ""}.`;
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4">
          <ArrowLeft className="w-4 h-4" /> All books
        </button>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-4 py-2.5 font-semibold text-sm">
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />} {copied ? "Link copied" : "Share"}
          </button>
          <a href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(ask)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 font-semibold text-sm">
            Order on WhatsApp
          </a>
          <button type="button" onClick={onOrder} className="inline-flex items-center gap-2 rounded-lg bg-[#0B1E3B] hover:bg-blue-900 dark:bg-blue-700 text-white px-4 py-2.5 font-semibold text-sm">
            <ShoppingBag className="w-4 h-4" /> Order by form
          </button>
        </div>
      </div>
      {children}
      <div>
        <h2 className="text-2xl font-bold text-[#0B1E3B] dark:text-white">Similar books</h2>
        <ul className="mt-5 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {relatedBooks(book, books).map((b) => (
            <li key={b.id}><BookCard book={b} onOpen={onOpen} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
};
