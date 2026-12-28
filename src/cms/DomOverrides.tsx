import React, { useEffect, useMemo, useRef } from "react";
import { useCMS } from "./CMSProvider";
import { cssPath, currentPage, fingerprint, normalizeText, resolvePath } from "./utils";

/**
 * Applies the Super Admin's visual edits to the rendered page:
 * text replacements, image/link swaps, hidden elements, style tweaks, custom CSS.
 * It only touches DOM values (text node values, src/href, attributes, inline style) –
 * never removes React-managed nodes – so the app logic is unaffected.
 */
type AnyNode = Text & { __ptOrig?: string; __ptApplied?: string };
type AnyEl = HTMLElement & { __ptStyleKeys?: string[] };

const keepEdges = (orig: string, rep: string) => {
  const lead = orig.match(/^\s*/)?.[0] ?? "";
  const trail = orig.match(/\s*$/)?.[0] ?? "";
  return lead + rep + trail;
};

export const DomOverrides: React.FC = () => {
  const { content } = useCMS();
  const contentRef = useRef(content);
  contentRef.current = content;

  const maps = useMemo(() => {
    const element = new Map<string, string>();
    const page = new Map<string, string>();
    const global = new Map<string, string>();
    const elementOriginals = new Set<string>();
    content.texts.forEach((t) => {
      const o = normalizeText(t.original);
      if (!o) return;
      if (t.scope === "element" && t.path) {
        element.set(`${t.page}|${t.path}|${o}`, t.value);
        elementOriginals.add(o);
      } else if (t.scope === "page" && t.page) page.set(`${t.page}|${o}`, t.value);
      else global.set(o, t.value);
    });
    return { element, page, global, elementOriginals };
  }, [content.texts]);

  // custom CSS
  useEffect(() => {
    let tag = document.getElementById("pt-custom-css") as HTMLStyleElement | null;
    if (!tag) {
      tag = document.createElement("style");
      tag.id = "pt-custom-css";
      document.head.appendChild(tag);
    }
    tag.textContent = content.settings.customCss || "";
  }, [content.settings.customCss]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    let raf = 0;
    let applying = false;

    const apply = () => {
      raf = 0;
      applying = true;
      observer.disconnect();
      try {
        const c = contentRef.current;
        const page = currentPage();

        /* ---- texts ---- */
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
          acceptNode: (n) => {
            const p = n.parentElement;
            if (!p) return NodeFilter.FILTER_REJECT;
            const tag = p.tagName;
            if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
            if (p.closest("[data-cms-ui]")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        });
        let node = walker.nextNode() as AnyNode | null;
        while (node) {
          const cur = node.nodeValue ?? "";
          if (node.__ptOrig === undefined || cur !== node.__ptApplied) {
            node.__ptOrig = cur; // React (or first run) set a new original
          }
          const orig = node.__ptOrig as string;
          const key = normalizeText(orig);
          let rep: string | undefined;
          if (key) {
            if (maps.elementOriginals.has(key) && node.parentElement) {
              rep = maps.element.get(`${page}|${cssPath(node.parentElement)}|${key}`);
            }
            if (rep === undefined) rep = maps.page.get(`${page}|${key}`);
            if (rep === undefined) rep = maps.global.get(key);
          }
          const target = rep !== undefined ? keepEdges(orig, rep) : orig;
          if (cur !== target) node.nodeValue = target;
          node.__ptApplied = target;
          node = walker.nextNode() as AnyNode | null;
        }

        /* ---- images ---- */
        const imgGlobal = new Map<string, string>();
        const imgEl = new Map<string, string>();
        c.images.forEach((i) => {
          if (i.scope === "element" && i.path) imgEl.set(`${i.page}|${i.path}`, i.value);
          else imgGlobal.set(i.original, i.value);
        });
        root.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          if (img.closest("[data-cms-ui]")) return;
          const applied = img.dataset.ptApplied;
          if (img.dataset.ptOrig === undefined || img.src !== applied) {
            img.dataset.ptOrig = img.getAttribute("src") || "";
          }
          const orig = img.dataset.ptOrig || "";
          let rep = imgEl.size ? imgEl.get(`${page}|${cssPath(img)}`) : undefined;
          if (rep === undefined) rep = imgGlobal.get(orig);
          const target = rep !== undefined ? rep : orig;
          if (img.getAttribute("src") !== target) {
            img.setAttribute("src", target);
            img.removeAttribute("srcset");
          }
          img.dataset.ptApplied = img.src;
        });

        /* ---- links ---- */
        const lnkGlobal = new Map<string, string>();
        const lnkEl = new Map<string, string>();
        c.links.forEach((l) => {
          if (l.scope === "element" && l.path) lnkEl.set(`${l.page}|${l.path}`, l.value);
          else lnkGlobal.set(l.original, l.value);
        });
        root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
          if (a.closest("[data-cms-ui]")) return;
          const applied = a.dataset.ptApplied;
          if (a.dataset.ptOrig === undefined || a.getAttribute("href") !== applied) {
            a.dataset.ptOrig = a.getAttribute("href") || "";
          }
          const orig = a.dataset.ptOrig || "";
          let rep = lnkEl.size ? lnkEl.get(`${page}|${cssPath(a)}`) : undefined;
          if (rep === undefined) rep = lnkGlobal.get(orig);
          const target = rep !== undefined ? rep : orig;
          if (a.getAttribute("href") !== target) a.setAttribute("href", target);
          a.dataset.ptApplied = target;
        });

        /* ---- hidden elements ---- */
        const shouldHide = new Set<Element>();
        c.hidden.forEach((h) => {
          if (h.page !== page) return;
          const el = resolvePath(h.path);
          if (el && fingerprint(el) === h.fp) shouldHide.add(el);
        });
        document.querySelectorAll("[data-pt-hidden]").forEach((el) => {
          if (!shouldHide.has(el)) el.removeAttribute("data-pt-hidden");
        });
        shouldHide.forEach((el) => el.setAttribute("data-pt-hidden", "1"));

        /* ---- styles ---- */
        const shouldStyle = new Map<Element, Record<string, string>>();
        c.styles.forEach((s) => {
          if (s.page !== page) return;
          const el = resolvePath(s.path);
          if (el && fingerprint(el) === s.fp) shouldStyle.set(el, s.css);
        });
        document.querySelectorAll<AnyEl>("[data-pt-styled]").forEach((el) => {
          if (!shouldStyle.has(el)) {
            (el.__ptStyleKeys || []).forEach((k) => el.style.removeProperty(k));
            el.__ptStyleKeys = [];
            el.removeAttribute("data-pt-styled");
          }
        });
        shouldStyle.forEach((css, el) => {
          const e = el as AnyEl;
          (e.__ptStyleKeys || []).forEach((k) => {
            if (!(k in css)) e.style.removeProperty(k);
          });
          Object.entries(css).forEach(([k, v]) => e.style.setProperty(k, v, "important"));
          e.__ptStyleKeys = Object.keys(css);
          e.setAttribute("data-pt-styled", "1");
        });
      } finally {
        observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["src", "href"] });
        applying = false;
      }
    };

    const schedule = () => {
      if (applying || raf) return;
      raf = requestAnimationFrame(apply);
    };
    const observer = new MutationObserver(schedule);
    apply();

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [maps, content.images, content.links, content.hidden, content.styles]);

  return null;
};

export default DomOverrides;
