import React, { createContext, useCallback, useContext, useState } from "react";
import { X } from "lucide-react";

/* ---------- theme tokens ---------- */
export interface Tokens {
  dark: boolean;
  page: string;
  card: string;
  cardSoft: string;
  text: string;
  muted: string;
  input: string;
  border: string;
  hover: string;
  accent: string;
}

export const makeTokens = (dark: boolean): Tokens =>
  dark
    ? {
        dark,
        page: "bg-[#050d1c] text-slate-100",
        card: "bg-[#0B1E3B] border border-blue-900/60",
        cardSoft: "bg-[#0a1a33] border border-blue-900/40",
        text: "text-slate-100",
        muted: "text-slate-400",
        input:
          "bg-[#071326] border border-blue-900 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-amber-400/60 focus:border-amber-400",
        border: "border-blue-900/60",
        hover: "hover:bg-white/5",
        accent: "text-amber-300",
      }
    : {
        dark,
        page: "bg-slate-100 text-slate-900",
        card: "bg-white border border-slate-200",
        cardSoft: "bg-slate-50 border border-slate-200",
        text: "text-slate-900",
        muted: "text-slate-500",
        input:
          "bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500",
        border: "border-slate-200",
        hover: "hover:bg-slate-50",
        accent: "text-blue-700",
      };

const ThemeCtx = createContext<Tokens>(makeTokens(false));
export const ThemeProvider = ThemeCtx.Provider;
export const useT = () => useContext(ThemeCtx);

export const inputBase = "w-full rounded-lg px-3 py-2 text-sm outline-none transition";

/* ---------- buttons ---------- */
type Variant = "primary" | "secondary" | "danger" | "ghost" | "success";
export const Btn: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; small?: boolean }
> = ({ variant = "secondary", small, className = "", children, ...rest }) => {
  const t = useT();
  const v: Record<Variant, string> = {
    primary: "bg-blue-700 hover:bg-blue-800 text-white",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    ghost: t.dark ? "hover:bg-white/10 text-slate-200" : "hover:bg-slate-100 text-slate-700",
    secondary: t.dark ? "bg-white/10 hover:bg-white/20 text-slate-100" : "bg-slate-100 hover:bg-slate-200 text-slate-800",
  };
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-bold transition disabled:opacity-40 disabled:cursor-not-allowed ${
        small ? "px-2.5 py-1.5 text-xs" : "px-4 py-2 text-sm"
      } ${v[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const t = useT();
  return <div className={`rounded-2xl p-5 ${t.card} ${className}`}>{children}</div>;
};

export const Badge: React.FC<{ children: React.ReactNode; tone?: "blue" | "amber" | "green" | "red" | "gray" }> = ({
  children,
  tone = "gray",
}) => {
  const m = {
    blue: "bg-blue-100 text-blue-800",
    amber: "bg-amber-100 text-amber-800",
    green: "bg-emerald-100 text-emerald-800",
    red: "bg-red-100 text-red-800",
    gray: "bg-slate-200 text-slate-700",
  };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${m[tone]}`}>{children}</span>;
};

export const PageTitle: React.FC<{ title: string; subtitle?: string; right?: React.ReactNode }> = ({ title, subtitle, right }) => {
  const t = useT();
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl font-black">{title}</h1>
        {subtitle && <p className={`text-sm mt-1 ${t.muted}`}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
};

/* ---------- modal ---------- */
export const Modal: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}> = ({ title, onClose, children, footer, wide }) => {
  const t = useT();
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 bg-black/60" onMouseDown={onClose}>
      <div
        className={`w-full ${wide ? "max-w-4xl" : "max-w-xl"} max-h-[92vh] flex flex-col rounded-2xl shadow-2xl ${t.card} ${t.text}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between px-5 py-3 border-b ${t.border}`}>
          <h3 className="font-black">{title}</h3>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-black/10" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
        {footer && <div className={`px-5 py-3 border-t flex justify-end gap-2 ${t.border}`}>{footer}</div>}
      </div>
    </div>
  );
};

/* ---------- confirm dialog ---------- */
type ConfirmFn = (message: string, opts?: { confirmLabel?: string; danger?: boolean }) => Promise<boolean>;
const ConfirmCtx = createContext<ConfirmFn>(async () => true);
export const useConfirm = () => useContext(ConfirmCtx);

export const ConfirmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<{ message: string; confirmLabel: string; danger: boolean; resolve: (v: boolean) => void } | null>(null);
  const confirm = useCallback<ConfirmFn>(
    (message, opts) =>
      new Promise<boolean>((resolve) =>
        setState({ message, confirmLabel: opts?.confirmLabel || "Confirm", danger: opts?.danger ?? true, resolve })
      ),
    []
  );
  const close = (v: boolean) => {
    state?.resolve(v);
    setState(null);
  };
  return (
    <ConfirmCtx.Provider value={confirm}>
      {children}
      {state && (
        <Modal
          title="Please confirm"
          onClose={() => close(false)}
          footer={
            <>
              <Btn onClick={() => close(false)}>Cancel</Btn>
              <Btn variant={state.danger ? "danger" : "primary"} onClick={() => close(true)}>
                {state.confirmLabel}
              </Btn>
            </>
          }
        >
          <p className="text-sm">{state.message}</p>
        </Modal>
      )}
    </ConfirmCtx.Provider>
  );
};

/* ---------- toast ---------- */
export const Toast: React.FC<{ message: string; tone?: "ok" | "error"; onDone: () => void }> = ({ message, tone = "ok", onDone }) => {
  React.useEffect(() => {
    const id = window.setTimeout(onDone, 3200);
    return () => window.clearTimeout(id);
  }, [message]);
  return (
    <div
      className={`fixed bottom-5 right-5 z-[300] px-4 py-3 rounded-xl shadow-2xl text-sm font-bold text-white ${
        tone === "ok" ? "bg-emerald-600" : "bg-red-600"
      }`}
    >
      {message}
    </div>
  );
};
