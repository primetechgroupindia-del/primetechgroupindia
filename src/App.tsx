import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { DivisionIoT } from "./components/DivisionIoT";
import { DivisionProjects } from "./components/DivisionProjects";
import { DivisionPublication } from "./components/DivisionPublication";
import { JournalSection } from "./components/JournalSection";
import { DivisionPatent } from "./components/DivisionPatent";
import { DivisionOnlineServices } from "./components/DivisionOnlineServices";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ChatbotDrawer } from "./components/ChatbotDrawer";
import { EstimatorWidget } from "./components/EstimatorWidget";
import { PortalsModal } from "./components/PortalsModal";
import { SearchModal } from "./components/SearchModal";
import { AppointmentModal } from "./components/AppointmentModal";
import { CustomDomainModal } from "./components/CustomDomainModal";
import { BookSubmissionModal } from "./components/BookSubmissionModal";
import { EngineeringProject } from "./types";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("primetech_theme");
      if (saved) return saved === "dark";
    }
    return false;
  });
  const [isEstimatorOpen, setIsEstimatorOpen] = useState<boolean>(false);
  const [isPortalsOpen, setIsPortalsOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [isDomainModalOpen, setIsDomainModalOpen] = useState<boolean>(false);
  const [isBookSubmissionOpen, setIsBookSubmissionOpen] = useState<boolean>(false);
  const [contactPrefillService, setContactPrefillService] = useState<string>("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("primetech_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("primetech_theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRequestProject = (project: EngineeringProject) => {
    setContactPrefillService(`Project Request: ${project.title} (${project.domain})`);
    handleNavigate("contact");
  };

  const handleRequestService = (serviceName: string) => {
    setContactPrefillService(serviceName);
    handleNavigate("contact");
  };

  const handleEstimatorQuote = (summaryText: string) => {
    setContactPrefillService(summaryText);
    handleNavigate("contact");
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-200 ${
        darkMode ? "bg-[#071326] text-slate-100" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPortals={() => setIsPortalsOpen(true)}
        onOpenAppointment={() => setIsAppointmentModalOpen(true)}
        onOpenDomainModal={() => setIsDomainModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="pt-16 sm:pt-20">
        <HeroSection
          darkMode={darkMode}
          onNavigate={handleNavigate}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        <AboutSection darkMode={darkMode} />

        <DivisionPublication
          darkMode={darkMode}
          onRequestPublicationService={(service) => handleRequestService(service)}
          onOpenSubmitModal={() => setIsBookSubmissionOpen(true)}
          onOpenAuthorPortal={() => setIsPortalsOpen(true)}
        />

        <JournalSection
          darkMode={darkMode}
          onRequestAssistance={(service) => handleRequestService(service)}
        />

        <DivisionIoT
          darkMode={darkMode}
          onRequestQuote={(title) => handleRequestService(`Prime IoT: ${title}`)}
        />

        <DivisionProjects
          darkMode={darkMode}
          onRequestProject={handleRequestProject}
        />

        <DivisionPatent
          darkMode={darkMode}
          onRequestPatentService={(title) => handleRequestService(`Patent Service: ${title}`)}
          openEstimator={() => setIsEstimatorOpen(true)}
        />

        <DivisionOnlineServices
          darkMode={darkMode}
          onRequestService={(srv) => handleRequestService(`Online Service: ${srv}`)}
        />

        <ContactSection
          darkMode={darkMode}
          prefillService={contactPrefillService}
        />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Floating Theme Quick Selector (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          type="button"
          onClick={toggleDarkMode}
          title={darkMode ? "Switch to Light Theme" : "Switch to Dark Theme"}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-full border shadow-lg transition-all duration-300 hover:scale-105 ${
            darkMode
              ? "bg-[#0B1E3B]/90 hover:bg-[#0F284E] text-amber-300 border-blue-800 backdrop-blur-md"
              : "bg-white/95 hover:bg-slate-50 text-slate-900 border-slate-300 shadow-md backdrop-blur-md"
          }`}
        >
          {darkMode ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-black">Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-black">Dark Mode</span>
            </>
          )}
        </button>
      </div>

      {/* Floating Interactive Assistants & Modals */}
      <ChatbotDrawer darkMode={darkMode} />

      <EstimatorWidget
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onRequestQuote={handleEstimatorQuote}
        darkMode={darkMode}
      />

      <PortalsModal
        isOpen={isPortalsOpen}
        onClose={() => setIsPortalsOpen(false)}
        darkMode={darkMode}
      />

      <BookSubmissionModal
        isOpen={isBookSubmissionOpen}
        onClose={() => setIsBookSubmissionOpen(false)}
        darkMode={darkMode}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
        darkMode={darkMode}
      />

      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        darkMode={darkMode}
      />

      <CustomDomainModal
        isOpen={isDomainModalOpen}
        onClose={() => setIsDomainModalOpen(false)}
        darkMode={darkMode}
      />
    </div>
  );
}
