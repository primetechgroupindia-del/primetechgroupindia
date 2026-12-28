import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { CMSContent, emptyContent, normalizeContent } from "./types";
import { adminFetch, clearSession, getAdminEmail, getToken, setSession } from "./api";
import { applyCollections } from "./registry";
import { deepClone } from "./utils";

interface CMSContextValue {
  content: CMSContent; // draft (what the editor / DOM overrides use)
  loaded: boolean;
  dataRev: number; // bumps when collection data changes (pages remount)
  isAdmin: boolean;
  adminEmail: string | null;
  storage: string;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  dirty: boolean;
  saving: boolean;
  error: string | null;
  update: (fn: (draft: CMSContent) => void) => void;
  undo: () => void;
  canUndo: boolean;
  save: () => Promise<boolean>;
  discard: () => void;
  replaceDraft: (c: CMSContent) => void;
  login: (token: string, email: string) => void;
  logout: () => void;
  reload: () => Promise<void>;
}

const CMSContext = createContext<CMSContextValue | null>(null);

export const useCMS = (): CMSContextValue => {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error("useCMS must be used inside <CMSProvider>");
  return ctx;
};

const sameJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [saved, setSaved] = useState<CMSContent>(emptyContent());
  const [draft, setDraft] = useState<CMSContent>(emptyContent());
  const [history, setHistory] = useState<CMSContent[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [dataRev, setDataRev] = useState(0);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [storage, setStorage] = useState("files");
  const [editMode, setEditModeState] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savedRef = useRef(saved);
  savedRef.current = saved;

  const applyData = useCallback((c: CMSContent) => {
    applyCollections(c.collections);
    setDataRev((n) => n + 1);
  }, []);

  const reload = useCallback(async () => {
    try {
      const ctrl = new AbortController();
      const t = window.setTimeout(() => ctrl.abort(), 4000);
      const res = await fetch("/api/cms/content", { cache: "no-store", signal: ctrl.signal });
      window.clearTimeout(t);
      const data = await res.json();
      const c = normalizeContent(data.content);
      setSaved(c);
      setDraft(deepClone(c));
      setHistory([]);
      // nothing edited yet: the page already shows the right content
      if (c.version > 0) {
        applyCollections(c.collections);
        setDataRev((n) => n + 1);
      }
    } catch {
      /* offline / API unavailable: site works with built-in content */
    } finally {
      setLoaded(true);
    }
  }, []);

  // initial load + admin session check
  useEffect(() => {
    reload();
    // A slow server must not keep visitors on a spinner; edits are applied when they arrive
    const show = window.setTimeout(() => setLoaded(true), 700);
    const token = getToken();
    if (token) {
      adminFetch<{ email: string; storage: string }>("/api/admin/session")
        .then((s) => {
          setIsAdmin(true);
          setAdminEmail(s.email || getAdminEmail());
          setStorage(s.storage);
        })
        .catch(() => {
          clearSession();
          setIsAdmin(false);
        });
    }
    const onUnauthorized = () => {
      clearSession();
      setIsAdmin(false);
      setEditModeState(false);
    };
    window.addEventListener("pt-admin-unauthorized", onUnauthorized);
    return () => {
      window.clearTimeout(show);
      window.removeEventListener("pt-admin-unauthorized", onUnauthorized);
    };
  }, [reload]);

  const dirty = useMemo(() => !sameJson({ ...draft, version: 0, updatedAt: null, updatedBy: null }, { ...saved, version: 0, updatedAt: null, updatedBy: null }), [draft, saved]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const update = useCallback((fn: (d: CMSContent) => void) => {
    setDraft((prev) => {
      const next = deepClone(prev);
      fn(next);
      setHistory((h) => [...h.slice(-29), prev]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1];
      setDraft(prev);
      return h.slice(0, -1);
    });
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await adminFetch<{ content: CMSContent }>("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify({ content: draft }),
      });
      const c = normalizeContent(res.content);
      setSaved(c);
      setDraft(deepClone(c));
      setHistory([]);
      applyData(c);
      return true;
    } catch (e: any) {
      setError(e?.message || "Could not save.");
      return false;
    } finally {
      setSaving(false);
    }
  }, [draft, applyData]);

  const discard = useCallback(() => {
    setDraft(deepClone(savedRef.current));
    setHistory([]);
  }, []);

  const replaceDraft = useCallback((c: CMSContent) => {
    setDraft((prev) => {
      setHistory((h) => [...h.slice(-29), prev]);
      return normalizeContent(c);
    });
  }, []);

  const login = useCallback((token: string, email: string) => {
    setSession(token, email);
    setIsAdmin(true);
    setAdminEmail(email);
    adminFetch<{ storage: string }>("/api/admin/session")
      .then((s) => setStorage(s.storage))
      .catch(() => undefined);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setIsAdmin(false);
    setAdminEmail(null);
    setEditModeState(false);
    setDraft(deepClone(savedRef.current));
  }, []);

  const setEditMode = useCallback((v: boolean) => setEditModeState(v), []);

  // html class used by CSS for edit mode
  useEffect(() => {
    document.documentElement.classList.toggle("pt-editing", editMode && isAdmin);
  }, [editMode, isAdmin]);

  const value: CMSContextValue = {
    content: draft,
    loaded,
    dataRev,
    isAdmin,
    adminEmail,
    storage,
    editMode: editMode && isAdmin,
    setEditMode,
    dirty,
    saving,
    error,
    update,
    undo,
    canUndo: history.length > 0,
    save,
    discard,
    replaceDraft,
    login,
    logout,
    reload,
  };

  return <CMSContext.Provider value={value}>{children}</CMSContext.Provider>;
};
