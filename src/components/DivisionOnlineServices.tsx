import React from "react";
import {
  Globe2,
  FileSpreadsheet,
  BookMarked,
  CheckCircle,
  GraduationCap,
  Cpu,
  Box,
  Code,
  Award,
  Send,
  Coins,
  Wrench,
  Users,
  Compass,
  Sparkles,
} from "lucide-react";
import { ONLINE_SERVICES, CONSULTANCY_SERVICES } from "../data/onlineServicesData";

interface DivisionOnlineServicesProps {
  darkMode: boolean;
  onRequestService: (serviceName: string) => void;
}

export const DivisionOnlineServices: React.FC<DivisionOnlineServicesProps> = ({
  darkMode,
  onRequestService,
}) => {
  return (
    <section
      id="online-services"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1E3B] dark:text-slate-300">
            <Globe2 className="w-3.5 h-3.5 text-blue-600 dark:text-slate-400" />
            <span>Division 05 • Digital Solutions & Training</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Online Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-300">Services & Training</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            High-speed technical execution for assignments, IEEE paper formatting, official Turnitin plagiarism removal, CAD 3D modeling, web/app software engineering, and industry-recognized student internships.
          </p>
        </div>

        {/* 8 Online Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {ONLINE_SERVICES.map((srv, idx) => {
            const isFeatured = idx === 0 || idx === 2;
            return (
              <div
                key={srv.id}
                className={`p-6 rounded-3xl border transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                  isFeatured ? "lg:col-span-2" : ""
                } ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/40 text-white"
                    : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-900 shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs">
                      <FileSpreadsheet className="w-6 h-6 text-blue-600 dark:text-slate-300" />
                    </div>
                    {srv.popularTag && (
                      <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shadow-2xs">
                        {srv.popularTag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-lg mb-2 text-[#0B1E3B] dark:text-white">{srv.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="text-[10px] font-extrabold uppercase text-blue-700 dark:text-blue-400 block mb-1">
                      Deliverables:
                    </span>
                    {srv.deliverables.map((del, i) => (
                      <div key={i} className="flex items-center space-x-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                        <CheckCircle className="w-3 h-3 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 mt-4">
                  <button
                    onClick={() => onRequestService(srv.title)}
                    className="w-full bg-[#0B1E3B] hover:bg-blue-900 text-white font-extrabold text-xs py-3 rounded-xl shadow-2xs transition flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                    <span>Request Service</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Research & Consultancy Subsection */}
        <div id="consultancy" className="pt-12 border-t border-slate-200/90 dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Institutional & Academic Mentorship
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
              Research & Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-900 dark:from-blue-400 dark:to-indigo-300">Consultancy</span>
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              Providing technical consultation, research grant proposal writing, turnkey lab setup, and Faculty Development Programs (FDP).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTANCY_SERVICES.map((cons, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition hover:border-blue-300 ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/90 shadow-2xs"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center mb-3 shadow-2xs">
                  <Compass className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="font-extrabold text-base mb-2 text-[#0B1E3B] dark:text-white">{cons.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cons.desc}
                </p>
                <button
                  onClick={() => onRequestService(`Consultancy: ${cons.title}`)}
                  className="text-xs font-bold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mt-4 inline-block transition"
                >
                  Schedule Consultation →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
