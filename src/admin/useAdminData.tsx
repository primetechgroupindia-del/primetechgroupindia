import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { adminFetch } from "../cms/api";
import { isbnProblem } from "../lib/isbn";

export interface Submission {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
  status: string;
  details: Record<string, string>;
  fileName?: string | null;
  appointmentDate?: string | null;
  appointmentTime?: string | null;
}
export interface LibraryFile {
  path: string;
  category: string;
  title: string;
  size_bytes: number;
  details: Record<string, string>;
  published: boolean;
  created_at: string;
}

const useStore = () => {
  const [inbox, setInbox] = useState<Submission[] | null>(null);
  const [files, setFiles] = useState<LibraryFile[] | null>(null);
  const [ai, setAi] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const loadInbox = useCallback(async () => {
    const d = await adminFetch("/api/admin/inquiries");
    setInbox(d.records);
  }, []);
  const loadFiles = useCallback(async () => {
    const d = await adminFetch("/api/admin/library");
    setFiles(d.files);
  }, []);
  const refresh = useCallback(async () => {
    setError("");
    const results = await Promise.allSettled([loadInbox(), loadFiles()]);
    const failed = results.find((r) => r.status === "rejected") as PromiseRejectedResult | undefined;
    if (failed) setError(failed.reason?.message || "Could not load the data.");
  }, [loadInbox, loadFiles]);

  useEffect(() => {
    refresh();
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setAi(!!d.ai))
      .catch(() => {});
    // New messages appear by themselves while the panel is open
    const t = window.setInterval(() => !document.hidden && loadInbox().catch(() => {}), 60000);
    return () => window.clearInterval(t);
  }, []);

  const setStatus = async (id: string, status: string) => {
    await adminFetch("/api/admin/inquiries/status", { method: "POST", body: JSON.stringify({ id, status }) });
    setInbox((r) => r && r.map((x) => (x.id === id ? { ...x, status } : x)));
  };
  const removeSubmission = async (id: string) => {
    await adminFetch("/api/admin/inquiries/delete", { method: "POST", body: JSON.stringify({ id }) });
    setInbox((r) => r && r.filter((x) => x.id !== id));
  };
  return { inbox, files, ai, error, refresh, loadFiles, setStatus, removeSubmission };
};

type Store = ReturnType<typeof useStore>;
const Ctx = createContext<Store | null>(null);
export const AdminDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => <Ctx.Provider value={useStore()}>{children}</Ctx.Provider>;
export const useAdminData = () => useContext(Ctx)!;

/** Not handled yet: these are what the admin should look at first. */
export const isWaiting = (s: Submission) => s.type !== "Newsletter" && (s.status === "New" || s.status === "Initial Screening");

/** Mistakes and gaps in the published files, found automatically. */
export function fileProblems(file: LibraryFile, all: LibraryFile[]): string[] {
  const out: string[] = [];
  if (file.category !== "books") return out;
  const isbn = file.details?.ISBN || "";
  const bad = isbnProblem(isbn);
  if (bad) out.push(bad);
  const digits = isbn.replace(/\D/g, "");
  if (digits && all.some((f) => f.path !== file.path && f.category === "books" && (f.details?.ISBN || "").replace(/\D/g, "") === digits)) out.push("Another book has the same ISBN");
  for (const k of ["Author", "Price", "Pages"]) if (!file.details?.[k]) out.push(`${k} is missing`);
  if (/\sauthors?\s/i.test(file.title)) out.push("The title also contains author names");
  return out;
}
export const useProblems = () => {
  const { files } = useAdminData();
  return useMemo(() => (files || []).map((f) => ({ file: f, problems: fileProblems(f, files!) })).filter((x) => x.problems.length), [files]);
};
