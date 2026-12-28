import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Eye, EyeOff, FileUp, Pencil, Plus, Search, Trash2, TriangleAlert, Upload } from "lucide-react";
import { adminFetch } from "../cms/api";
import { SECTIONS, SectionKey } from "../cms/publications";
import { tidyTitle } from "../lib/catalogue";
import { isbnProblem } from "../lib/isbn";
import { readPdf } from "./readPdf";
import { LibraryFile, fileProblems, useAdminData } from "./useAdminData";
import { Badge, Btn, Card, Modal, PageTitle, inputBase, useConfirm, useT } from "./ui";

const post = <T = any,>(url: string, body: unknown) => adminFetch<T>(url, { method: "POST", body: JSON.stringify(body) });
const KEYS = Object.keys(SECTIONS) as SectionKey[];
const MAX = 50 * 1024 * 1024;

const putFile = (url: string, file: File, type: string, onProgress: (p: number) => void) =>
  new Promise<void>((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("PUT", url);
    x.setRequestHeader("Content-Type", type);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status < 300 ? resolve() : reject(new Error("The upload failed. Please try again.")));
    x.onerror = () => reject(new Error("The upload stopped. Please check your internet connection."));
    x.send(file);
  });

const Library: React.FC<{ openPath?: string }> = ({ openPath }) => {
  const t = useT();
  const confirm = useConfirm();
  const { files, loadFiles, error: loadError } = useAdminData();
  const [section, setSection] = useState<SectionKey>("books");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<LibraryFile | "new" | null>(openPath === "new" ? "new" : null);
  const [error, setError] = useState("");
  const opened = useRef(false);

  // "Fix" on the dashboard opens that book directly
  useEffect(() => {
    if (opened.current || !openPath || !files) return;
    opened.current = true;
    const f = files.find((x) => x.path === openPath);
    if (f) {
      setSection(f.category as SectionKey);
      setForm(f);
    }
  }, [files, openPath]);

  const run = async (job: () => Promise<any>) => {
    setError("");
    try {
      await job();
      await loadFiles();
    } catch (e: any) {
      setError(e.message);
    }
  };
  const open = async (path: string) => {
    const tab = window.open("", "_blank"); // opened before the await so it is not blocked
    try {
      const { url } = await post("/api/admin/library/open", { path });
      if (tab) tab.location.href = url;
    } catch (e: any) {
      tab?.close();
      setError(e.message);
    }
  };
  const inSection = (files || []).filter((f) => f.category === section);
  const shown = inSection.filter((f) => `${f.title} ${Object.values(f.details || {}).join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()));

  return (
    <div>
      <PageTitle title="Publications" subtitle="Books, journal issues and papers shown on the website." right={<Btn variant="primary" onClick={() => setForm("new")}><Plus className="w-4 h-4" /> Add new</Btn>} />
      <div className="flex flex-wrap gap-2 mb-4">
        {KEYS.map((k) => (
          <button key={k} type="button" aria-pressed={section === k} onClick={() => setSection(k)} className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${section === k ? "bg-blue-700 text-white" : `${t.card} ${t.hover}`}`}>
            {SECTIONS[k].label} <span className="opacity-75">{(files || []).filter((f) => f.category === k).length}</span>
          </button>
        ))}
        <div className="relative w-full sm:w-64 sm:ml-auto">
          <Search className={`absolute left-3 top-3 w-4 h-4 ${t.muted}`} />
          <input aria-label="Search publications" className={`${inputBase} ${t.input} pl-9 !py-2.5`} placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      {(error || loadError) && <p role="alert" className="mb-3 text-sm font-semibold text-red-600">{error || loadError}</p>}

      <Card className="!p-0 overflow-hidden">
        {!files && !loadError && <p className={`p-6 text-sm ${t.muted}`}>Loading…</p>}
        {files && !shown.length && <p className={`p-10 text-center text-sm ${t.muted}`}>{query ? "Nothing matches your search." : "Nothing here yet. Press Add new to upload a PDF."}</p>}
        {shown.map((f) => {
          const problems = fileProblems(f, files!);
          const d = f.details || {};
          return (
            <div key={f.path} className={`flex flex-wrap items-center gap-3 px-5 py-4 border-b last:border-b-0 ${t.border}`}>
              <div className="min-w-0 flex-1 basis-64">
                <div className="font-semibold break-words">{tidyTitle(f.title)} {!f.published && <Badge>Hidden</Badge>}</div>
                <div className={`text-sm ${t.muted}`}>{[d.Type, d.Author || d.Authors, d.Price && `₹${d.Price.replace(/[₹\s]/g, "")}`, `${(f.size_bytes / 1048576).toFixed(1)} MB`].filter(Boolean).join(" · ")}</div>
                {problems.length > 0 && (
                  <div className={`mt-1 flex gap-1.5 text-sm ${t.dark ? "text-amber-300" : "text-amber-800"}`}><TriangleAlert className="w-4 h-4 mt-0.5 shrink-0" /> {problems.join(". ")}.</div>
                )}
              </div>
              <div className="flex gap-1.5">
                <Btn small onClick={() => setForm(f)}><Pencil className="w-4 h-4" /> Edit</Btn>
                {f.path.endsWith(".pdf") && (
                  <Btn small onClick={() => run(() => post("/api/admin/library/update", { path: f.path, published: !f.published }))} aria-label={f.published ? "Hide from website" : "Show on website"} title={f.published ? "Hide from website" : "Show on website"}>
                    {f.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Btn>
                )}
                <Btn small onClick={() => open(f.path)} aria-label="Open file" title="Open file"><ExternalLink className="w-4 h-4" /></Btn>
                <Btn
                  small
                  aria-label="Delete"
                  title="Delete"
                  onClick={async () => {
                    if (await confirm(`Delete "${f.title}" and its file permanently? To take it off the website only, use Hide.`, { confirmLabel: "Delete" })) run(() => post("/api/admin/library/delete", { path: f.path }));
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Btn>
              </div>
            </div>
          );
        })}
      </Card>
      {form && <PublicationForm key={form === "new" ? "new" : form.path} item={form === "new" ? null : form} section={section} onSection={setSection} onClose={() => setForm(null)} />}
    </div>
  );
};

const PublicationForm: React.FC<{ item: LibraryFile | null; section: SectionKey; onSection: (s: SectionKey) => void; onClose: () => void }> = ({ item, section, onSection, onClose }) => {
  const t = useT();
  const { files, loadFiles } = useAdminData();
  const { types, fields } = SECTIONS[section];
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState(item?.title || "");
  const [details, setDetails] = useState<Record<string, string>>(item?.details || {});
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [over, setOver] = useState(false);
  const busy = progress !== null;
  const type = details.Type && (types.includes(details.Type) || item) ? details.Type : types[0];

  const choose = async (f?: File | null) => {
    if (!f) return;
    setError("");
    if (!f.name.toLowerCase().endsWith(".pdf")) return setError("Please choose a PDF file.");
    if (f.size > MAX) return setError("The PDF must be under 50 MB.");
    setFile(f);
    if (!title) setTitle(tidyTitle(f.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ")));
    setNote("Reading the PDF…");
    try {
      const found = await readPdf(f);
      const usable = Object.entries(found).filter(([k]) => fields.includes(k));
      setDetails((d) => ({ ...Object.fromEntries(usable), ...Object.fromEntries(Object.entries(d).filter(([, v]) => v)) }));
      setNote(usable.length ? `Filled in from the PDF: ${usable.map(([k]) => k).join(", ")}. Please check.` : "");
    } catch {
      setNote("The PDF could not be read automatically. Please fill in the details.");
    }
  };

  const save = async () => {
    setError("");
    if (!title.trim()) return setError("Please enter a title.");
    if (!item && !file) return setError("Please choose a PDF file.");
    const data = { ...details, Type: type };
    setProgress(0);
    try {
      if (item) await post("/api/admin/library/update", { path: item.path, title, details: data });
      else {
        const meta = { fileName: file!.name, size: file!.size, category: section };
        const { path, uploadUrl, contentType } = await post("/api/admin/library/upload-url", meta);
        await putFile(uploadUrl, file!, contentType, setProgress);
        await post("/api/admin/library", { ...meta, path, title, details: data, published: true });
      }
      await loadFiles();
      onClose();
    } catch (e: any) {
      setError(e.message);
      setProgress(null);
    }
  };

  const [board, setBoard] = useState<string[]>([]);
  useEffect(() => {
    adminFetch("/api/admin/board").then((d) => setBoard(d.members.map((m: { name: string }) => m.name))).catch(() => {});
  }, []);

  const field = `${inputBase} ${t.input}`;
  const digits = (details.ISBN || "").replace(/\D/g, "");
  const isbnNote = fields.includes("ISBN") && digits
    ? isbnProblem(details.ISBN) || ((files || []).some((f) => f.path !== item?.path && (f.details?.ISBN || "").replace(/\D/g, "") === digits) ? "Another book already has this ISBN" : "")
    : "";

  return (
    <Modal
      wide
      title={item ? "Edit details" : "Add a publication"}
      onClose={busy ? () => {} : onClose}
      footer={
        <>
          <Btn onClick={onClose} disabled={busy}>Cancel</Btn>
          <Btn variant="primary" onClick={save} disabled={busy}><Upload className="w-4 h-4" /> {busy ? (item ? "Saving…" : `Uploading ${progress}%`) : item ? "Save" : "Publish on website"}</Btn>
        </>
      }
    >
      <div className="space-y-4">
        <datalist id="board-names">{board.map((n) => <option key={n} value={n} />)}</datalist>
        {!item && (
          <>
            <label
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); choose(e.dataTransfer.files[0]); }}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 border-dashed p-6 text-center cursor-pointer focus-within:ring-2 focus-within:ring-blue-500 ${over ? "border-blue-600 bg-blue-600/10" : t.border}`}
            >
              <FileUp className={`w-7 h-7 ${t.accent}`} />
              <span className="font-semibold break-all">{file ? `${file.name} (${(file.size / 1048576).toFixed(1)} MB)` : "Drop the PDF here, or click to choose"}</span>
              <span className={`text-sm ${t.muted}`}>{note || "Pages, ISBN and year are filled in from the PDF when they can be found."}</span>
              <input type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => choose(e.target.files?.[0])} />
            </label>
            <div>
              <span className="block text-sm font-semibold mb-1">Where does it belong?</span>
              <select aria-label="Section" className={field} value={section} onChange={(e) => onSection(e.target.value as SectionKey)}>
                {KEYS.map((k) => <option key={k} value={k}>{SECTIONS[k].label}</option>)}
              </select>
            </div>
          </>
        )}
        <label className="block"><span className="block text-sm font-semibold mb-1">Title</span><input className={field} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block"><span className="block text-sm font-semibold mb-1">Type</span>
            <select className={field} value={type} onChange={(e) => setDetails({ ...details, Type: e.target.value })}>
              {[...new Set([...types, type])].map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          {fields.map((k) => (
            <label key={k} className="block">
              <span className="block text-sm font-semibold mb-1">{k === "Price" ? "Price (₹)" : k}</span>
              <input className={field} list={k === "Editor" || k === "Reviewer" ? "board-names" : undefined} value={details[k] || ""} onChange={(e) => setDetails({ ...details, [k]: e.target.value })} />
              {k === "Reviewer" && section === "journals" && <span className={`block mt-1 text-sm ${t.muted}`}>Shown on the website. Leave empty to keep a blind review anonymous.</span>}
              {k === "ISBN" && isbnNote && <span className={`block mt-1 text-sm ${t.dark ? "text-amber-300" : "text-amber-800"}`}>{isbnNote}</span>}
            </label>
          ))}
        </div>
        <label className="block"><span className="block text-sm font-semibold mb-1">Description</span><textarea className={field} rows={4} value={details.Description || ""} onChange={(e) => setDetails({ ...details, Description: e.target.value })} /></label>
        {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
      </div>
    </Modal>
  );
};
export default Library;
