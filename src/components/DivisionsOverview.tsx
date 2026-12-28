import React from "react";
import { ArrowRight, BookOpen, Cpu, FileText, Globe, Lightbulb, ShieldCheck } from "lucide-react";

const ITEMS = [
  { id: "publication", icon: BookOpen, title: "PrimeTech Publication", text: "Textbooks, question banks and monographs, with ISBN, typesetting and print." },
  { id: "pjsei-journal", icon: FileText, title: "PJSEI Journal", text: "Our peer-reviewed journal of science, engineering and innovation." },
  { id: "iot", icon: Cpu, title: "Prime IoT", text: "Embedded systems, PCB design, firmware and industrial automation." },
  { id: "projects", icon: Lightbulb, title: "Engineering Projects", text: "Project guidance for Diploma, BE/BTech, MTech and MSc students." },
  { id: "patents", icon: ShieldCheck, title: "Patents & IP", text: "Prior-art search, drafting and filing for patents, trademarks and copyright." },
  { id: "online-services", icon: Globe, title: "Online Services", text: "Paper formatting, thesis guidance, CAD, software and training." },
];

/** Landing-page list: every row opens its own page. */
export const DivisionsOverview: React.FC<{ onNavigate: (id: string) => void; onOpenEstimator: () => void }> = ({ onNavigate, onOpenEstimator }) => (
  <section className="py-14 lg:py-20 bg-[#F8FAFC] dark:bg-[#071326]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12">
      <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
        <h2 className="text-3xl font-bold tracking-tight text-[#0B1E3B] dark:text-white">What we do</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Six divisions work together, so one idea can go from prototype to patent to published paper with the same team.
        </p>
        <button type="button" onClick={onOpenEstimator} className="mt-5 font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4">
          Estimate how long your project will take
        </button>
      </div>
      <ul className="flow-line relative lg:col-span-8">
        {ITEMS.map(({ id, icon: Icon, title, text }) => (
          <li key={id} className="flow-step relative pl-16 sm:pl-20">
            <button type="button" onClick={() => onNavigate(id)} className="group w-full text-left py-6 lg:py-8 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
              <span className="flow-dot absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <span className="flex-1 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-5 sm:items-baseline">
                <span className="block text-xl font-bold text-[#0B1E3B] dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300">{title}</span>
                <span className="block text-sm sm:text-base text-slate-600 dark:text-slate-400">{text}</span>
              </span>
              <ArrowRight className="w-5 h-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-700" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default DivisionsOverview;
