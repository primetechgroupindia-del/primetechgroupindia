import React from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Home } from "lucide-react";
import { SITE_ROUTES, routeById } from "../routes";

interface PageShellProps {
  pageId: string;
  darkMode: boolean;
  onNavigate: (id: string) => void;
  children: React.ReactNode;
}

/**
 * Common frame for every inner page:
 * breadcrumb + back button on top, previous/next page cards at the bottom.
 */
export const PageShell: React.FC<PageShellProps> = ({ pageId, darkMode, onNavigate, children }) => {
  const route = routeById(pageId);
  const idx = SITE_ROUTES.findIndex((r) => r.id === pageId);
  const prev = idx > 0 ? SITE_ROUTES[idx - 1] : null;
  const next = idx < SITE_ROUTES.length - 1 ? SITE_ROUTES[idx + 1] : null;

  const muted = darkMode ? "text-slate-400" : "text-slate-500";
  const card = darkMode
    ? "bg-[#0B1E3B]/70 border-blue-900/60 hover:border-amber-400/70 text-slate-100"
    : "bg-white border-slate-200 hover:border-blue-400 text-slate-900";

  return (
    <div className="page-enter">
      {/* Breadcrumb bar */}
      <div className={`pt-8 pb-3 ${darkMode ? "bg-[#071326]" : "bg-[#F8FAFC]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs font-semibold ${muted}`}>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-1 hover:text-amber-500 transition"
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className={darkMode ? "text-amber-300" : "text-blue-700"}>{route?.label}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate("home")}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition ${
              darkMode
                ? "border-blue-800 text-slate-200 hover:border-amber-400 hover:text-amber-300"
                : "border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-700"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
        </div>
      </div>

      {children}

      {/* Previous / Next page */}
      <div className={`py-10 ${darkMode ? "bg-[#071326]" : "bg-[#F8FAFC]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigate(prev.id)}
              className={`text-left rounded-2xl border p-5 transition shadow-sm ${card}`}
            >
              <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 ${muted}`}>
                <ArrowLeft className="w-3.5 h-3.5" /> Previous page
              </span>
              <span className="block mt-1 text-base font-black">{prev.label}</span>
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button
              type="button"
              onClick={() => onNavigate(next.id)}
              className={`text-left sm:text-right rounded-2xl border p-5 transition shadow-sm ${card}`}
            >
              <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 sm:justify-end ${muted}`}>
                Next page <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="block mt-1 text-base font-black">{next.label}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageShell;
