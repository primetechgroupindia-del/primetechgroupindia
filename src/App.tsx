import React, { useState, useEffect, useRef, Suspense, lazy } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ChatbotDrawer } from "./components/ChatbotDrawer";
import { EstimatorWidget } from "./components/EstimatorWidget";
import { SearchModal } from "./components/SearchModal";
import { AppointmentModal } from "./components/AppointmentModal";
import { BookSubmissionModal } from "./components/BookSubmissionModal";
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
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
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
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [isBookSubmissionOpen, setIsBookSubmissionOpen] = useState<boolean>(false);
  const [chatAsk, setChatAsk] = useState<{ text: string; id: number } | null>(null);
  const [contactPrefillService, setContactPrefillService] = useState<string>("");
  const [contactPrefillMessage, setContactPrefillMessage] = useState<string>("");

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
      // the admin panel sets its own title, with the number of waiting messages
    } else if (customTitle) {
      document.title = customTitle;
    } else if (currentRoute && currentRoute.id !== "home") {
      document.title = `${currentRoute.title} | Prime Tech Group India`;
    } else if (pathname === "/privacy") {
      document.title = "Privacy | Prime Tech Group";
    } else if (!currentRoute) {
      document.title = "Page not found | Prime Tech Group";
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

  // Ctrl+K / Cmd+K opens search from any page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
    setContactPrefillMessage("");
    setContactPrefillService(`Project Request: ${project.title} (${project.domain})`);
    handleNavigate("contact");
  };

  // A plain visit to Contact must not keep the previous project or service
  const handleMenuNavigate = (sectionId: string) => {
    setContactPrefillService("");
    setContactPrefillMessage("");
    handleNavigate(sectionId);
  };

  const handleRequestService = (serviceName: string) => {
    setContactPrefillMessage("");
    setContactPrefillService(serviceName);
    handleNavigate("contact");
  };

  const handleEstimatorQuote = (service: string, message: string) => {
    setContactPrefillService(service);
    setContactPrefillMessage(message);
    navigateTo("/contact");
  };

  const pageProps: PageProps = {
    darkMode,
    onNavigate: handleNavigate,
    onRequestService: handleRequestService,
    onRequestProject: handleRequestProject,
    onOpenEstimator: () => setIsEstimatorOpen(true),
    onOpenSubmitModal: () => setIsBookSubmissionOpen(true),
    onOpenAppointment: () => setIsAppointmentModalOpen(true),
    onAsk: (text) => setChatAsk({ text, id: Date.now() }),
    contactPrefillService,
    contactPrefillMessage,
  };
  const ActivePage = currentRoute ? PAGE_COMPONENTS[currentRoute.id] : pathname === "/privacy" ? PrivacyPage : NotFoundPage;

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
        onOpenAppointment={() => setIsAppointmentModalOpen(true)}
        onNavigate={handleMenuNavigate}
        activeSection={currentRoute?.id ?? ""}
      />

      {/* Main Content: one page at a time */}
      <main className="pt-16 md:pt-24">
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
      <Footer onNavigate={handleMenuNavigate} />

      {/* Floating Interactive Assistants & Modals */}
      <ChatbotDrawer darkMode={darkMode} ask={chatAsk} onNavigate={handleMenuNavigate} />

      <EstimatorWidget
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onRequestQuote={handleEstimatorQuote}
        initial={({ patents: "patent", publication: "book", "pjsei-journal": "paper", "online-services": "thesis" } as const)[(currentRoute?.id ?? "") as "patents"]}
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
    </div>
  );
}
