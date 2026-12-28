import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Camera, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { adminFetch } from "../cms/api";
import { Avatar } from "../components/EditorialBoard";
import { AREAS, Area, BoardMember, ROLES } from "../lib/board";
import { PhotoCrop } from "./PhotoCrop";
import { Submission, useAdminData } from "./useAdminData";
import { Badge, Btn, Card, Modal, PageTitle, inputBase, useConfirm, useT } from "./ui";

interface Member extends BoardMember {
  email: string;
  photo_path: string | null;
  published: boolean;
}
type Draft = Omit<Member, "id"> & { id?: number };
const EMPTY: Draft = { name: "", role: "Reviewer", area: "journal", designation: "", institution: "", country: "India", expertise: "", bio: "", orcid: "", profile_url: "", email: "", photo: null, photo_path: null, published: true };
const post = (url: string, body: unknown) => adminFetch(url, { method: "POST", body: JSON.stringify(body) });

/** Fills a new profile from a reviewer application in the inbox. */
const fromApplication = (s: Submission): Draft => {
  const link = s.details.orcid || "";
  const orcid = link.match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/)?.[0] || "";
  return { ...EMPTY, name: s.name, email: s.email, expertise: s.service, institution: s.details.institution || "", orcid, profile_url: !orcid && /^https?:\/\//i.test(link) ? link : "" };
};

