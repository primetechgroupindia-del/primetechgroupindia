import { useSyncExternalStore } from "react";

/**
 * Tiny History-API router (no extra dependency).
 * Works with the SPA fallback that server.ts already provides
 * (Vite dev middleware + `app.get("*")` in production).
 */

const NAV_EVENT = "primetech:navigate";

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(NAV_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(NAV_EVENT, cb);
  };
};

const getSnapshot = () => normalizePath(window.location.pathname);
const getServerSnapshot = () => "/";

export function normalizePath(path: string): string {
  if (!path) return "/";
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

export function usePathname(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function navigateTo(path: string, opts: { replace?: boolean } = {}) {
  const target = normalizePath(path);
  if (target === normalizePath(window.location.pathname) && !window.location.hash) return;
  if (opts.replace) window.history.replaceState({}, "", target);
  else window.history.pushState({}, "", target);
  window.dispatchEvent(new Event(NAV_EVENT));
}
