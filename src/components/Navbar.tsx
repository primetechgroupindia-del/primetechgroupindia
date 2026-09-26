import React, { useState, useEffect } from "react";
import {
  Cpu,
  BookOpen,
  ShieldCheck,
  FileText,
  Search,
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  UserCheck,
  Sparkles,
  ArrowRight,
  Send,
  Calendar,
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { PrimeTechLogo } from "./PrimeTechLogo";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode?: () => void;
  onOpenSearch: () => void;
  onOpenPortals: () => void;
  onOpenAppointment: () => void;
  onOpenDomainModal?: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode = false,
  toggleDarkMode,
  onOpenSearch,
  onOpenPortals,
  onOpenAppointment,
  onOpenDomainModal,
  onNavigate,
  activeSection = "home",
  setActiveSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "publication", label: "PrimeTech Publication" },
    { id: "pjsei-journal", label: "PJSEI Journal" },
    { id: "iot", label: "Prime IoT" },
    { id: "projects", label: "Engineering Projects" },
    { id: "patents", label: "Patent & IP" },
    { id: "online-services", label: "Online Services" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (id: string) => {
    if (setActiveSection) {
      setActiveSection(id);
    }
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-xl"
            : "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-md"
          : darkMode
          ? "bg-slate-950/80 backdrop-blur-sm"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      {/* Top Banner Bar - Clean Branding & Tagline (No Contacts / No ISO) */}
      <div
        className={`border-b text-[11px] sm:text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center transition-colors ${
          darkMode
            ? "bg-[#071326] border-slate-800 text-slate-300"
            : "bg-[#0B1E3B] border-blue-950 text-slate-200"
        }`}
      >
        <div className="flex items-center space-x-2 sm:space-x-3 overflow-hidden whitespace-nowrap">
          <span className="flex items-center space-x-1.5 font-black text-white tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>PRIME TECH GROUP</span>
          </span>
          <span className="text-blue-300/40">•</span>
          <span className="text-amber-300 font-bold uppercase tracking-wider text-[10px] sm:text-[11px]">
            Inform • Innovate • Inspire
          </span>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <button
            onClick={() => handleNavClick("publication")}
            className="text-slate-200 hover:text-amber-300 transition text-[11px] font-semibold hidden md:inline-flex items-center space-x-1"
          >
            <BookOpen className="w-3 h-3 text-amber-400" />
            <span>PrimeTech Publication Desk</span>
          </button>
          <span className="text-blue-300/40 hidden md:inline">|</span>
          <button
            onClick={() => handleNavClick("contact")}
            className="text-white hover:text-amber-300 font-bold text-[11px] flex items-center space-x-1 transition"
          >
            <span>Contact Desk</span>
            <ArrowRight className="w-3 h-3 text-amber-400" />
          </button>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center space-x-3 text-left group focus:outline-none flex-shrink-0"
        >
          <div className="relative flex items-center justify-center transition transform group-hover:scale-105">
            <PrimeTechLogo size={46} />
          </div>
          <div>
            <div className="font-black text-lg sm:text-xl tracking-tight leading-none text-slate-950 dark:text-white flex items-center space-x-1.5">
              <span>PRIME TECH GROUP</span>
            </div>
            <p className="text-[10px] text-amber-600 dark:text-amber-400 font-extrabold tracking-wider uppercase mt-0.5">
              Inform • Innovate • Inspire
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1 text-xs font-semibold">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-xl transition-all whitespace-nowrap font-bold ${
                  isActive
                    ? "bg-[#0B1E3B] text-white font-black shadow-xs"
                    : "text-slate-800 dark:text-slate-200 hover:text-blue-900 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
          {/* Global Search Button */}
          <button
            onClick={onOpenSearch}
            title="Search Projects, Publications, Patents, Research"
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700 transition"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Theme Option Segmented Toggle: Light / Dark */}
          {toggleDarkMode && (
            <>
              {/* Desktop & Tablet Segmented Pill */}
              <div
                className={`hidden sm:inline-flex items-center p-0.5 rounded-xl border transition ${
                  darkMode
                    ? "bg-[#071326] border-blue-900/80 text-slate-300"
                    : "bg-slate-100 border-slate-300/80 text-slate-700"
                }`}
                role="group"
                aria-label="Theme Mode Selection"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (darkMode) toggleDarkMode();
                  }}
                  className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    !darkMode
                      ? "bg-white text-amber-700 shadow-2xs border border-slate-200/90"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Switch to Light Theme"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!darkMode) toggleDarkMode();
                  }}
                  className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    darkMode
                      ? "bg-[#0B1E3B] text-amber-300 shadow-2xs border border-blue-800"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                  title="Switch to Dark Theme"
                >
                  <Moon className="w-3.5 h-3.5 text-blue-400" />
                  <span>Dark</span>
                </button>
              </div>

              {/* Compact Mobile Toggle Icon Button */}
              <button
                type="button"
                onClick={toggleDarkMode}
                title={darkMode ? "Switch to Light Theme" : "Switch to Dark Theme"}
                className="sm:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400 border border-slate-200 dark:border-slate-700"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-800" />}
              </button>
            </>
          )}

          {/* Quick Book Consultation CTA */}
          <button
            onClick={onOpenAppointment}
            className="hidden sm:flex items-center space-x-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300/80 font-bold text-xs px-3.5 py-2 rounded-xl transition whitespace-nowrap shadow-2xs"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-600" />
            <span>Consultation</span>
          </button>

          {/* Contact Us Direct Button */}
          <button
            onClick={() => handleNavClick("contact")}
            className="hidden md:flex items-center space-x-1.5 bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-xs px-4 py-2 rounded-xl shadow-xs transition hover:-translate-y-0.5 whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5 text-amber-400" />
            <span>Contact Us</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Interactive Quick Horizontal Bar for Fast Jumping across Divisions */}
      <div
        className={`border-t border-b px-3 py-1.5 flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap scrollbar-none text-xs font-semibold ${
          darkMode
            ? "bg-slate-900/95 border-slate-800 text-slate-300"
            : "bg-[#F1F5F9] border-slate-300/80 text-slate-800 shadow-2xs"
        }`}
      >
        <span className="text-[10px] font-black uppercase tracking-wider text-[#0B1E3B] dark:text-amber-400 px-2 flex-shrink-0">
          Divisions:
        </span>
        {navItems.map((item) => (
          <button
            key={`subtab-${item.id}`}
            onClick={() => handleNavClick(item.id)}
            className={`px-3 py-1 rounded-lg transition text-xs flex-shrink-0 ${
              activeSection === item.id
                ? "bg-[#0B1E3B] text-white font-black shadow-xs"
                : "hover:bg-blue-100/70 text-slate-700 font-bold hover:text-[#0B1E3B] dark:hover:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden border-b px-4 py-4 space-y-3 transition-all ${
            darkMode
              ? "bg-slate-950 border-slate-800 text-slate-200"
              : "bg-white border-slate-200 text-slate-800 shadow-xl"
          }`}
        >
          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2.5 rounded-xl transition ${
                  activeSection === item.id
                    ? "bg-slate-900 text-white font-bold"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Theme Selector */}
          {toggleDarkMode && (
            <div className="pt-2">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                  {darkMode ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-600" />}
                  <span>Appearance Theme</span>
                </span>
                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (darkMode) toggleDarkMode();
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 ${
                      !darkMode
                        ? "bg-white text-slate-950 shadow-xs border border-slate-200"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Sun className="w-3 h-3 text-amber-500" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!darkMode) toggleDarkMode();
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 ${
                      darkMode
                        ? "bg-[#0B1E3B] text-amber-300 shadow-xs border border-blue-800"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <Moon className="w-3 h-3 text-blue-400" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 flex items-center justify-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment Slot</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPortals();
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 flex items-center justify-center space-x-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Student & Admin Portals</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick("contact");
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl flex items-center justify-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5 text-emerald-400" />
              <span>Go to Contact Us Section</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
