import React from "react";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Cpu,
  FileText,
  Globe,
  Lightbulb,
  Mail,
  ShieldCheck,
} from "lucide-react";

interface DivisionsOverviewProps {
  darkMode: boolean;
  onNavigate: (id: string) => void;
}

const ITEMS = [
  { id: "about", icon: Building2, title: "About Us", text: "Who we are, our mission and how Prime Tech Group works." },
  { id: "publication", icon: BookOpen, title: "PrimeTech Publication", text: "Book publishing with ISBN support for authors and institutions." },
  { id: "pjsei-journal", icon: FileText, title: "PJSEI Journal", text: "Prime Journal of Science, Engineering & Innovation." },
  { id: "iot", icon: Cpu, title: "Prime IoT", text: "IoT and embedded systems development and solutions." },
  { id: "projects", icon: Lightbulb, title: "Engineering Projects", text: "BE/BTech & MTech project guidance across domains." },
  { id: "patents", icon: ShieldCheck, title: "Patent & IP", text: "Patent search, drafting and filing consultancy." },
  { id: "online-services", icon: Globe, title: "Online Services", text: "Research and academic support services online." },
  { id: "contact", icon: Mail, title: "Contact Us", text: "Talk to our desk and send your requirement." },
];

/** Landing-page grid: every card opens its own page. */
export const DivisionsOverview: React.FC<DivisionsOverviewProps> = ({ darkMode, onNavigate }) => (
  <section className={`py-20 ${darkMode ? "bg-[#071326]" : "bg-[#F8FAFC]"}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-xs font-black uppercase tracking-widest ${darkMode ? "text-amber-400" : "text-blue-700"}`}>
          Explore
        </span>
        <h2 className="text-3xl sm:text-4xl font-black mt-2">Our Divisions</h2>
        <p className={`mt-3 text-sm sm:text-base ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Choose a division to open its dedicated page.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ITEMS.map(({ id, icon: Icon, title, text }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`group text-left rounded-2xl border p-6 shadow-sm transition ${
              darkMode
                ? "bg-[#0B1E3B]/70 border-blue-900/60 hover:border-amber-400/70"
                : "bg-white border-slate-200 hover:border-blue-400"
            }`}
          >
            <span
              className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                darkMode ? "bg-blue-900/50 text-amber-300" : "bg-blue-50 text-blue-700"
              }`}
            >
              <Icon className="w-6 h-6" />
            </span>
            <h3 className="font-black text-base">{title}</h3>
            <p className={`mt-1.5 text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{text}</p>
            <span className={`mt-4 inline-flex items-center gap-1 text-xs font-bold ${darkMode ? "text-amber-300" : "text-blue-700"}`}>
              Open page
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default DivisionsOverview;
