import React, { useEffect, useState } from "react";
import { BookOpen, ExternalLink, Inbox as InboxIcon, LayoutDashboard, Layers, LogOut, Menu, Moon, Save, Settings2, Sun, Undo, Users, X } from "lucide-react";
import { useCMS } from "../cms/CMSProvider";
import { Btn, ConfirmProvider, ThemeProvider, Toast, makeTokens } from "./ui";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Collections from "./Collections";
import Inbox from "./Inbox";
import Board from "./Board";
import Library from "./Library";
import { SettingsView } from "./Settings";
import { AdminDataProvider, isWaiting, useAdminData } from "./useAdminData";

const NAV = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "inbox", label: "Inbox", icon: InboxIcon },
  { id: "publications", label: "Publications", icon: BookOpen },
  { id: "board", label: "Editorial Board", icon: Users },
  { id: "content", label: "Website text", icon: Layers },
  { id: "settings", label: "Settings", icon: Settings2 },
];

const NavItems: React.FC<{ view: string; go: (v: string) => void; dark: boolean; hover: string }> = ({ view, go, dark, hover }) => {
  const { inbox } = useAdminData();
  const waiting = (inbox || []).filter(isWaiting).length;
  useEffect(() => {
    document.title = `${waiting ? `(${waiting}) ` : ""}Admin | Prime Tech Group`;
  }, [waiting]);
  return (
    <>
      {NAV.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => go(id)}
          aria-current={view === id ? "page" : undefined}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold mb-1 ${view === id ? (dark ? "bg-amber-400/15 text-amber-300" : "bg-blue-50 text-blue-800") : hover}`}
        >
          <Icon className="w-5 h-5" /> <span className="flex-1 text-left">{label}</span>
          {id === "inbox" && waiting > 0 && <span className="rounded-full bg-amber-400 text-slate-950 text-xs font-bold px-2 py-0.5">{waiting}</span>}
        </button>
      ))}
    </>
  );
};

const AdminApp: React.FC = () => {
  const cms = useCMS();
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("pt_admin_dark") === "1";
    } catch {
      return false;
    }
  });
  const [view, setView] = useState(() => {
    const saved = sessionStorage.getItem("pt_admin_view") || "";
    return NAV.some((n) => n.id === saved) ? saved : "dashboard";
  });
  const [arg, setArg] = useState<{ value?: string; n: number }>({ n: 0 });
  const [collectionKey, setCollectionKey] = useState<string | undefined>(undefined);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "ok" | "error" } | null>(null);
  const t = makeTokens(dark);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    sessionStorage.setItem("pt_admin_view", view);
  }, [view]);

  const go = (v: string, value?: string) => {
    setView(v);
    setArg((a) => ({ value, n: a.n + 1 }));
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
        <AdminDataProvider>
        <div className={`min-h-screen ${t.page}`}>
          {/* top bar */}
          <header className={`sticky top-0 z-40 flex items-center gap-3 px-4 py-3 border-b ${t.card} ${t.border}`}>
            <button type="button" className="lg:hidden p-1.5" onClick={() => setMenu((m) => !m)} aria-label="Menu">
              {menu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="font-black whitespace-nowrap">
              Prime Tech Admin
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
              <Btn small className={`whitespace-nowrap ${cms.dirty ? "" : "!hidden sm:!inline-flex"}`} variant={cms.dirty ? "success" : "secondary"} disabled={!cms.dirty || cms.saving} onClick={publish}>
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
              <NavItems view={view} go={go} dark={dark} hover={t.hover} />
              {cms.adminEmail && <div className={`mt-6 px-3 text-[11px] break-all ${t.muted}`}>Signed in as {cms.adminEmail}</div>}
            </aside>

            <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
              {view === "dashboard" && <Dashboard go={go} />}
              {view === "inbox" && <Inbox key={arg.n} openId={arg.value} onAddToBoard={(id) => go("board", id)} />}
              {view === "board" && <Board key={arg.n} applicationId={arg.value} />}
              {view === "publications" && <Library key={arg.n} openPath={arg.value} />}
              {view === "content" && <Collections initialKey={collectionKey} onKey={setCollectionKey} />}
              {view === "settings" && <SettingsView key={arg.n} tab={arg.value} />}
            </main>
          </div>
          {toast && <Toast message={toast.message} tone={toast.tone} onDone={() => setToast(null)} />}
        </div>
        </AdminDataProvider>
      </ConfirmProvider>
    </ThemeProvider>
  );
};

export default AdminApp;
