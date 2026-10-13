import React from "react";
import {
  Target,
  Eye,
  Zap,
  Award,
  CheckCircle2,
  Building2,
  Globe2,
  Cpu,
  BookOpen,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import { CORE_PILLARS, COMPANY_INFO } from "../data/companyData";
import { PrimeTechLogo } from "./PrimeTechLogo";

interface AboutSectionProps {
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  darkMode,
  onNavigate,
}) => {
  const specializedDomains = [
    "Engineering & Innovation",
    "IoT Development",
    "Product Design & 3D Printing",
    "Applied Research & Simulation",
    "IEEE & Scopus Research Papers",
    "Patent & IP Support Cell",
    "Academic & Technical Consultancy",
    "Hands-on Skill Development",
  ];

  return (
    <section
      id="about"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-900 text-slate-100" : "bg-[#F8FAFC] text-slate-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0B1E3B] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 px-3.5 py-1 rounded-full">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-900 dark:from-blue-400 dark:to-indigo-300">Prime Tech Group</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            A multidisciplinary organization driven by a passion for technical excellence,
            intellectual property generation, and educational empowerment across India and beyond.
          </p>
        </div>

        {/* Company Intro & Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-16">
          {/* Main Hero Bento Card */}
          <div
            className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl border transition-all duration-300 glass-panel relative overflow-hidden flex flex-col justify-between ${
              darkMode
                ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/40 text-slate-100"
                : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-800 shadow-2xs"
            }`}
          >
            <div className="absolute -right-10 -top-10 w-48 h-48 bg-blue-500/[0.06] rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center space-x-3">
                <PrimeTechLogo size={52} />
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 px-3 py-1 rounded-full">
                  <Building2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Integrated Engineering Hub</span>
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B1E3B] dark:text-white leading-tight">
                Pioneering End-to-End Technology, Research & Innovation Ecosystems
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                Prime Tech Group was established with the unified vision of bridging the gap between theoretical academia, hardware engineering, patent law, and scholarly research. We serve as an integrated catalyst for BTech, MTech, and PhD scholars, university faculty, researchers, and high-tech startups.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                Whether developing multi-layer IoT schematics, filing patent claims with the Indian Patent Office, formatting IEEE double-column papers, or conducting national skill bootcamps, Prime Tech Group upholds strict standards of quality, transparency, and innovation.
              </p>
            </div>

            {/* Specialized Areas Badges inside Bento Card */}
            <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800/80 relative z-10">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Core Focus Disciplines:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                {specializedDomains.map((domain, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center space-x-2 text-xs font-medium p-2.5 rounded-xl border transition ${
                      darkMode
                        ? "bg-slate-800/80 border-slate-700/80 text-slate-200 hover:border-blue-500/40"
                        : "bg-blue-50/40 border-blue-100/90 text-slate-800 hover:border-blue-300 shadow-2xs"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="truncate">{domain}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mission & Vision Bento Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* Mission Bento Card */}
            <div
              className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 glass-panel relative overflow-hidden flex-1 ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/50 text-white"
                  : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-900 shadow-2xs"
              }`}
            >
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-600/[0.06] rounded-full blur-xl pointer-events-none" />
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/80 text-blue-700 dark:text-blue-400 flex items-center justify-center mb-4 shadow-2xs">
                <Target className="w-6 h-6 text-blue-700" />
              </div>
              <h4 className="text-xl font-black mb-2 text-[#0B1E3B] dark:text-white">Our Mission</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Empowering innovation through technology, education, and research by providing accessible engineering prototypes, patent cell guidance, and high-impact research publication channels.
              </p>
            </div>

            {/* Vision Bento Card */}
            <div
              className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 glass-panel relative overflow-hidden flex-1 ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800 hover:border-amber-500/50 text-white"
                  : "bg-white border-slate-200/90 hover:border-amber-300 text-slate-900 shadow-2xs"
              }`}
            >
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-500/[0.06] rounded-full blur-xl pointer-events-none" />
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center mb-4 shadow-2xs">
                <Eye className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="text-xl font-black mb-2 text-[#0B1E3B] dark:text-white">Our Vision</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                To become India's leading multidisciplinary engineering, research, and patent organization recognized globally for pioneering solutions and intellectual property creation.
              </p>
            </div>
          </div>
        </div>

        {/* Core Pillars Bento Grid */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
              Our 5 Pillar Divisions
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                  darkMode
                    ? "bg-slate-900/70 border-slate-800/90 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5"
                    : "bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-md shadow-2xs"
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center mb-3">
                    <Zap className="w-5 h-5 text-amber-500" />
                  </div>
                  <h4 className="font-extrabold text-sm mb-1.5 text-[#0B1E3B] dark:text-white">{pillar.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/60 text-[11px] font-bold text-blue-700 dark:text-blue-400 flex items-center space-x-1">
                  <span>Explore Division</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
