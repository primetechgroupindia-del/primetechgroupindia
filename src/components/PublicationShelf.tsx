import React, { useEffect, useState } from "react";
import { BookOpen, ExternalLink, X } from "lucide-react";
import { Credits } from "./EditorialBoard";
import { languageName, tidyTitle } from "../lib/catalogue";
import { SECTIONS, SectionKey } from "../cms/publications";

// PDF.js comes from cdnjs, so no extra npm package is needed.
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38";

/** Draws page 1 of a PDF as an image. Only the parts of the file that are needed are downloaded. */
const covers = new Map<string, Promise<string>>();
export function drawPdfCover(url: string, width: number): Promise<string> {
  const key = `${url}|${width}`;
  if (!covers.has(key)) {
    const job = render(url, width);
    job.catch(() => covers.delete(key)); // try again next time
    covers.set(key, job);
  }
  return covers.get(key)!;
}

async function render(url: string, width: number): Promise<string> {
  const lib: any = await import(/* @vite-ignore */ `${PDFJS}/pdf.min.mjs`);
  lib.GlobalWorkerOptions.workerSrc = `${PDFJS}/pdf.worker.min.mjs`;
  const task = lib.getDocument({ url, disableAutoFetch: true, disableStream: true });
  try {
    const page = await (await task.promise).getPage(1);
    const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    task.destroy();
  }
}

/** Book cover taken from the PDF. */
const PdfCover: React.FC<{ url: string; title: string }> = ({ url, title }) => {
  const [src, setSrc] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setSrc("");
    setFailed(false);
    drawPdfCover(url, 700)
      .then((img) => !cancelled && setSrc(img))
      .catch((e) => {
        if (cancelled) return;
        console.error("Could not draw the cover:", e);
        setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (src) return <img src={src} alt={`Cover of ${title}`} className="block w-full h-auto rounded-2xl border-2 border-amber-600/60 shadow-xl bg-white" />;
  return (
    <div className="aspect-[3/4] w-full rounded-2xl border-2 border-amber-600/60 bg-[#0B1E3B] text-white flex flex-col items-center justify-center gap-3 p-6 text-center">
      <BookOpen className="w-10 h-10 text-amber-400" />
      <span className="font-black break-words max-w-full">{title}</span>
      <span className="text-xs text-slate-300">{failed ? "Cover preview not available" : "Loading cover…"}</span>
    </div>
  );
};

interface Props {
  section: SectionKey;
  darkMode: boolean;
  /** true when shown inside another page section (no own background or padding) */
  embedded?: boolean;
}

/** Published PDFs of one section. */
export function useUploads(section: SectionKey) {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    fetch(`/api/publications?category=${section}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setItems(d.items))
      .catch((e) => console.error("Could not load publications:", e));
  }, [section]);
  return items;
}

/** Cover, details and reader of one uploaded PDF. */
export const UploadCard: React.FC<{ item: any; label: string; darkMode: boolean }> = ({ item, label, darkMode }) => {
  // The reader stays closed until the visitor asks for it.
  const [open, setOpen] = useState(false);
  const { id, title, details = {} as Record<string, string>, size_bytes } = item;
  const url = `/api/publications/${id}/pdf`;
  const { Type, Description, Editor, Reviewer, ...rest } = details;
  const card = darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900";
  const tile = darkMode ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200";

  return (
      <article className={`rounded-3xl border shadow-xl overflow-hidden ${card}`}>
        <div className="bg-[#0B1E3B] text-white px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
          <span className="bg-amber-400 text-slate-950 font-black px-3 py-1 rounded-full">{Type || label}</span>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 w-full max-w-sm mx-auto">
            <PdfCover url={url} title={title} />
          </div>

          <div className="lg:col-span-7 min-w-0 break-words space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black">{tidyTitle(title)}</h3>
            {Description ? <p className="text-sm leading-relaxed opacity-80 max-w-prose whitespace-pre-line">{String(Description)}</p> : null}
            <Credits editor={Editor} reviewer={Reviewer} />
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(rest).filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className={`rounded-xl border p-3 ${tile}`}>
                  <dt className="text-xs opacity-70">{k}</dt>
                  <dd className="text-sm font-bold">{k === "Price" ? `₹${String(v).replace(/[₹\s]/g, "")}` : k === "Language" ? languageName(String(v)) : String(v)}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 text-sm font-black hover:bg-amber-300">
                {open ? <X className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                {open ? "Close reader" : "Read here"}
              </button>
              <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-600">
                <ExternalLink className="w-4 h-4" />
                Open full screen ({(size_bytes / 1048576).toFixed(1)} MB)
              </a>
            </div>
          </div>

          {open && <iframe src={url} title={title} className="lg:col-span-12 w-full h-[80vh] rounded-xl border border-slate-400 bg-white" />}
        </div>
      </article>
  );
};

/** Uploaded PDFs of one section as a list of cards (Journal page). */
export const PublicationShelf: React.FC<{ section: SectionKey; darkMode: boolean }> = ({ section, darkMode }) => {
  const items = useUploads(section);
  if (!items.length) return null;
  return (
    <section className={`px-4 sm:px-6 lg:px-8 py-10 ${darkMode ? "bg-[#071326]" : "bg-[#F8FAFC]"}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        {items.map((item) => (
          <UploadCard key={item.id} item={item} label={SECTIONS[section].label} darkMode={darkMode} />
        ))}
      </div>
    </section>
  );
};
