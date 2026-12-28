import React, { useEffect, useState } from "react";
import { Calendar, Mail, Menu, Moon, Phone, Search, Sun, X } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { PrimeTechLogo } from "./PrimeTechLogo";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onOpenSearch: () => void;
  onOpenAppointment: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "publication", label: "Publication" },
  { id: "pjsei-journal", label: "Journal" },
  { id: "iot", label: "IoT" },
  { id: "projects", label: "Projects" },
  { id: "patents", label: "Patents & IP" },
  { id: "online-services", label: "Services" },
];

const iconBtn =
  "p-2.5 rounded-lg text-slate-600 hover:text-[#0B1E3B] hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors";

export const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode, onOpenSearch, onOpenAppointment, onNavigate, activeSection }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="hidden md:block bg-[#0B1E3B] text-slate-200 text-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-8 flex items-center justify-between">
          <span>{COMPANY_INFO.motto}</span>
          <div className="flex items-center gap-6">
            <a href={`tel:+91${COMPANY_INFO.contacts[0].rawPhone}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="w-3.5 h-3.5" /> {COMPANY_INFO.contacts[0].phone}
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="w-3.5 h-3.5" /> {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button type="button" onClick={() => go("home")} className="flex items-center gap-2.5 shrink-0" aria-label="Prime Tech Group home">
          <PrimeTechLogo size={42} />
          <span className="font-bold text-lg tracking-tight text-[#0B1E3B] dark:text-white whitespace-nowrap">Prime Tech Group</span>
        </button>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5 text-sm font-medium">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              aria-current={activeSection === id ? "page" : undefined}
              className={`h-16 px-2.5 xl:px-3 border-b-2 whitespace-nowrap transition-colors ${
                activeSection === id
                  ? "border-amber-500 text-[#0B1E3B] dark:text-white"
                  : "border-transparent text-slate-600 hover:text-[#0B1E3B] dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          <button type="button" onClick={onOpenSearch} aria-label="Search" className={iconBtn}>
            <Search className="w-5 h-5" />
          </button>
          <button type="button" onClick={toggleDarkMode} aria-label={darkMode ? "Use light theme" : "Use dark theme"} className={iconBtn}>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => go("contact")}
            className="hidden lg:block ml-2 bg-[#0B1E3B] hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold text-sm px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
          >
            Contact us
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className={`lg:hidden ${iconBtn}`}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 px-4 pb-5 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile" className="divide-y divide-slate-100 dark:divide-slate-800">
            {[{ id: "home", label: "Home" }, ...NAV_ITEMS].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                aria-current={activeSection === id ? "page" : undefined}
                className={`block w-full text-left py-3 text-base ${
                  activeSection === id ? "font-bold text-blue-700 dark:text-blue-300" : "text-slate-800 dark:text-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-2 pt-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenAppointment();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm py-3"
            >
              <Calendar className="w-4 h-4" /> Book a slot
            </button>
            <button type="button" onClick={() => go("contact")} className="rounded-lg bg-[#0B1E3B] dark:bg-blue-700 text-white font-semibold text-sm py-3">
              Contact us
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
