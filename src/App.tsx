import React, { useState, useEffect, useRef, Suspense, lazy } from "react";
import { Sun, Moon } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ChatbotDrawer } from "./components/ChatbotDrawer";
import { EstimatorWidget } from "./components/EstimatorWidget";
import { PortalsModal } from "./components/PortalsModal";
import { SearchModal } from "./components/SearchModal";
import { AppointmentModal } from "./components/AppointmentModal";
import { CustomDomainModal } from "./components/CustomDomainModal";
import { BookSubmissionModal } from "./components/BookSubmissionModal";
import { SiteEffects } from "./components/SiteEffects";
import { EngineeringProject } from "./types";
import { usePathname, navigateTo } from "./lib/router";
import { routeById, routeByPath } from "./routes";
import { useCMS } from "./cms/CMSProvider";
import { DomOverrides } from "./cms/DomOverrides";
import { AnnouncementBar } from "./cms/AnnouncementBar";
import { PageErrorBoundary } from "./cms/ErrorBoundary";

// Super Admin pieces are lazy: normal visitors never download them
const AdminApp = lazy(() => import("./admin/AdminApp"));
const LiveEditor = lazy(() => import("./cms/LiveEditor"));
import type { PageProps } from "./pages/types";

// Each page lives in its own file and is loaded only when it is opened
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const PublicationPage = lazy(() => import("./pages/PublicationPage"));
const JournalPage = lazy(() => import("./pages/JournalPage"));
const IoTPage = lazy(() => import("./pages/IoTPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const PatentsPage = lazy(() => import("./pages/PatentsPage"));
const OnlineServicesPage = lazy(() => import("./pages/OnlineServicesPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const PAGE_COMPONENTS: Record<string, React.LazyExoticComponent<React.FC<PageProps>>> = {
  home: HomePage,
  about: AboutPage,
  publication: PublicationPage,
  "pjsei-journal": JournalPage,
  iot: IoTPage,
  projects: ProjectsPage,
  patents: PatentsPage,
  "online-services": OnlineServicesPage,
  contact: ContactPage,
};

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

  // ---- Page routing (each menu item opens its own page) ----
  const pathname = usePathname();
  const cms = useCMS();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const routeFromPath = routeByPath(pathname);
  const pageCfg = routeFromPath ? cms.content.settings.pages[routeFromPath.id] : undefined;
  // pages switched off in the Super Admin panel behave like unknown URLs (admins can still open them)
  const pageDisabled = !!routeFromPath && routeFromPath.id !== "home" && pageCfg?.enabled === false && !cms.isAdmin;
  const currentRoute = pageDisabled ? undefined : routeFromPath;
  const baseTitle = useRef<string>(typeof document !== "undefined" ? document.title : "");

  // Old "/#about" style links -> new "/about" pages
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const legacy = hash ? routeById(hash) : undefined;
    if (legacy) navigateTo(legacy.path, { replace: true });
  }, []);

  // On every page change: jump to top + update browser tab title
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const customTitle = routeFromPath ? cms.content.settings.pages[routeFromPath.id]?.title : "";
    if (isAdminRoute) {
      document.title = "Super Admin | Prime Tech Group";
    } else if (customTitle) {
      document.title = customTitle;
    } else if (currentRoute && currentRoute.id !== "home") {
      document.title = `${currentRoute.title} | Prime Tech Group India`;
    } else if (baseTitle.current) {
      document.title = baseTitle.current;
    }
  }, [pathname, cms.content.settings.pages]);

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
    const route = routeById(sectionId);
    if (route) {
      navigateTo(route.path);
      return;
    }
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

  const pageProps: PageProps = {
    darkMode,
    onNavigate: handleNavigate,
    onRequestService: handleRequestService,
    onRequestProject: handleRequestProject,
    onOpenEstimator: () => setIsEstimatorOpen(true),
    onOpenSubmitModal: () => setIsBookSubmissionOpen(true),
    onOpenAuthorPortal: () => setIsPortalsOpen(true),
    contactPrefillService,
  };
  const ActivePage = currentRoute ? PAGE_COMPONENTS[currentRoute.id] : NotFoundPage;

  // Super Admin panel (own screen, no website chrome)
  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-blue-200 border-t-blue-700 animate-spin" />
          </div>
        }
      >
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-200 ${
        darkMode ? "bg-[#071326] text-slate-100" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      {/* Visual effects layer (scroll progress, cursor glow, 3D tilt/reveal) */}
      <SiteEffects darkMode={darkMode} routeKey={pathname} />

      {/* Super Admin visual-edit layer (applies saved edits; editor UI only for admins) */}
      <DomOverrides />
      <AnnouncementBar />
      {cms.isAdmin && (
        <Suspense fallback={null}>
          <LiveEditor />
        </Suspense>
      )}

      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPortals={() => setIsPortalsOpen(true)}
        onOpenAppointment={() => setIsAppointmentModalOpen(true)}
        onOpenDomainModal={() => setIsDomainModalOpen(true)}
        onNavigate={handleNavigate}
        activeSection={currentRoute?.id ?? "home"}
      />

      {/* Main Content: one page at a time */}
      <main className="pt-16 sm:pt-20">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border-4 border-blue-200 border-t-blue-700 animate-spin" />
            </div>
          }
        >
          {cms.loaded ? (
            <PageErrorBoundary resetKey={`${pathname}:${cms.dataRev}`}>
              <ActivePage key={`${pathname}:${cms.dataRev}`} {...pageProps} />
            </PageErrorBoundary>
          ) : (
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border-4 border-blue-200 border-t-blue-700 animate-spin" />
            </div>
          )}
        </Suspense>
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
