import React, { useEffect, useState } from "react";
import { Download, ExternalLink, RotateCcw, Upload } from "lucide-react";
import { SITE_ROUTES } from "../routes";
import { useCMS } from "../cms/CMSProvider";
import { adminFetch } from "../cms/api";
import { normalizeContent } from "../cms/types";
import { Badge, Btn, Card, PageTitle, inputBase, useConfirm, useT } from "./ui";

/* ---------------- Pages & SEO ---------------- */
export const PagesView: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  const pages = cms.content.settings.pages;
  const set = (id: string, patch: { enabled?: boolean; title?: string }) =>
    cms.update((d) => {
      d.settings.pages[id] = { ...(d.settings.pages[id] || {}), ...patch };
    });
  return (
    <div>
      <PageTitle title="Pages & Browser Titles" subtitle="Turn pages on/off and change the title shown in the browser tab." />
      <Card>
        <div className="divide-y divide-slate-200/20">
          {SITE_ROUTES.map((r) => {
            const p = pages[r.id] || {};
            const enabled = p.enabled !== false;
            return (
              <div key={r.id} className="py-3 flex flex-wrap items-center gap-3">
                <div className="w-48">
                  <div className="font-bold text-sm">{r.label}</div>
                  <div className={`text-xs ${t.muted}`}>{r.path}</div>
                </div>
                <input className={`${inputBase} ${t.input} flex-1 min-w-[200px]`} placeholder={`Tab title (default: ${r.title})`} value={p.title || ""} onChange={(e) => set(r.id, { title: e.target.value })} />
                {r.id === "home" ? (
                  <Badge tone="green">Always on</Badge>
                ) : (
                  <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" checked={enabled} onChange={(e) => set(r.id, { enabled: e.target.checked })} />
                    {enabled ? "Visible" : "Disabled"}
                  </label>
                )}
                <a href={r.path} target="_blank" rel="noreferrer" className={`${t.accent} text-sm`} aria-label="Open page">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
        <p className={`text-xs mt-4 ${t.muted}`}>
          Disabled pages show “Page not found” to visitors (you still see them while logged in). To also remove the menu button, hide it in the Live Editor.
        </p>
      </Card>
    </div>
  );
};

/* ---------------- Announcement ---------------- */
export const AnnouncementView: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  const a = cms.content.settings.announcement;
  const set = (patch: Partial<typeof a>) =>
    cms.update((d) => {
      d.settings.announcement = { ...d.settings.announcement, ...patch };
    });
  return (
    <div>
      <PageTitle title="Announcement Banner" subtitle="Show a short message (offers, deadlines, new issue…) at the top of every page." />
      <Card className="space-y-4 max-w-2xl">
        <label className="flex items-center gap-2 font-bold text-sm cursor-pointer">
          <input type="checkbox" className="w-4 h-4" checked={a.enabled} onChange={(e) => set({ enabled: e.target.checked })} />
          Show banner on the website
        </label>
        <div>
          <label className={`block text-xs font-bold mb-1 ${t.muted}`}>Message</label>
          <input className={`${inputBase} ${t.input}`} maxLength={400} value={a.text} onChange={(e) => set({ text: e.target.value })} placeholder="e.g. New journal issue – submissions open!" />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className={`block text-xs font-bold mb-1 ${t.muted}`}>Link (optional)</label>
            <input className={`${inputBase} ${t.input}`} value={a.link} onChange={(e) => set({ link: e.target.value })} placeholder="/journal or https://…" />
          </div>
          <div>
            <label className={`block text-xs font-bold mb-1 ${t.muted}`}>Link text</label>
            <input className={`${inputBase} ${t.input}`} value={a.linkLabel} onChange={(e) => set({ linkLabel: e.target.value })} placeholder="Learn more" />
          </div>
        </div>
        <div>
          <label className={`block text-xs font-bold mb-1 ${t.muted}`}>Color</label>
          <select className={`${inputBase} ${t.input}`} value={a.tone} onChange={(e) => set({ tone: e.target.value as any })}>
            <option value="info">Blue (information)</option>
            <option value="success">Green (good news)</option>
            <option value="warning">Amber (important)</option>
          </select>
        </div>
      </Card>
    </div>
  );
};

/* ---------------- Custom CSS ---------------- */
export const CssView: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  return (
    <div>
      <PageTitle title="Custom CSS" subtitle="Advanced: add your own styling rules for the whole website (optional)." />
      <Card>
        <textarea
          rows={16}
          spellCheck={false}
          className={`${inputBase} ${t.input} font-mono text-xs`}
          placeholder={"/* example */\nh1 { letter-spacing: 0.02em; }"}
          value={cms.content.settings.customCss}
          onChange={(e) =>
            cms.update((d) => {
              d.settings.customCss = e.target.value;
            })
          }
        />
        <p className={`text-xs mt-2 ${t.muted}`}>Only Super Admins can change this. Remove the text to go back to the original design.</p>
      </Card>
    </div>
  );
};

/* ---------------- Inquiries ---------------- */
interface InquiryRecord {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
  status: string;
  details?: Record<string, string>;
  fileName?: string | null;
  appointmentDate?: string;
  appointmentTime?: string;
}

export const InquiriesView: React.FC = () => {
  const t = useT();
  const [rows, setRows] = useState<InquiryRecord[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const d = await adminFetch("/api/admin/inquiries");
      setRows(d.records);
      setStatuses(d.statuses);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const setStatus = async (id: string, status: string) => {
    setError("");
    try {
      await adminFetch("/api/admin/inquiries/status", { method: "POST", body: JSON.stringify({ id, status }) });
      setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    } catch (e: any) {
      setError(e.message);
    }
  };
  const openFile = async (id: string) => {
    setError("");
    const tab = window.open("", "_blank"); // opened first, otherwise browsers block it
    try {
      const { url } = await adminFetch("/api/admin/inquiries/file", { method: "POST", body: JSON.stringify({ id }) });
      if (tab) tab.location.href = url;
    } catch (e: any) {
      tab?.close();
      setError(e.message);
    }
  };
  return (
    <div>
      <PageTitle title="Inquiries & Appointments" subtitle="Everything visitors send from the website: inquiries, appointments, manuscripts, book proposals and newsletter sign-ups." right={<Btn onClick={load}>Refresh</Btn>} />
      {error && <p role="alert" className="mb-4 text-sm font-semibold text-red-600">{error}</p>}
      <Card className="!p-0 overflow-x-auto">
        {loading ? (
          <p className={`p-6 text-sm ${t.muted}`}>Loading…</p>
        ) : rows.length === 0 ? (
          <p className={`p-6 text-sm text-center ${t.muted}`}>No inquiries yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className={t.muted}>
              <tr className="text-left text-xs uppercase">
                <th className="p-3">Ticket</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Service</th>
                <th className="p-3">Message</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={`border-t align-top ${t.border}`}>
                  <td className="p-3 font-mono text-xs">
                    {r.id}
                    <div className={t.muted}>{new Date(r.timestamp).toLocaleString()}</div>
                    <Badge tone="blue">{r.type}</Badge>
                  </td>
                  <td className="p-3">
                    <div className="font-bold">{r.name}</div>
                    <div className={`text-xs ${t.muted}`}>{r.email}</div>
                    <div className={`text-xs ${t.muted}`}>{r.phone}</div>
                  </td>
                  <td className="p-3 text-xs">
                    {r.service}
                    {r.appointmentDate && (
                      <div className={t.muted}>
                        {r.appointmentDate} {r.appointmentTime}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-xs max-w-xs whitespace-pre-wrap break-words">
                    {r.message}
                    {Object.entries(r.details || {}).map(([k, v]) => (
                      <div key={k} className={t.muted}>
                        <b>{k}:</b> {v}
                      </div>
                    ))}
                    {r.fileName && (
                      <button type="button" onClick={() => openFile(r.id)} className="mt-1 font-bold underline">
                        Open {r.fileName}
                      </button>
                    )}
                  </td>
                  <td className="p-3">
                    <select className={`${inputBase} ${t.input} !py-1 !text-xs`} value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>
                      {statuses.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
};

/* ---------------- Backups ---------------- */
export const BackupsView: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  const confirm = useConfirm();
  const [list, setList] = useState<{ id: string; at: string }[]>([]);
  const [msg, setMsg] = useState("");
  const load = () =>
    adminFetch<{ backups: { id: string; at: string }[] }>("/api/admin/backups")
      .then((d) => setList(d.backups))
      .catch((e) => setMsg(e.message));
  useEffect(() => {
    load();
  }, [cms.content.version]);

  const restore = async (id: string) => {
    if (!(await confirm("Restore this version? The current live version is backed up first.", { confirmLabel: "Restore", danger: false }))) return;
    try {
      await adminFetch("/api/admin/backups/restore", { method: "POST", body: JSON.stringify({ id }) });
      await cms.reload();
      setMsg("Backup restored.");
      load();
    } catch (e: any) {
      setMsg(e.message);
    }
  };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(cms.content, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `primetech-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importJson = async (f?: File | null) => {
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      cms.replaceDraft(normalizeContent(data));
      setMsg("File loaded into the draft. Review and press “Publish changes”.");
    } catch {
      setMsg("That file is not valid content JSON.");
    }
  };
  return (
    <div>
      <PageTitle title="Backups & Restore" subtitle="Every publish automatically keeps a backup of the previous version (last 30)." />
      <div className="grid md:grid-cols-2 gap-5">
        <Card>
          <h3 className="font-black mb-3">Automatic backups</h3>
          {list.length === 0 && <p className={`text-sm ${t.muted}`}>No backups yet – they appear after your first publish.</p>}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {list.map((b) => (
              <div key={b.id} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 ${t.cardSoft}`}>
                <span className="text-sm">{new Date(b.at).toString() !== "Invalid Date" ? new Date(b.at).toLocaleString() : b.id}</span>
                <Btn small onClick={() => restore(b.id)}>
                  <RotateCcw className="w-3.5 h-3.5" /> Restore
                </Btn>
              </div>
            ))}
          </div>
        </Card>
        <Card className="space-y-3">
          <h3 className="font-black">Export / Import</h3>
          <p className={`text-sm ${t.muted}`}>Download all your edits as a file, or load a file you saved before.</p>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={exportJson}>
              <Download className="w-4 h-4" /> Export content
            </Btn>
            <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">
              <Upload className="w-4 h-4" /> Import file
              <input type="file" accept="application/json" className="hidden" onChange={(e) => importJson(e.target.files?.[0])} />
            </label>
          </div>
          <Btn
            variant="danger"
            onClick={async () => {
              if (await confirm("Remove ALL edits and return the website to its original content? (Unpublished draft – press Publish to apply.)", { confirmLabel: "Clear everything" })) {
                const { emptyContent } = await import("../cms/types");
                cms.replaceDraft(emptyContent());
              }
            }}
          >
            Reset whole website to original
          </Btn>
          {msg && <p className="text-sm font-semibold text-blue-600">{msg}</p>}
        </Card>
      </div>
    </div>
  );
};
