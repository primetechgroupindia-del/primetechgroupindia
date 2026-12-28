import React, { useEffect, useState } from "react";
import { Download, ExternalLink, RotateCcw, Upload } from "lucide-react";
import { SITE_ROUTES } from "../routes";
import { useCMS } from "../cms/CMSProvider";
import { adminFetch } from "../cms/api";
import { normalizeContent } from "../cms/types";
import Edits from "./Edits";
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

/* ---------------- One place for the rarely used screens ---------------- */
const TABS = [
  { id: "announcement", label: "Announcement", view: AnnouncementView },
  { id: "pages", label: "Pages", view: PagesView },
  { id: "edits", label: "Live edits", view: Edits },
  { id: "backups", label: "Backups", view: BackupsView },
];
export const SettingsView: React.FC<{ tab?: string }> = ({ tab }) => {
  const t = useT();
  const [current, setCurrent] = useState(TABS.some((x) => x.id === tab) ? tab : TABS[0].id);
  const View = TABS.find((x) => x.id === current)!.view;
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((x) => (
          <button key={x.id} type="button" aria-pressed={current === x.id} onClick={() => setCurrent(x.id)} className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${current === x.id ? "bg-blue-700 text-white" : `${t.card} ${t.hover}`}`}>
            {x.label}
          </button>
        ))}
      </div>
      <View />
    </div>
  );
};
