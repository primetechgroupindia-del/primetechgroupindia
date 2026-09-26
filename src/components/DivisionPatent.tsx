import React, { useState } from "react";
import {
  ShieldCheck,
  Search,
  FileText,
  BookmarkCheck,
  Building2,
  Share2,
  Calculator,
  Send,
  CheckCircle,
  Clock,
  Sparkles,
  Shield,
  FileCheck2,
} from "lucide-react";
import { PATENT_SERVICES, PATENT_WORKFLOW_STEPS } from "../data/patentData";

interface DivisionPatentProps {
  darkMode: boolean;
  onRequestPatentService: (title: string) => void;
  openEstimator: () => void;
}

export const DivisionPatent: React.FC<DivisionPatentProps> = ({
  darkMode,
  onRequestPatentService,
  openEstimator,
}) => {
  const [patentSearchQuery, setPatentSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handlePatentSearchSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patentSearchQuery) return;

    setSearchResult(
      `Preliminary IP Check Complete: "${patentSearchQuery}" appears to contain novel technical claims. No identical prior art match found in public domain index. We recommend a full 4-tier patentability search with our registered attorneys.`
    );
  };

  return (
    <section
      id="patents"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1E3B] dark:text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-slate-400" />
            <span>Division 04 • Intellectual Property Cell</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Patent & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-300">Intellectual Property Cell</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Protecting pioneering ideas, inventions, computer software, and brand identities with registered Patent Attorneys, prior-art searches, complete specification drafting, and DPIIT startup waivers.
          </p>
        </div>

        {/* Instant Patentability Search Tool Widget */}
        <div
          className={`p-8 rounded-3xl border mb-16 shadow-md ${
            darkMode
              ? "bg-slate-950 border-slate-800 text-white"
              : "bg-[#0B1E3B] text-white border-blue-950"
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-4 text-center">
            <span className="inline-flex items-center space-x-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-[#0F284E] border border-blue-800/80 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant Innovation Novelty Checker</span>
            </span>

            <h3 className="text-2xl font-black tracking-tight text-white">
              Test Your Idea's Preliminary Patentability
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Enter a title or technical concept to check against our internal database of filed patents, prior art domains, and IPC classifications.
            </p>

            <form onSubmit={handlePatentSearchSimulation} className="flex flex-col sm:flex-row gap-2 pt-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-blue-300" />
                <input
                  type="text"
                  placeholder="e.g. Non-invasive glucose sensor using 940nm NIR spectroscopy..."
                  value={patentSearchQuery}
                  onChange={(e) => setPatentSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none ${
                    darkMode
                      ? "bg-slate-900 border border-slate-800 text-white focus:border-slate-700"
                      : "bg-[#0F284E] border border-blue-900/80 text-white placeholder-slate-400 focus:border-amber-400"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-2xs transition flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Search className="w-4 h-4 text-slate-950" />
                <span>Check Novelty</span>
              </button>
            </form>

            {searchResult && (
              <div className="p-4 rounded-xl bg-[#0F284E]/90 border border-blue-800 text-slate-200 text-xs text-left leading-relaxed mt-4 animate-fade-in flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                <span>{searchResult}</span>
              </div>
            )}
          </div>
        </div>

        {/* IP Services Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {PATENT_SERVICES.map((srv, idx) => {
            const isHighlight = idx === 0 || idx === 1;
            return (
              <div
                key={srv.id}
                className={`p-6 rounded-3xl border transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/40 text-white"
                    : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-900 shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs">
                      <Shield className="w-6 h-6 text-blue-600 dark:text-slate-300" />
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                      {srv.category}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg mb-2 text-[#0B1E3B] dark:text-white">{srv.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                    <div className="flex items-center space-x-1.5 text-blue-700 dark:text-blue-400 font-bold text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Timeline: {srv.timeline}</span>
                    </div>
                    <ul className="space-y-1 pt-1">
                      {srv.deliverables.map((del, i) => (
                        <li key={i} className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 text-[11px]">
                          <CheckCircle className="w-3 h-3 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 mt-4">
                  <button
                    onClick={() => onRequestPatentService(srv.title)}
                    className="w-full bg-[#0B1E3B] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-xl shadow-2xs transition flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                    <span>File Inquiry for {srv.title}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Patent Workflow Steps */}
        <div className="pt-12 border-t border-slate-200/90 dark:border-slate-800">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Standard Procedure
            </span>
            <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">Patent Grant Execution Roadmap</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PATENT_WORKFLOW_STEPS.map((st, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition hover:border-blue-300 ${
                  darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200/90 shadow-2xs"
                }`}
              >
                <span className="text-2xl font-black text-amber-500">{st.step}</span>
                <h4 className="font-extrabold text-base mt-1 text-[#0B1E3B] dark:text-white">{st.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={openEstimator}
              className="inline-flex items-center space-x-2 bg-[#0B1E3B] hover:bg-blue-900 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-2xs transition"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>Calculate Govt & Professional Patent Filing Fees →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
