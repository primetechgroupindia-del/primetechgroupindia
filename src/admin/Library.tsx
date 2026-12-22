import React, { useEffect, useState } from "react";
import { Trash2, ExternalLink, Upload } from "lucide-react";
import { adminFetch } from "../cms/api";
import { SECTIONS, SectionKey } from "../cms/publications";
import { Btn, Card, PageTitle, inputBase, useConfirm, useT } from "./ui";

const post = <T = any,>(url: string, body: unknown) => adminFetch<T>(url, { method: "POST", body: JSON.stringify(body) });

const Library: React.FC<{ section: SectionKey }> = ({ section }) => {
  const t = useT();
  const confirm = useConfirm();
  const { label, types, fields } = SECTIONS[section];
  const blank = { Type: types[0] } as Record<string, string>;
  const [files, setFiles] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState(blank);
  const [editing, setEditing] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = React.useRef<HTMLInputElement>(null);

  const load = () => adminFetch("/api/admin/library").then((d) => setFiles(d.files.filter((f: any) => f.category === section))).catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setFile(null);
    setTitle("");
    setDetails(blank);
    setEditing("");
    if (input.current) input.current.value = "";
  };

  const save = async () => {
    setError("");
    if (!title.trim()) return setError("Enter a title.");
    if (!editing && !file?.name.toLowerCase().endsWith(".pdf")) return setError("Choose a PDF file.");
    setBusy(true);
    try {
      if (editing) await post("/api/admin/library/update", { path: editing, title, details });
      else {
        const meta = { fileName: file!.name, size: file!.size, category: section };
        const { path, uploadUrl, contentType } = await post("/api/admin/library/upload-url", meta);
        const res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: file });
        if (!res.ok) throw new Error(`Upload failed: ${await res.text()}`);
        await post("/api/admin/library", { ...meta, path, title, details, published: true });
      }
      reset();
    } catch (e: any) {
      setError(e.message);
    }
    setBusy(false);
    load();
  };

  const toggle = async (f: any) => {
    await post("/api/admin/library/update", { path: f.path, published: !f.published }).catch((e) => setError(e.message));
    load();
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

  const remove = async (f: any) => {
    if (!(await confirm(`Delete "${f.title}" permanently?`, { confirmLabel: "Delete" }))) return;
    await post("/api/admin/library/delete", { path: f.path }).catch((e) => setError(e.message));
    load();
  };

  const field = `${inputBase} ${t.input}`;
  const set = (k: string, v: string) => setDetails((d) => ({ ...d, [k]: v }));

  return (
    <div>
      <PageTitle title={label} subtitle="Choose the type, fill in the details and upload a PDF (up to 50 MB). It appears on the website right away." />
      <Card className="space-y-3 mb-4">
        <select aria-label="Publication type" className={field} value={details.Type} onChange={(e) => set("Type", e.target.value)}>
          {types.map((x) => <option key={x}>{x}</option>)}
        </select>
        <input className={field} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="grid sm:grid-cols-2 gap-3">
          {fields.map((k) => <input key={k} className={field} placeholder={k} value={details[k] || ""} onChange={(e) => set(k, e.target.value)} />)}
        </div>
        <textarea className={field} rows={4} placeholder="Description / abstract" value={details.Description || ""} onChange={(e) => set("Description", e.target.value)} />
        <input ref={input} className={field} type="file" accept=".pdf" hidden={!!editing} onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <div className="flex gap-2">
          <Btn variant="primary" disabled={busy} onClick={save}>
            <Upload className="w-4 h-4" /> {busy ? "Saving…" : editing ? "Save details" : "Upload and publish"}
          </Btn>
          {editing && <Btn onClick={reset}>Cancel</Btn>}
        </div>
        {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      </Card>
      {files.map((f) => (
        <Card key={f.path} className="flex flex-wrap items-center gap-2 mb-2">
          <div className="min-w-0 flex-1">
            <div className="font-bold break-words">{f.title}</div>
            <div className={`text-xs ${t.muted}`}>{f.details?.Type || "No type"} · {(f.size_bytes / 1048576).toFixed(1)} MB · {f.published ? "On website" : "Hidden"}</div>
          </div>
          {f.path.endsWith(".pdf") && <Btn small onClick={() => toggle(f)}>{f.published ? "Hide" : "Show on website"}</Btn>}
          <Btn small onClick={() => { setEditing(f.path); setTitle(f.title); setDetails({ ...blank, ...f.details }); window.scrollTo(0, 0); }}>Edit</Btn>
          <Btn small onClick={() => open(f.path)} aria-label="Open"><ExternalLink className="w-4 h-4" /></Btn>
          <Btn small variant="danger" onClick={() => remove(f)} aria-label="Delete"><Trash2 className="w-4 h-4" /></Btn>
        </Card>
      ))}
    </div>
  );
};

export default Library;
