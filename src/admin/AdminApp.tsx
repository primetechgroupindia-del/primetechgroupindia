import React, { useEffect, useState } from "react";
import {
  Archive,
  Code2,
  ExternalLink,
  FileText,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Megaphone,
  Menu,
  Moon,
  Paintbrush,
  Save,
  Sun,
  Undo,
  Upload,
  X,
} from "lucide-react";
import { useCMS } from "../cms/CMSProvider";
import { Btn, ConfirmProvider, ThemeProvider, Toast, makeTokens } from "./ui";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Collections from "./Collections";
import Edits from "./Edits";
import Library from "./Library";
import { SECTIONS, SectionKey } from "../cms/publications";
import { AnnouncementView, BackupsView, CssView, InquiriesView, PagesView } from "./Settings";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "content", label: "Website Content", icon: Layers },
  ...Object.entries(SECTIONS).map(([id, s]) => ({ id, label: s.label, icon: Upload })),
  { id: "edits", label: "Visual Edits", icon: Paintbrush },
  { id: "pages", label: "Pages & Titles", icon: FileText },
  { id: "banner", label: "Announcement", icon: Megaphone },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
  { id: "css", label: "Custom CSS", icon: Code2 },
  { id: "backups", label: "Backups", icon: Archive },
];

const AdminApp: React.FC = () => {
  const cms = useCMS();
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("pt_admin_dark") === "1";
    } catch {
      return false;
    }
  });
  const [view, setView] = useState(() => sessionStorage.getItem("pt_admin_view") || "dashboard");
  const [collectionKey, setCollectionKey] = useState<string | undefined>(undefined);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "ok" | "error" } | null>(null);
  const t = makeTokens(dark);

  useEffect(() => {
    document.title = "Super Admin | Prime Tech Group";
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    sessionStorage.setItem("pt_admin_view", view);
  }, [view]);

  const go = (v: string) => {
    setView(v);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const toggleDark = () => {
    setDark((d) => {
      try {
        localStorage.setItem("pt_admin_dark", d ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !d;
    });
  };

  const publish = async () => {
    const ok = await cms.save();
    setToast(ok ? { message: "Published! The website is updated.", tone: "ok" } : { message: cms.error || "Could not publish.", tone: "error" });
  };

  if (!cms.isAdmin) {
    return (
      <ThemeProvider value={t}>
        <Login />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider value={t}>
      <ConfirmProvider>
        <div className={`min-h-screen ${t.page}`}>
          {/* top bar */}
          <header className={`sticky top-0 z-40 flex items-center gap-3 px-4 py-3 border-b ${t.card} ${t.border}`}>
            <button type="button" className="lg:hidden p-1.5" onClick={() => setMenu((m) => !m)} aria-label="Menu">
              {menu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="font-black">
              <span className={t.accent}>Prime Tech</span> Super Admin
            </div>
            <div className="ml-auto flex items-center gap-2">
              {cms.dirty && (
                <>
                  <span className="hidden sm:inline text-xs font-bold text-amber-500">Unpublished changes</span>
                  <Btn small onClick={cms.discard}>
                    <Undo className="w-3.5 h-3.5" /> Discard
                  </Btn>
                </>
              )}
              <Btn small variant={cms.dirty ? "success" : "secondary"} disabled={!cms.dirty || cms.saving} onClick={publish}>
                <Save className="w-3.5 h-3.5" /> {cms.saving ? "Publishing…" : "Publish changes"}
              </Btn>
              <a href="/" className="hidden sm:inline-flex" target="_blank" rel="noreferrer">
                <Btn small>
                  <ExternalLink className="w-3.5 h-3.5" /> View site
                </Btn>
              </a>
              <Btn small variant="ghost" onClick={toggleDark} aria-label="Toggle theme">
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Btn>
              <Btn small variant="ghost" onClick={cms.logout} aria-label="Log out">
                <LogOut className="w-4 h-4" />
              </Btn>
            </div>
          </header>

          <div className="flex">
            {/* sidebar */}
            <aside
              className={`${menu ? "block" : "hidden"} lg:block fixed lg:sticky top-[57px] z-30 lg:top-[57px] h-[calc(100vh-57px)] w-60 shrink-0 p-3 border-r overflow-y-auto ${t.card} ${t.border}`}
            >
              {NAV.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold mb-1 ${
                    view === id ? (dark ? "bg-amber-400/15 text-amber-300" : "bg-blue-50 text-blue-800") : t.hover
                  }`}
                >
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
              {cms.adminEmail && <div className={`mt-6 px-3 text-[11px] break-all ${t.muted}`}>Signed in as {cms.adminEmail}</div>}
            </aside>

            <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
              {view === "dashboard" && <Dashboard go={go} />}
              {view === "content" && <Collections initialKey={collectionKey} onKey={setCollectionKey} />}
              {view in SECTIONS && <Library key={view} section={view as SectionKey} />}
              {view === "edits" && <Edits />}
              {view === "pages" && <PagesView />}
              {view === "banner" && <AnnouncementView />}
              {view === "inquiries" && <InquiriesView />}
              {view === "css" && <CssView />}
              {view === "backups" && <BackupsView />}
            </main>
          </div>
          {toast && <Toast message={toast.message} tone={toast.tone} onDone={() => setToast(null)} />}
        </div>
      </ConfirmProvider>
    </ThemeProvider>
  );
};

export default AdminApp;
