import React from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Megaphone, MousePointerClick, TriangleAlert, Upload } from "lucide-react";
import { useCMS } from "../cms/CMSProvider";
import { navigateTo } from "../lib/router";
import { isWaiting, useAdminData, useProblems } from "./useAdminData";
import { Btn, Card, useT } from "./ui";

export type Go = (view: string, arg?: string) => void;

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const Dashboard: React.FC<{ go: Go }> = ({ go }) => {
  const t = useT();
  const cms = useCMS();
  const { inbox, files, ai, error } = useAdminData();
  const problems = useProblems();
  const rows = inbox || [];
  const waiting = rows.filter(isWaiting).sort((a, b) => (a.timestamp < b.timestamp ? -1 : 1)); // oldest first
  const today = dayKey(new Date());
  const coming = rows.filter((r) => r.type === "Appointment" && (r.appointmentDate || "") >= today && !["Completed", "Rejected"].includes(r.status)).sort((a, b) => ((a.appointmentDate || "") < (b.appointmentDate || "") ? -1 : 1));

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 13 + i);
    return { d, n: rows.filter((r) => dayKey(new Date(r.timestamp)) === dayKey(d)).length };
  });
  const max = Math.max(1, ...days.map((d) => d.n));
  const total = days.reduce((n, d) => n + d.n, 0);

  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const headline = !inbox ? "Loading your messages…" : waiting.length ? `${waiting.length} ${waiting.length === 1 ? "message is" : "messages are"} waiting for your answer` : "You have answered every message";

  const checks: { text: string; fix?: () => void; label?: string }[] = [];
  if (ai === false) checks.push({ text: "Prime AI has no key. Add GEMINI_API_KEY in Vercel and redeploy; until then it gives simple answers." });
  if (cms.dirty) checks.push({ text: "You have changes that are not published yet." });
  problems.forEach(({ file, problems: p }) => checks.push({ text: `${file.title}: ${p.join(". ")}.`, label: "Fix", fix: () => go("publications", file.path) }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <p className={t.muted}>{hello}</p>
          <h1 className="text-2xl sm:text-3xl font-bold">{headline}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn variant="primary" onClick={() => go("publications", "new")}><Upload className="w-4 h-4" /> Add a book</Btn>
          <Btn onClick={() => go("settings", "announcement")}><Megaphone className="w-4 h-4" /> Announcement</Btn>
          <Btn onClick={() => { cms.setEditMode(true); navigateTo("/"); }}><MousePointerClick className="w-4 h-4" /> Edit the website</Btn>
        </div>
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}

      <div className="grid lg:grid-cols-5 gap-5 items-start">
        <Card className="lg:col-span-3 !p-0 overflow-hidden">
          <h2 className="font-bold p-5 pb-3">Answer these first</h2>
          {!waiting.length && <p className={`px-5 pb-6 text-sm ${t.muted}`}>{inbox ? "Nothing is waiting." : "Loading…"}</p>}
          {waiting.slice(0, 6).map((r) => {
            const h = (Date.now() - new Date(r.timestamp).getTime()) / 3600000;
            return (
              <button key={r.id} type="button" onClick={() => go("inbox", r.id)} className={`w-full flex items-center gap-4 text-left px-5 py-3.5 border-t ${t.border} ${t.hover}`}>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold truncate">{r.name || r.email}</span>
                  <span className={`block text-sm truncate ${t.muted}`}>{r.type}: {r.details.title || r.service}</span>
                </span>
                <span className={`text-sm shrink-0 ${h > 24 ? "font-semibold text-red-600 dark:text-red-400" : t.muted}`}>{h < 1 ? "just now" : h < 24 ? `${Math.floor(h)} h waiting` : `${Math.floor(h / 24)} d waiting`}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            );
          })}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-bold">Messages in the last 14 days</h2>
          <p className="text-3xl font-bold tabular-nums mt-1">{inbox ? total : "…"}</p>
          <div className="mt-4 flex items-end gap-1 h-24" role="img" aria-label={`${total} messages in 14 days`}>
            {days.map(({ d, n }) => (
              <div key={+d} className="flex-1 h-full flex items-end" title={`${d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}: ${n}`}>
                <div className={`w-full rounded-t ${n ? "bg-blue-600" : t.dark ? "bg-white/10" : "bg-slate-200"}`} style={{ height: n ? `${Math.max(12, (n / max) * 100)}%` : "3px" }} />
              </div>
            ))}
          </div>
          <div className={`mt-1.5 flex justify-between text-xs ${t.muted}`}>
            <span>{days[0].d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
            <span>Today</span>
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <h2 className="font-bold mb-3">Website check</h2>
          {!files ? (
            <p className={`text-sm ${t.muted}`}>Checking…</p>
          ) : !checks.length ? (
            <p className="flex items-center gap-2 text-sm"><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Everything looks complete.</p>
          ) : (
            <ul className="space-y-3">
              {checks.map((c) => (
                <li key={c.text} className="flex items-start gap-3 text-sm">
                  <TriangleAlert className="w-5 h-5 shrink-0 text-amber-500" />
                  <span className="flex-1 min-w-0 break-words">{c.text}</span>
                  {c.fix && <Btn small onClick={c.fix}>{c.label}</Btn>}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-bold mb-3">Coming appointments</h2>
          {!coming.length && <p className={`text-sm ${t.muted}`}>No appointments are booked.</p>}
          <ul className="space-y-3">
            {coming.slice(0, 5).map((r) => (
              <li key={r.id}>
                <button type="button" onClick={() => go("inbox", r.id)} className="flex items-start gap-3 text-left text-sm">
                  <CalendarDays className={`w-5 h-5 shrink-0 ${t.accent}`} />
                  <span>
                    <b>{r.appointmentDate === today ? "Today" : new Date(`${r.appointmentDate}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</b>, {r.appointmentTime}
                    <span className={`block ${t.muted}`}>{r.name} ({r.status})</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};
export default Dashboard;
