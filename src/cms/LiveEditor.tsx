import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpToLine,
  Check,
  EyeOff,
  Image as ImageIcon,
  Link2,
  LayoutDashboard,
  LogOut,
  MousePointerClick,
  Palette,
  Save,
  Trash2,
  Type,
  Undo2,
  Undo,
  X,
} from "lucide-react";
import { useCMS } from "./CMSProvider";
import { navigateTo } from "../lib/router";
import { cssPath, currentPage, describeElement, fileToDataUri, fingerprint, normalizeText, uid } from "./utils";
import type { EditScope } from "./types";

type TextNode = Text & { __ptOrig?: string };

const isUi = (el: Element | null) => !!el?.closest("[data-cms-ui]");
const isIgnored = (el: Element | null) =>
  !el || el === document.body || el === document.documentElement || el.id === "root" || isUi(el);

const directTextNodes = (el: Element): TextNode[] =>
  Array.from(el.childNodes).filter((n) => n.nodeType === 3 && normalizeText(n.nodeValue)) as TextNode[];

const btn =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition disabled:opacity-40 disabled:cursor-not-allowed";

export const LiveEditor: React.FC = () => {
  const cms = useCMS();
  const { editMode, setEditMode, content, update } = cms;
  const [hover, setHover] = useState<Element | null>(null);
  const [selected, setSelected] = useState<Element | null>(null);
  const [, force] = useState(0);
  const rerender = () => force((n) => n + 1);

  /* ---------- pick elements ---------- */
  useEffect(() => {
    if (!editMode) {
      setHover(null);
      setSelected(null);
      return;
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || isUi(t)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!isIgnored(t)) setSelected(t);
    };
    const block = (e: Event) => {
      const t = e.target as Element | null;
      if (t && isUi(t)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const onMove = (e: MouseEvent) => {
      const t = e.target as Element | null;
      setHover(t && !isIgnored(t) ? t : null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", block, true);
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", block, true);
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [editMode]);

  // keep outlines in place while scrolling / resizing
  useEffect(() => {
    if (!editMode) return;
    const h = () => rerender();
    window.addEventListener("scroll", h, true);
    window.addEventListener("resize", h);
    return () => {
      window.removeEventListener("scroll", h, true);
      window.removeEventListener("resize", h);
    };
  }, [editMode]);

  // selected element may disappear (page change)
  useEffect(() => {
    if (selected && !document.contains(selected)) setSelected(null);
  });

  const outline = (el: Element | null, color: string, solid: boolean) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return (
      <div
        data-cms-ui
        style={{
          position: "fixed",
          left: r.left - 2,
          top: r.top - 2,
          width: r.width + 4,
          height: r.height + 4,
          border: `2px ${solid ? "solid" : "dashed"} ${color}`,
          background: solid ? "rgba(37,99,235,0.08)" : "transparent",
          borderRadius: 6,
          pointerEvents: "none",
          zIndex: 9990,
        }}
      />
    );
  };

  const goAdmin = () => {
    navigateTo("/admin");
  };

  return createPortal(
    <div data-cms-ui>
      {/* ---------- Toolbar ---------- */}
      <div
        data-cms-ui
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9995] flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#0B1E3B] text-white px-3 py-2 shadow-2xl border border-blue-400/30 max-w-[96vw]"
      >
        <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 px-1">Super Admin</span>
        <button
          type="button"
          onClick={() => setEditMode(!editMode)}
          className={`${btn} ${editMode ? "bg-amber-400 text-slate-900" : "bg-white/10 hover:bg-white/20"}`}
        >
          <MousePointerClick className="w-3.5 h-3.5" />
          {editMode ? "Editing: ON" : "Start editing"}
        </button>
        <button type="button" onClick={cms.undo} disabled={!cms.canUndo} className={`${btn} bg-white/10 hover:bg-white/20`}>
          <Undo2 className="w-3.5 h-3.5" /> Undo
        </button>
        <button
          type="button"
          onClick={() => void cms.save()}
          disabled={!cms.dirty || cms.saving}
          className={`${btn} ${cms.dirty ? "bg-emerald-500 hover:bg-emerald-600" : "bg-white/10"}`}
        >
          <Save className="w-3.5 h-3.5" />
          {cms.saving ? "Saving…" : cms.dirty ? "Publish changes" : "All saved"}
        </button>
        <button type="button" onClick={cms.discard} disabled={!cms.dirty} className={`${btn} bg-white/10 hover:bg-white/20`}>
          <Undo className="w-3.5 h-3.5" /> Discard
        </button>
        <button type="button" onClick={goAdmin} className={`${btn} bg-white/10 hover:bg-white/20`}>
          <LayoutDashboard className="w-3.5 h-3.5" /> Admin panel
        </button>
        <button type="button" onClick={cms.logout} className={`${btn} bg-white/10 hover:bg-red-500/80`} title="Log out">
          <LogOut className="w-3.5 h-3.5" />
        </button>
        {cms.error && <span className="text-[11px] text-red-300 font-semibold w-full text-center">{cms.error}</span>}
        {editMode && !selected && (
          <span className="text-[11px] text-blue-200 w-full text-center">
            Click any text, image, button or card on the page to edit, style or hide it. Links are disabled while editing.
          </span>
        )}
      </div>

      {editMode && hover && hover !== selected && outline(hover, "#f59e0b", false)}
      {editMode && selected && outline(selected, "#2563eb", true)}

      {editMode && selected && (
        <Inspector
          key={cssPath(selected) + currentPage()}
          el={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
          onChanged={rerender}
        />
      )}
    </div>,
    document.body
  );
};

/* ===================================================================== */
/* Inspector                                                              */
/* ===================================================================== */
const Inspector: React.FC<{
  el: Element;
  onSelect: (el: Element | null) => void;
  onClose: () => void;
  onChanged: () => void;
}> = ({ el, onSelect, onClose, onChanged }) => {
  const { content, update } = useCMS();
  const page = currentPage();
  const path = useMemo(() => cssPath(el), [el]);
  const fp = useMemo(() => fingerprint(el), [el]);
  const label = useMemo(() => describeElement(el), [el]);

  const [tab, setTab] = useState<"text" | "style" | "media" | "more">("text");

  const textNodes = directTextNodes(el);
  const img = (el.tagName === "IMG" ? el : el.querySelector("img")) as HTMLImageElement | null;
  const anchor = el.closest("a") as HTMLAnchorElement | null;

  /* ---- text ---- */
  const [scope, setScope] = useState<EditScope>("element");
  const [values, setValues] = useState<string[]>(() => textNodes.map((n) => normalizeText(n.nodeValue)));

  const applyText = () => {
    update((d) => {
      textNodes.forEach((n, i) => {
        const original = normalizeText(n.__ptOrig ?? n.nodeValue);
        const next = values[i] ?? "";
        const same = (t: any) =>
          normalizeText(t.original) === original &&
          (scope === "element" ? t.scope === "element" && t.page === page && t.path === cssPath(n.parentElement as Element) : scope === "page" ? t.scope === "page" && t.page === page : t.scope === "global");
        d.texts = d.texts.filter((t) => !same(t));
        if (normalizeText(next) !== original) {
          d.texts.push({
            id: uid(),
            scope,
            page: scope === "global" ? undefined : page,
            path: scope === "element" ? cssPath(n.parentElement as Element) : undefined,
            original,
            value: next.trim(),
          });
        }
      });
    });
    setTimeout(onChanged, 50);
  };

  /* ---- style ---- */
  const existingStyle = content.styles.find((s) => s.page === page && s.path === path);
  const [css, setCss] = useState<Record<string, string>>(existingStyle?.css || {});
  const setCssKey = (k: string, v: string) =>
    setCss((p) => {
      const n = { ...p };
      if (v === "") delete n[k];
      else n[k] = v;
      return n;
    });
  const applyStyle = () => {
    update((d) => {
      d.styles = d.styles.filter((s) => !(s.page === page && s.path === path));
      if (Object.keys(css).length) d.styles.push({ id: uid(), page, path, fp, label, css });
    });
  };

  /* ---- image ---- */
  const [imgUrl, setImgUrl] = useState("");
  const [imgScope, setImgScope] = useState<"element" | "global">("element");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const setImage = (value: string) => {
    if (!img) return;
    const original = img.dataset.ptOrig ?? img.getAttribute("src") ?? "";
    const imgPath = cssPath(img);
    update((d) => {
      d.images = d.images.filter((i) => !(i.scope === imgScope && (imgScope === "global" ? i.original === original : i.page === page && i.path === imgPath)));
      d.images.push({ id: uid(), scope: imgScope, page: imgScope === "element" ? page : undefined, path: imgScope === "element" ? imgPath : undefined, original, value });
    });
  };
  const onFile = async (f?: File | null) => {
    if (!f) return;
    setBusy(true);
    setMsg("");
    try {
      setImage(await fileToDataUri(f));
    } catch (e: any) {
      setMsg(e.message || "Upload failed");
    } finally {
      setBusy(false);
    }
  };
  const resetImage = () => {
    if (!img) return;
    const original = img.dataset.ptOrig ?? "";
    const imgPath = cssPath(img);
    update((d) => {
      d.images = d.images.filter((i) => !(i.original === original || (i.page === page && i.path === imgPath)));
    });
  };

  /* ---- link ---- */
  const currentHref = anchor ? anchor.dataset.ptApplied ?? anchor.getAttribute("href") ?? "" : "";
  const [href, setHref] = useState(currentHref);
  const [hrefScope, setHrefScope] = useState<"element" | "global">("element");
  const applyLink = () => {
    if (!anchor) return;
    const original = anchor.dataset.ptOrig ?? anchor.getAttribute("href") ?? "";
    const aPath = cssPath(anchor);
    update((d) => {
      d.links = d.links.filter((l) => !(l.scope === hrefScope && (hrefScope === "global" ? l.original === original : l.page === page && l.path === aPath)));
      if (href !== original) d.links.push({ id: uid(), scope: hrefScope, page: hrefScope === "element" ? page : undefined, path: hrefScope === "element" ? aPath : undefined, original, value: href });
    });
  };

  /* ---- hide / revert ---- */
  const hideEl = () => {
    update((d) => {
      d.hidden = d.hidden.filter((h) => !(h.page === page && h.path === path));
      d.hidden.push({ id: uid(), page, path, fp, label });
    });
    onClose();
  };
  const revertEl = () => {
    const originals = textNodes.map((n) => normalizeText(n.__ptOrig ?? n.nodeValue));
    update((d) => {
      d.texts = d.texts.filter((t) => !originals.includes(normalizeText(t.original)));
      d.styles = d.styles.filter((s) => !(s.page === page && s.path === path));
      d.hidden = d.hidden.filter((h) => !(h.page === page && h.path === path));
    });
    setCss({});
    setValues(textNodes.map((n) => normalizeText(n.__ptOrig ?? n.nodeValue)));
  };

  /* children shortcuts */
  const childTargets = Array.from(el.querySelectorAll("*"))
    .filter((c) => !isUi(c) && directTextNodes(c).length > 0)
    .slice(0, 8);

  const input = "w-full rounded-lg border border-slate-300 bg-white text-slate-900 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500";
  const tabBtn = (id: typeof tab, icon: React.ReactNode, text: string) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-bold border-b-2 ${
        tab === id ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"
      }`}
    >
      {icon}
      {text}
    </button>
  );

  return (
    <div
      data-cms-ui
      className="fixed right-3 top-20 bottom-24 w-[340px] max-w-[94vw] z-[9996] bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
    >
      <div className="flex items-start justify-between gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="min-w-0">
          <div className="text-[10px] font-black uppercase tracking-wider text-blue-700">Selected element</div>
          <div className="text-xs font-semibold truncate" title={label}>
            {label}
          </div>
        </div>
        <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-200" aria-label="Close">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex border-b border-slate-200">
        {tabBtn("text", <Type className="w-3.5 h-3.5" />, "Text")}
        {tabBtn("style", <Palette className="w-3.5 h-3.5" />, "Style")}
        {tabBtn("media", <ImageIcon className="w-3.5 h-3.5" />, "Image/Link")}
        {tabBtn("more", <EyeOff className="w-3.5 h-3.5" />, "More")}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
        {tab === "text" && (
          <>
            {textNodes.length === 0 ? (
              <div className="space-y-2">
                <p className="text-slate-500">This element has no text of its own. Pick a text inside it:</p>
                <div className="flex flex-col gap-1.5">
                  {childTargets.map((c, i) => (
                    <button key={i} type="button" onClick={() => onSelect(c)} className="text-left px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 truncate">
                      {describeElement(c)}
                    </button>
                  ))}
                  {childTargets.length === 0 && <span className="text-slate-400">No text found inside.</span>}
                </div>
              </div>
            ) : (
              <>
                {textNodes.map((n, i) => (
                  <div key={i}>
                    <label className="block font-bold text-slate-600 mb-1">Text {textNodes.length > 1 ? i + 1 : ""}</label>
                    <textarea
                      rows={Math.min(6, Math.max(2, Math.ceil((values[i] || "").length / 38)))}
                      className={input}
                      value={values[i] ?? ""}
                      onChange={(e) => setValues((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                    />
                  </div>
                ))}
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Apply to</label>
                  <select className={input} value={scope} onChange={(e) => setScope(e.target.value as EditScope)}>
                    <option value="element">Only this element</option>
                    <option value="page">Every identical text on this page</option>
                    <option value="global">Every identical text on the whole website</option>
                  </select>
                </div>
                <button type="button" onClick={applyText} className={`${btn} bg-blue-700 text-white hover:bg-blue-800 w-full justify-center`}>
                  <Check className="w-3.5 h-3.5" /> Apply text
                </button>
              </>
            )}
          </>
        )}

        {tab === "style" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Text color</label>
                <div className="flex gap-1.5">
                  <input type="color" className="h-8 w-9 rounded border border-slate-300" value={css["color"] || "#000000"} onChange={(e) => setCssKey("color", e.target.value)} />
                  <button type="button" className="text-[10px] text-slate-500 underline" onClick={() => setCssKey("color", "")}>
                    clear
                  </button>
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Background</label>
                <div className="flex gap-1.5">
                  <input type="color" className="h-8 w-9 rounded border border-slate-300" value={css["background-color"] || "#ffffff"} onChange={(e) => setCssKey("background-color", e.target.value)} />
                  <button type="button" className="text-[10px] text-slate-500 underline" onClick={() => setCssKey("background-color", "")}>
                    clear
                  </button>
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Font size (px)</label>
                <input type="number" min={8} max={120} className={input} value={css["font-size"]?.replace("px", "") || ""} onChange={(e) => setCssKey("font-size", e.target.value ? `${e.target.value}px` : "")} />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Weight</label>
                <select className={input} value={css["font-weight"] || ""} onChange={(e) => setCssKey("font-weight", e.target.value)}>
                  <option value="">Default</option>
                  <option value="400">Normal</option>
                  <option value="600">Semi-bold</option>
                  <option value="800">Bold</option>
                  <option value="900">Black</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Align</label>
                <select className={input} value={css["text-align"] || ""} onChange={(e) => setCssKey("text-align", e.target.value)}>
                  <option value="">Default</option>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Corner radius (px)</label>
                <input type="number" min={0} max={80} className={input} value={css["border-radius"]?.replace("px", "") || ""} onChange={(e) => setCssKey("border-radius", e.target.value ? `${e.target.value}px` : "")} />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Padding (px)</label>
                <input type="number" min={0} max={120} className={input} value={css["padding"]?.replace("px", "") || ""} onChange={(e) => setCssKey("padding", e.target.value ? `${e.target.value}px` : "")} />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Opacity (%)</label>
                <input type="number" min={0} max={100} className={input} value={css["opacity"] ? String(Math.round(parseFloat(css["opacity"]) * 100)) : ""} onChange={(e) => setCssKey("opacity", e.target.value ? String(Number(e.target.value) / 100) : "")} />
              </div>
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={css["font-style"] === "italic"} onChange={(e) => setCssKey("font-style", e.target.checked ? "italic" : "")} /> Italic
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={applyStyle} className={`${btn} bg-blue-700 text-white hover:bg-blue-800 flex-1 justify-center`}>
                <Check className="w-3.5 h-3.5" /> Apply style
              </button>
              <button
                type="button"
                onClick={() => {
                  setCss({});
                  update((d) => {
                    d.styles = d.styles.filter((s) => !(s.page === page && s.path === path));
                  });
                }}
                className={`${btn} bg-slate-100 hover:bg-slate-200`}
              >
                Clear
              </button>
            </div>
          </>
        )}

        {tab === "media" && (
          <>
            <div className="rounded-xl border border-slate-200 p-3 space-y-2">
              <div className="font-black text-slate-700 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" /> Image
              </div>
              {img ? (
                <>
                  <img src={img.src} alt="" className="w-full max-h-28 object-contain rounded bg-slate-100" />
                  <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files?.[0])} className="block w-full text-[11px]" />
                  <div className="flex gap-1.5">
                    <input className={input} placeholder="…or paste image URL" value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} />
                    <button type="button" disabled={!imgUrl} onClick={() => setImage(imgUrl.trim())} className={`${btn} bg-blue-700 text-white`}>
                      Set
                    </button>
                  </div>
                  <select className={input} value={imgScope} onChange={(e) => setImgScope(e.target.value as any)}>
                    <option value="element">Only this image</option>
                    <option value="global">Every place this same image is used</option>
                  </select>
                  <button type="button" onClick={resetImage} className={`${btn} bg-slate-100 hover:bg-slate-200`}>
                    Restore original image
                  </button>
                  {busy && <p className="text-slate-500">Processing image…</p>}
                  {msg && <p className="text-red-600">{msg}</p>}
                </>
              ) : (
                <p className="text-slate-500">No image inside this element. Click directly on an image to replace it.</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 p-3 space-y-2">
              <div className="font-black text-slate-700 flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5" /> Link
              </div>
              {anchor ? (
                <>
                  <input className={input} value={href} onChange={(e) => setHref(e.target.value)} placeholder="https://… or /about" />
                  <select className={input} value={hrefScope} onChange={(e) => setHrefScope(e.target.value as any)}>
                    <option value="element">Only this link</option>
                    <option value="global">Every link with the same address</option>
                  </select>
                  <button type="button" onClick={applyLink} className={`${btn} bg-blue-700 text-white hover:bg-blue-800`}>
                    <Check className="w-3.5 h-3.5" /> Apply link
                  </button>
                </>
              ) : (
                <p className="text-slate-500">This element is not a link (buttons that open pages use built-in actions and cannot be re-pointed here).</p>
              )}
            </div>
          </>
        )}

        {tab === "more" && (
          <>
            <button type="button" onClick={() => el.parentElement && !isIgnored(el.parentElement) && onSelect(el.parentElement)} className={`${btn} bg-slate-100 hover:bg-slate-200 w-full justify-center`}>
              <ArrowUpToLine className="w-3.5 h-3.5" /> Select parent element (bigger area)
            </button>
            <button type="button" onClick={hideEl} className={`${btn} bg-red-600 text-white hover:bg-red-700 w-full justify-center`}>
              <Trash2 className="w-3.5 h-3.5" /> Delete (hide) this element
            </button>
            <p className="text-slate-500">
              Hidden elements are not removed from the code – you can restore them any time from Admin Panel → Edits → Hidden.
            </p>
            <button type="button" onClick={revertEl} className={`${btn} bg-slate-100 hover:bg-slate-200 w-full justify-center`}>
              <Undo2 className="w-3.5 h-3.5" /> Revert all edits on this element
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default LiveEditor;
