import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PUBLISHED_BOOKS } from "../data/publicationData";
import { drawPdfCover, useUploads } from "./PublicationShelf";

const COLORS = ["#123B6D", "#7A2E1D", "#14532D", "#4A2368", "#8A5A00", "#0F4C5C"];
const tidy = (s: string) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s(:-])([a-z])/g, (_, a, b) => a + b.toUpperCase()) : t;
};

interface Book {
  key: string;
  title: string;
  author: string;
  pdf?: string;
}

const Book3D: React.FC<{ book: Book; color: string; draw: boolean; onOpen: () => void }> = ({ book, color, draw, onOpen }) => {
  const [cover, setCover] = useState("");
  useEffect(() => {
    if (!draw || !book.pdf) return;
    let gone = false;
    drawPdfCover(book.pdf, 420)
      .then((src) => !gone && setCover(src))
      .catch(() => {
        /* the printed title below stays as the cover */
      });
    return () => {
      gone = true;
    };
  }, [draw, book.pdf]);

  return (
    <button type="button" onClick={onOpen} className="book3d group block w-44 sm:w-48 text-left">
      <span className="book3d-body block" style={{ "--cover": color } as React.CSSProperties}>
        <span className="book3d-pages" aria-hidden="true" />
        <span className="book3d-cover flex flex-col justify-between p-4 text-white">
          <span className="text-base font-bold leading-snug line-clamp-6">{book.title}</span>
          <span className="text-xs text-white/80">PrimeTech Publication</span>
          {cover && <img src={cover} alt="" className="book3d-image" />}
        </span>
      </span>
      <span className="mt-6 text-sm font-semibold leading-snug line-clamp-2 text-[#0B1E3B] dark:text-white group-hover:underline underline-offset-4">{book.title}</span>
      <span className="mt-1 text-sm line-clamp-1 text-slate-600 dark:text-slate-400">{book.author}</span>
    </button>
  );
};

/** Newest books from the admin library, with the first page of each PDF as its real cover. */
export const BookShelf3D: React.FC<{ onNavigate: (id: string) => void }> = ({ onNavigate }) => {
  const uploads = useUploads("books");
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if ((navigator as any).connection?.saveData) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "150px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const books = useMemo<Book[]>(() => {
    const seen = new Set<string>();
    const fresh = uploads
      .map((u: any) => ({ key: String(u.id), title: tidy(u.title.replace(/\sAUTHORS?\s.*$/i, "")), author: tidy(u.details?.Author || ""), isbn: (u.details?.ISBN || u.title).trim(), pdf: `/api/publications/${u.id}/pdf` }))
      .filter((b) => !seen.has(b.isbn) && seen.add(b.isbn))
      .slice(0, 8);
    return fresh.length ? fresh : PUBLISHED_BOOKS.map((b) => ({ key: b.id, title: b.title, author: b.authors.map((a) => a.name).join(", ") }));
  }, [uploads]);

  return (
    <section ref={ref} className="py-14 lg:py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight text-[#0B1E3B] dark:text-white">New from PrimeTech Publication</h2>
        <button type="button" onClick={() => onNavigate("publication")} className="inline-flex items-center gap-2 font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4">
          See all books <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <ul className="book-row mt-8 flex gap-9 overflow-x-auto snap-x pt-3 pb-6 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {books.map((b, i) => (
          <li key={b.key} className="snap-center shrink-0">
            <Book3D book={b} color={COLORS[i % COLORS.length]} draw={near} onOpen={() => onNavigate("publication")} />
          </li>
        ))}
      </ul>
    </section>
  );
};