export const Board: React.FC<{ applicationId?: string }> = ({ applicationId }) => {
  const t = useT();
  const confirm = useConfirm();
  const { inbox } = useAdminData();
  const [members, setMembers] = useState<Member[] | null>(null);
  const [filter, setFilter] = useState<"all" | "journal" | "books">("all");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const used = useRef(false);

  const load = useCallback(async () => {
    const d = await adminFetch("/api/admin/board");
    setMembers(d.members);
  }, []);
  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, [load]);
  useEffect(() => {
    const s = applicationId && inbox?.find((x) => x.id === applicationId);
    if (!s || used.current) return;
    used.current = true;
    setDraft(fromApplication(s));
  }, [applicationId, inbox]);

  const run = async (job: () => Promise<any>) => {
    setBusy(true);
    setError("");
    try {
      await job();
      await load();
    } catch (e: any) {
      setError(e.message);
    }
    setBusy(false);
  };
  const shown = (members || []).filter((m) => filter === "all" || m.area === filter || m.area === "both");
  const move = (m: Member, by: number) => {
    const same = members!.filter((x) => x.role === m.role);
    const visible = shown.filter((x) => x.role === m.role);
    const target = visible[visible.indexOf(m) + by];
    const list = same.filter((x) => x !== m);
    list.splice(same.indexOf(target), 0, m);
    run(() => post("/api/admin/board/order", { ids: list.map((x) => x.id) }));
  };

  return (
    <div>
      <PageTitle title="Editorial Board" subtitle="Editors and reviewers shown on the Journal and Publication pages. Changes appear on the website right away." right={<Btn variant="primary" onClick={() => setDraft({ ...EMPTY, area: filter === "books" ? "books" : "journal" })}><Plus className="w-4 h-4" /> Add member</Btn>} />
      <div className="flex flex-wrap gap-2 mb-4">
        {([["all", "All"], ["journal", "Journal"], ["books", "Books"]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${filter === id ? "bg-blue-700 text-white" : `${t.card} ${t.hover}`}`}>
            {label} <span className="opacity-75">{(members || []).filter((m) => id === "all" || m.area === id || m.area === "both").length}</span>
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mb-3 text-sm font-semibold text-red-600">{error}</p>}
      {!members && !error && <p className={t.muted}>Loading…</p>}
      {members && !shown.length && <Card><p className={`py-10 text-center text-sm ${t.muted}`}>No members yet. Press Add member to create the first profile.</p></Card>}
      {[...new Set(shown.map((m) => m.role))].map((role) => {
        const list = shown.filter((m) => m.role === role);
        return (
          <section key={role} className="mb-6">
            <h2 className="font-bold mb-2">{role}</h2>
            <Card className="!p-0 overflow-hidden">
              {list.map((m, i) => (
                <div key={m.id} className={`flex flex-wrap items-center gap-4 px-5 py-4 border-b last:border-b-0 ${t.border}`}>
                  <Avatar name={m.name} photo={m.photo} className="w-14 h-14 text-lg" />
                  <div className="min-w-0 flex-1 basis-52">
                    <div className="font-semibold break-words">{m.name} {!m.published && <Badge>Hidden</Badge>}</div>
                    <div className={`text-sm ${t.muted}`}>{[m.designation, m.institution].filter(Boolean).join(", ")}</div>
                    <div className={`text-sm ${t.muted}`}>{AREAS[m.area]}</div>
                  </div>
                  <div className="flex gap-1.5">
                    <Btn small variant="ghost" disabled={busy || i === 0} onClick={() => move(m, -1)} aria-label={`Move ${m.name} up`}><ArrowUp className="w-4 h-4" /></Btn>
                    <Btn small variant="ghost" disabled={busy || i === list.length - 1} onClick={() => move(m, 1)} aria-label={`Move ${m.name} down`}><ArrowDown className="w-4 h-4" /></Btn>
                    <Btn small onClick={() => setDraft(m)}><Pencil className="w-4 h-4" /> Edit</Btn>
                    <Btn small disabled={busy} onClick={() => run(() => post("/api/admin/board/save", { ...m, published: !m.published }))} aria-label={m.published ? "Hide from website" : "Show on website"} title={m.published ? "Hide from website" : "Show on website"}>
                      {m.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Btn>
                    <Btn small disabled={busy} aria-label={`Delete ${m.name}`} title="Delete" onClick={async () => {
                      if (await confirm(`Delete the profile of ${m.name} permanently? To take it off the website only, use Hide.`, { confirmLabel: "Delete" })) run(() => post("/api/admin/board/delete", { id: m.id }));
                    }}><Trash2 className="w-4 h-4 text-red-500" /></Btn>
                  </div>
                </div>
              ))}
            </Card>
          </section>
        );
      })}
      {draft && <MemberForm start={draft} onClose={() => setDraft(null)} onSaved={load} />}
    </div>
  );
};

const MemberForm: React.FC<{ start: Draft; onClose: () => void; onSaved: () => Promise<void> }> = ({ start, onClose, onSaved }) => {
  const t = useT();
  const [m, setM] = useState<Draft>(start);
  const [picked, setPicked] = useState<File | null>(null);
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(start.photo);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<Draft>) => setM((x) => ({ ...x, ...patch }));
  useEffect(() => () => { if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);

  const save = async () => {
    setError("");
    if (!m.name.trim()) return setError("Please enter the name.");
    setBusy(true);
    try {
      let photo_path = m.photo_path;
      if (photo) {
        const { path, uploadUrl, contentType } = await post("/api/admin/board/photo-url", { type: photo.type });
        const res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: photo });
        if (!res.ok) throw new Error("The photo could not be uploaded. Please try again.");
        photo_path = path;
      }
      await post("/api/admin/board/save", { ...m, photo_path });
      await onSaved();
      onClose();
    } catch (e: any) {
      setError(e.message);
      setBusy(false);
    }
  };

  const field = `${inputBase} ${t.input}`;
  const text = (key: "name" | "designation" | "institution" | "country" | "expertise" | "orcid" | "profile_url" | "email", label: string, hint = "") => (
    <label className="block">
      <span className="block text-sm font-semibold mb-1">{label}</span>
      <input className={field} type={key === "email" ? "email" : "text"} placeholder={hint} value={m[key]} onChange={(e) => set({ [key]: e.target.value })} />
    </label>
  );

  return (
    <Modal
      wide
      title={m.id ? "Edit profile" : "Add a board member"}
      onClose={busy ? () => {} : onClose}
      footer={picked ? undefined : (
        <>
          <Btn onClick={onClose} disabled={busy}>Cancel</Btn>
          <Btn variant="primary" onClick={save} disabled={busy}>{busy ? "Saving…" : m.id ? "Save" : "Add to the board"}</Btn>
        </>
      )}
    >
      {picked ? (
        <PhotoCrop
          file={picked}
          onCancel={() => setPicked(null)}
          onDone={(b) => {
            setPhoto(b);
            setPreview(URL.createObjectURL(b));
            setPicked(null);
          }}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-5">
            <Avatar key={preview || "none"} name={m.name || "?"} photo={preview} className="w-24 h-24 text-3xl" />
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 cursor-pointer focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                <Camera className="w-4 h-4" /> {preview ? "Change photo" : "Add photo"}
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => { setPicked(e.target.files?.[0] || null); e.target.value = ""; }} />
              </label>
              {preview && <Btn onClick={() => { setPhoto(null); setPreview(null); set({ photo_path: null, photo: null }); }}>Remove photo</Btn>}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {text("name", "Full name", "Dr. Full Name")}
            <label className="block"><span className="block text-sm font-semibold mb-1">Role</span>
              <select className={field} value={m.role} onChange={(e) => set({ role: e.target.value })}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
            </label>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold mb-1">Works for</legend>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(AREAS) as Area[]).map((a) => (
                <button key={a} type="button" aria-pressed={m.area === a} onClick={() => set({ area: a })} className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${m.area === a ? "bg-blue-700 text-white" : `${t.cardSoft} ${t.hover}`}`}>{AREAS[a]}</button>
              ))}
            </div>
          </fieldset>
          <div className="grid sm:grid-cols-2 gap-4">
            {text("designation", "Designation", "Associate Professor")}
            {text("institution", "College or company")}
            {text("expertise", "Areas of work", "IoT, machine learning")}
            {text("country", "Country")}
            {text("orcid", "ORCID", "0000-0002-1825-0097")}
            {text("profile_url", "Web profile", "https:// Google Scholar, LinkedIn…")}
          </div>
          <label className="block"><span className="block text-sm font-semibold mb-1">About</span><textarea rows={4} className={field} value={m.bio} onChange={(e) => set({ bio: e.target.value })} /></label>
          {text("email", "Email (only you see this)")}
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="w-4 h-4" checked={m.published} onChange={(e) => set({ published: e.target.checked })} /> Show on the website</label>
          {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
        </div>
      )}
    </Modal>
  );
};
export default Board;
