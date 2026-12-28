import React, { useMemo, useState } from "react";
import { ArrowLeft, Download, FileText, Mail, MessageCircle, Phone, RefreshCw, Search, Trash2, UserPlus } from "lucide-react";
import { adminFetch } from "../cms/api";
import { Submission, isWaiting, useAdminData } from "./useAdminData";
import { Badge, Btn, Card, PageTitle, inputBase, useConfirm, useT } from "./ui";

/** Only the steps that make sense for each kind of message. */
const STEPS: Record<string, string[]> = {
  Appointment: ["New", "Confirmed", "Completed", "Rejected"],
  Manuscript: ["Initial Screening", "Under Peer Review", "Revisions Required", "Accepted", "Published", "Rejected"],
  "Reviewer Application": ["New", "In Progress", "Accepted", "Rejected"],
  "Book Proposal": ["New", "In Progress", "Accepted", "Published", "Rejected"],
  Newsletter: [],
};
const stepsFor = (s: Submission) => STEPS[s.type] ?? ["New", "In Progress", "Completed"];

const ago = (iso: string) => {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} h ago`;
  return m < 14 * 1440 ? `${Math.round(m / 1440)} d ago` : new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

/** A reply that fits the kind of message and its current status; the admin can edit it before sending. */
const draftReply = (s: Submission) => {
  const hi = `Dear ${s.name || "Sir/Madam"},`;
  const end = `Reference: ${s.id}\n\nRegards,\nPrime Tech Group`;
  const when = [s.appointmentDate, s.appointmentTime].filter(Boolean).join(", ");
  const body: Record<string, string> = {
    Appointment:
      s.status === "Confirmed"
        ? `Your consultation about "${s.service}" is confirmed for ${when}.`
        : `Thank you for your appointment request about "${s.service}" for ${when}. Is this number the best one to call you on?`,
    Manuscript:
      s.status === "Initial Screening"
        ? `We have received your manuscript "${s.details.title || ""}" and it is in initial screening.`
        : `The status of your manuscript "${s.details.title || ""}" is now: ${s.status}.`,
    "Book Proposal": `Thank you for your book proposal "${s.service}". We would like to discuss the manuscript, page count and printing with you.`,
    "Reviewer Application": `Thank you for applying as a reviewer for PJSEI in ${s.service}.`,
  };
  return `${hi}\n\n${body[s.type] || `Thank you for contacting us about "${s.service}". Could you share a few more details about your requirement?`}\n\n${end}`;
};

const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, "").replace(/^0+/, "");
  return d.length === 10 ? `91${d}` : d.length > 10 ? d : "";
};

const exportCsv = (rows: Submission[]) => {
  // A leading = + - @ would run as a formula in Excel
  const cell = (v: unknown) => `"${String(v ?? "").replace(/^([=+\-@\t])/, "'$1").replace(/"/g, '""')}"`;
  const head = ["Reference", "Type", "Status", "Received", "Name", "Email", "Phone", "Service", "Message", "Date", "Time", "Details"];
  const lines = rows.map((r) =>
    [r.id, r.type, r.status, new Date(r.timestamp).toLocaleString("en-IN"), r.name, r.email, r.phone, r.service, r.message, r.appointmentDate, r.appointmentTime, Object.entries(r.details).map(([k, v]) => `${k}: ${v}`).join("; ")].map(cell).join(",")
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + [head.map(cell).join(","), ...lines].join("\r\n")], { type: "text/csv" }));
  a.download = `inbox-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
};

export const Inbox: React.FC<{ openId?: string; onAddToBoard: (id: string) => void }> = ({ openId, onAddToBoard }) => {
  const t = useT();
  const { inbox, error, refresh } = useAdminData();
  const [type, setType] = useState("Waiting");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(openId || "");

  const rows = inbox || [];
  const tabs = useMemo(() => {
    const kinds = [...new Set(rows.map((r) => r.type))].sort();
    return [
      { id: "Waiting", label: "Waiting for you", n: rows.filter(isWaiting).length },
      { id: "All", label: "All", n: rows.length },
      ...kinds.map((k) => ({ id: k, label: k, n: rows.filter((r) => r.type === k).length })),
    ];
  }, [rows]);
  const shown = rows.filter((r) => {
    const inTab = type === "All" || (type === "Waiting" ? isWaiting(r) : r.type === type);
    const hay = `${r.id} ${r.name} ${r.email} ${r.phone} ${r.service} ${r.message} ${Object.values(r.details).join(" ")}`.toLowerCase();
    return inTab && hay.includes(query.toLowerCase().trim());
  });
  const current = rows.find((r) => r.id === selected);

  return (
    <div>
      <PageTitle
        title="Inbox"
        subtitle="Everything visitors send from the website. New messages appear by themselves."
        right={
          <div className="flex gap-2">
            <Btn onClick={() => exportCsv(shown)} disabled={!shown.length}><Download className="w-4 h-4" /> Excel file</Btn>
            <Btn onClick={refresh} aria-label="Refresh"><RefreshCw className="w-4 h-4" /></Btn>
          </div>
        }
      />
      {error && <p role="alert" className="mb-4 text-sm font-semibold text-red-600">{error}</p>}
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={type === x.id}
            onClick={() => setType(x.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${type === x.id ? "bg-blue-700 text-white" : `${t.card} ${t.hover}`}`}
          >
            {x.label} <span className="opacity-75">{x.n}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] gap-4 items-start">
        <Card className={`!p-0 overflow-hidden ${current ? "hidden lg:block" : ""}`}>
          <div className={`relative p-3 border-b ${t.border}`}>
            <Search className={`absolute left-6 top-5.5 w-4 h-4 ${t.muted}`} />
            <input aria-label="Search inbox" className={`${inputBase} ${t.input} pl-9`} placeholder="Name, phone, reference…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="max-h-[65vh] overflow-y-auto">
            {!inbox && !error && <p className={`p-6 text-sm ${t.muted}`}>Loading…</p>}
            {inbox && !shown.length && (
              <p className={`p-8 text-sm text-center ${t.muted}`}>{type === "Waiting" && !query ? "Nothing is waiting. You have answered everything." : "No messages here."}</p>
            )}
            {shown.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelected(r.id)}
                className={`w-full text-left px-4 py-3 border-b ${t.border} ${selected === r.id ? (t.dark ? "bg-white/10" : "bg-blue-50") : t.hover}`}
              >
                <span className="flex items-center gap-2">
                  {isWaiting(r) && <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" title="Waiting" />}
                  <span className={`flex-1 truncate text-sm ${isWaiting(r) ? "font-bold" : "font-medium"}`}>{r.name || r.email}</span>
                  <span className={`text-xs shrink-0 ${t.muted}`}>{ago(r.timestamp)}</span>
                </span>
                <span className={`mt-0.5 block text-sm truncate ${t.muted}`}>{r.type}: {r.details.title || r.service || r.message || r.email}</span>
              </button>
            ))}
          </div>
        </Card>
        {current ? (
          <Detail key={current.id} item={current} onBack={() => setSelected("")} onAddToBoard={onAddToBoard} />
        ) : (
          <Card className="hidden lg:block"><p className={`py-16 text-center text-sm ${t.muted}`}>Choose a message to read and answer it.</p></Card>
        )}
      </div>
    </div>
  );
};

