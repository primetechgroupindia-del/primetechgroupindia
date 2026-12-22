import React, { Suspense, lazy } from "react";
import {
  Cpu,
  Bot,
  Wifi,
  FileText,
  ShieldCheck,
  Building,
  Zap,
  Microscope,
  ArrowRight,
  Sparkles,
  Layers,
  Award,
  CheckCircle2,
  BookOpen,
  Send,
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { PrimeTechLogo } from "./PrimeTechLogo";

const Hero3D = lazy(() => import("./Hero3D"));

interface HeroSectionProps {
  darkMode?: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenEstimator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  darkMode = false,
  onNavigate,
  onOpenEstimator,
}) => {
  const quickDivisions = [
    { label: "PrimeTech Publication", id: "publication", icon: BookOpen },
    { label: "PJSEI Research Journal", id: "pjsei-journal", icon: FileText },
    { label: "Prime IoT & Embedded", id: "iot", icon: Wifi },
    { label: "Engineering Projects", id: "projects", icon: Cpu },
    { label: "Patent & IP Cell", id: "patents", icon: ShieldCheck },
    { label: "Online Research Services", id: "online-services", icon: Award },
  ];

  const floatingTags = [
    { label: "PJSEI Research Journal (Vol. 1, Iss. 1)", icon: FileText },
    { label: "Artificial Intelligence", icon: Bot },
    { label: "IoT & Embedded Systems", icon: Wifi },
    { label: "Robotics & Automation", icon: Zap },
    { label: "PrimeTech Publications & ISBN", icon: BookOpen },
    { label: "Patents & IP Cell", icon: ShieldCheck },
    { label: "IEEE & Scopus Research", icon: FileText },
    { label: "Smart EV & Energy Systems", icon: Building },
    { label: "R&D Prototyping", icon: Microscope },
  ];

  return (
    <section
      id="home"
      className={`relative pt-20 sm:pt-24 pb-16 md:pb-24 overflow-hidden transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9] text-slate-900"
      }`}
    >
      {/* 3D animated scene (decorative) */}
      <Suspense fallback={null}>
        <Hero3D darkMode={darkMode} />
      </Suspense>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e120_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e120_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Soft Ambient Radial Accents */}
      <div className="absolute top-10 left-1/3 -translate-x-1/2 w-[36rem] h-[22rem] bg-blue-600/[0.05] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-1/3 w-[30rem] h-[20rem] bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prime Tech Group Official Logo & Motto Pill */}
        <div className="flex flex-col items-center justify-center mb-6 space-y-3">
          <div className="relative group cursor-pointer transition transform hover:scale-105 fx-float" onClick={() => onNavigate("about")}>
            <PrimeTechLogo size={104} />
          </div>

          <div
            className={`inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border shadow-xs transition ${
              darkMode
                ? "bg-slate-900 border-slate-800 text-slate-200"
                : "bg-white border-amber-200/90 text-slate-800 shadow-2xs"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="font-black text-[#0B1E3B] dark:text-white">Prime Tech Group</span>
            <span className="text-amber-300">•</span>
            <span className="tracking-wide uppercase text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
              Inform • Innovate • Inspire
            </span>
          </div>
        </div>

        {/* Main Headline & Description */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] text-[#0B1E3B] dark:text-white">
            Empowering Innovation Through{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-200">
              Engineering, Research & Publication
            </span>
          </h1>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            Prime Tech Group delivers cutting-edge IoT solutions, multi-disciplinary engineering projects, ISBN academic publications, patent filing consultancy, and expert research services for students, researchers, and innovators.
          </p>

          {/* Interactive Quick Division Action Buttons */}
          <div className="pt-3 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {quickDivisions.map((div) => {
              const Icon = div.icon;
              return (
                <button
                  key={div.id}
                  onClick={() => onNavigate(div.id)}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center space-x-2 transition shadow-2xs hover:-translate-y-0.5 ${
                    darkMode
                      ? "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200"
                      : "bg-white hover:bg-blue-50/70 border-slate-300/80 text-slate-800 hover:text-[#0B1E3B] hover:border-blue-400"
                  }`}
                >
                  <Icon className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  <span>{div.label}</span>
                </button>
              );
            })}

            <button
              onClick={() => onNavigate("contact")}
              className="bg-[#0B1E3B] hover:bg-blue-900 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center space-x-2 shadow-sm transition hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>Contact Us</span>
            </button>
          </div>

          {/* Interactive Project Estimator Launcher Bar */}
          <div className="pt-2">
            <button
              onClick={onOpenEstimator}
              className={`inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-xl border transition shadow-2xs ${
                darkMode
                  ? "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white"
                  : "bg-gradient-to-r from-amber-50/80 to-blue-50/80 hover:from-amber-100 hover:to-blue-100 border-amber-200/70 text-slate-800 hover:text-blue-950"
              }`}
            >
              <Award className="w-4 h-4 text-amber-600" />
              <span>Interactive Project & Publication Timeline Estimator →</span>
            </button>
          </div>
        </div>

        {/* Interactive Domain Discovery Chips */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {floatingTags.map((tag, idx) => {
            const TagIcon = tag.icon;
            return (
              <span
                key={idx}
                className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium border transition cursor-default ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700"
                    : "bg-white border-slate-200/90 text-slate-700 shadow-2xs hover:border-blue-300 hover:text-blue-900"
                }`}
              >
                <TagIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>{tag.label}</span>
              </span>
            );
          })}
        </div>

        {/* Metrics Grid Banner */}
        <div className="mt-14 pt-8 border-t border-slate-200/90 dark:border-slate-800 grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition group ${
                darkMode
                  ? "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  : "bg-white border-slate-200/90 hover:border-blue-300 shadow-2xs"
              }`}
            >
              <div className="text-2xl sm:text-3xl font-black text-[#0B1E3B] dark:text-white group-hover:scale-105 transition-transform">
                {stat.count}
              </div>
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
                {stat.label}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Standard Highlights Bar - Clean & Free of ISO Number */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Academic & Industry Standards</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>DPIIT & MSME Recognized</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>ISBN-Registered Academic Publications</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Registered Indian Patent Practitioners</span>
          </span>
        </div>
      </div>
    </section>
  );
};
