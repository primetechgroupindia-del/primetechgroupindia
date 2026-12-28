import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, Cpu, FileText, GraduationCap, ShieldCheck, X } from "lucide-react";
import { ESTIMATES, EstimateKey, addWorkdays, parseDay, showDay, toDay, workdaysBetween } from "../lib/estimate";

interface EstimatorProps {
  isOpen: boolean;
  onClose: () => void;
  /** Service for the contact form, and the finished message */
  onRequestQuote: (service: string, message: string) => void;
  initial?: EstimateKey;
}

const ICONS = { iot: Cpu, book: BookOpen, patent: ShieldCheck, paper: FileText, thesis: GraduationCap };

export const EstimatorWidget: React.FC<EstimatorProps> = (props) => (props.isOpen ? <Estimator {...props} /> : null);

const Estimator: React.FC<EstimatorProps> = ({ onClose, onRequestQuote, initial = "iot" }) => {
  const [kind, setKind] = useState<EstimateKey>(initial);
  const [scope, setScope] = useState(1);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [needBy, setNeedBy] = useState("");
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, []);

  const plan = ESTIMATES[kind];
  const chosen: { label: string; days: number | null; note?: string } = plan.scopes[scope];
  const today = new Date();
  const ready = chosen.days === null ? null : addWorkdays(today, chosen.days);
  const need = needBy ? parseDay(needBy) : null;
  const available = need ? workdaysBetween(today, need) : null;
  const spare = available !== null && chosen.days !== null ? available - chosen.days : null;
  const days = (n: number) => `${n} working ${n === 1 ? "day" : "days"}`;

  const send = () => {
    onRequestQuote(
      plan.service,
      [
        `I need: ${plan.label}, ${chosen.label}.`,
        addOns.length ? `Also: ${addOns.join(", ")}.` : "",
        chosen.days !== null ? `Website estimate: ${days(chosen.days)}.` : "",
        need ? `I need it by ${showDay(need)}.` : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    onClose();
  };

  const option = (active: boolean) =>
    `rounded-lg border text-left transition-colors ${
      active
        ? "border-[#0B1E3B] bg-[#0B1E3B] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950"
        : "border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#0B1E3B] dark:hover:border-slate-400"
    }`;

  return (
    <div className="fixed inset-0 z-[60] bg-[#071326]/75 flex items-end sm:items-center justify-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="estimator-title"
        tabIndex={-1}
        className="chat-window outline-none w-full max-w-4xl max-h-[94dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white grid md:grid-cols-[1fr_20rem]"
      >
        <div className="p-5 sm:p-8 space-y-7">
          <div className="flex items-start justify-between gap-4">
            <h2 id="estimator-title" className="text-2xl font-bold text-[#0B1E3B] dark:text-white">When could it be ready?</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="md:hidden p-2 -m-2">
              <X className="w-6 h-6" />
            </button>
          </div>

          <fieldset>
            <legend className="font-semibold mb-2.5">What do you need?</legend>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(ESTIMATES) as EstimateKey[]).map((k) => {
                const Icon = ICONS[k];
                return (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setScope(1); setAddOns([]); }} className={`${option(kind === k)} flex items-center gap-2.5 px-3.5 py-3 text-sm font-semibold`}>
                    <Icon className="w-5 h-5 shrink-0" /> {ESTIMATES[k].label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-semibold mb-2.5">How much of it?</legend>
            <div className="grid sm:grid-cols-3 gap-2">
              {plan.scopes.map((s, i) => (
                <button key={s.label} type="button" aria-pressed={scope === i} onClick={() => setScope(i)} className={`${option(scope === i)} px-3.5 py-3`}>
                  <span className="block text-sm font-semibold">{s.label}</span>
                  <span className="block text-sm opacity-80">{s.days === null ? "Planned with you" : days(s.days)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-semibold mb-2.5">Anything extra?</legend>
            <div className="flex flex-wrap gap-2">
              {plan.addOns.map((a) => {
                const on = addOns.includes(a);
                return (
                  <button key={a} type="button" aria-pressed={on} onClick={() => setAddOns(on ? addOns.filter((x) => x !== a) : [...addOns, a])} className={`${option(on)} inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium`}>
                    {on && <Check className="w-4 h-4" />} {a}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="need-by" className="block font-semibold mb-2.5">When do you need it? <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span></label>
            <input id="need-by" type="date" min={toDay(today)} value={needBy} onChange={(e) => setNeedBy(e.target.value)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-base" />
          </div>
        </div>

        <div className="bg-[#0B1E3B] text-white p-5 sm:p-8 flex flex-col">
          <button type="button" onClick={onClose} aria-label="Close" className="hidden md:block self-end p-2 -m-2 text-slate-300 hover:text-white">
            <X className="w-6 h-6" />
          </button>
          <div aria-live="polite" className="md:mt-6">
            {ready ? (
              <div key={`${kind}${scope}`} className="circuit-caption">
                <p className="text-slate-300">If we start today, ready by</p>
                <p className="mt-1 text-3xl font-bold leading-tight text-amber-300">{ready.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
                <p className="mt-2 text-slate-300">{days(chosen.days!)}, without weekends. Holidays and extras can add time.</p>
              </div>
            ) : (
              <p className="text-xl font-bold leading-snug">{chosen.note}</p>
            )}

            {spare !== null && need && (
              <div className="mt-6">
                <div className="relative h-2 rounded-full bg-white/15 overflow-hidden" aria-hidden="true">
                  <div className={`h-full rounded-full transition-[width] duration-500 ${spare >= 0 ? "bg-emerald-400" : "bg-amber-400"}`} style={{ width: `${Math.min(100, (chosen.days! / Math.max(available!, 1)) * 100)}%` }} />
                </div>
                <p className="mt-3 font-semibold">
                  {spare > 0 ? `Your date fits, with ${days(spare)} to spare.` : spare === 0 ? "Your date just fits. Please send the request today." : `That is ${days(-spare)} shorter than usual. Send the request and we will tell you if it is possible.`}
                </p>
              </div>
            )}
          </div>
          <div className="mt-auto pt-8">
            <button type="button" onClick={send} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-5 py-3.5">
              Ask for a quote <ArrowRight className="w-4 h-4" />
            </button>
            <p className="mt-3 text-sm text-slate-300">Your choices are filled in on the contact form.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