const Detail: React.FC<{ item: Submission; onBack: () => void; onAddToBoard: (id: string) => void }> = ({ item, onBack, onAddToBoard }) => {
  const t = useT();
  const confirm = useConfirm();
  const { setStatus, removeSubmission } = useAdminData();
  const [reply, setReply] = useState(() => draftReply(item));
  const [edited, setEdited] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const text = edited ? reply : draftReply(item);
  const wa = waNumber(item.phone);

  const run = async (job: () => Promise<any>) => {
    setBusy(true);
    setError("");
    try {
      await job();
    } catch (e: any) {
      setError(e.message);
    }
    setBusy(false);
  };
  const openFile = async () => {
    const tab = window.open("", "_blank"); // opened first, otherwise browsers block it
    await run(async () => {
      try {
        const { url } = await adminFetch("/api/admin/inquiries/file", { method: "POST", body: JSON.stringify({ id: item.id }) });
        if (tab) tab.location.href = url;
      } catch (e) {
        tab?.close();
        throw e;
      }
    });
  };
  const action = "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white";

  return (
    <Card className="space-y-6">
      <div>
        <button type="button" onClick={onBack} className={`lg:hidden mb-3 inline-flex items-center gap-1.5 text-sm font-semibold ${t.accent}`}><ArrowLeft className="w-4 h-4" /> Inbox</button>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-bold break-words">{item.name || item.email}</h2>
            <p className={`text-sm mt-1 ${t.muted}`}>
              <span className="font-mono">{item.id}</span>, {new Date(item.timestamp).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
            </p>
          </div>
          <Badge tone="blue">{item.type}</Badge>
        </div>
      </div>

      <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
        {[["Email", item.email], ["Phone", item.phone], ["Subject", item.service], ["Wants", [item.appointmentDate, item.appointmentTime].filter(Boolean).join(", ")], ...Object.entries(item.details)]
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className={`capitalize ${t.muted}`}>{String(k).replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase()}</dt>
              <dd className="font-medium break-words">{v}</dd>
            </div>
          ))}
      </dl>
      {item.message && <p className={`rounded-lg p-4 text-sm whitespace-pre-wrap break-words ${t.cardSoft}`}>{item.message}</p>}
      {item.fileName && <Btn onClick={openFile} disabled={busy}><FileText className="w-4 h-4" /> Open {item.fileName}</Btn>}

      {item.type === "Reviewer Application" && <Btn variant="primary" onClick={() => onAddToBoard(item.id)}><UserPlus className="w-4 h-4" /> Add to editorial board</Btn>}

      {stepsFor(item).length > 0 && (
        <div>
          <h3 className="text-sm font-bold mb-2">Status</h3>
          <div className="flex flex-wrap gap-2">
            {[...new Set([...stepsFor(item), item.status])].map((s) => (
              <button
                key={s}
                type="button"
                disabled={busy}
                aria-pressed={item.status === s}
                onClick={() => item.status !== s && run(() => setStatus(item.id, s))}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${item.status === s ? "bg-emerald-700 text-white" : `${t.cardSoft} ${t.hover}`}`}
              >
                {s}
              </button>
            ))}
          </div>
          {item.type === "Manuscript" && <p className={`mt-2 text-xs ${t.muted}`}>The author sees this status on the Journal page.</p>}
        </div>
      )}

      {item.type !== "Newsletter" && (
        <div>
          <label htmlFor="reply" className="block text-sm font-bold mb-2">Reply</label>
          <textarea id="reply" rows={8} className={`${inputBase} ${t.input}`} value={text} onChange={(e) => { setReply(e.target.value); setEdited(true); }} />
          <div className="mt-3 flex flex-wrap gap-2">
            {wa && <a className={`${action} bg-emerald-700 hover:bg-emerald-800`} href={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer"><MessageCircle className="w-4 h-4" /> Send on WhatsApp</a>}
            <a className={`${action} bg-blue-700 hover:bg-blue-800`} href={`mailto:${item.email}?subject=${encodeURIComponent(`Prime Tech Group: ${item.id}`)}&body=${encodeURIComponent(text)}`}><Mail className="w-4 h-4" /> Send by email</a>
            {item.phone && <a className={`${action} bg-slate-600 hover:bg-slate-700`} href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}><Phone className="w-4 h-4" /> Call</a>}
          </div>
          <p className={`mt-2 text-xs ${t.muted}`}>This opens your own WhatsApp or email app. Nothing is sent until you press send there.</p>
        </div>
      )}
      {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
      <div className={`pt-4 border-t ${t.border}`}>
        <Btn
          small
          variant="ghost"
          disabled={busy}
          onClick={async () => {
            if (await confirm(`Delete the message from ${item.name || item.email} permanently? Its attached file is deleted too.`, { confirmLabel: "Delete" })) run(() => removeSubmission(item.id));
          }}
        >
          <Trash2 className="w-4 h-4 text-red-500" /> Delete message
        </Btn>
      </div>
    </Card>
  );
};
export default Inbox;
