/** Shared helpers for the visual editor / DOM overrides. */

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const normalizeText = (s: string | null | undefined) => (s || "").replace(/\s+/g, " ").trim();

export const currentPage = () => {
  const p = window.location.pathname.replace(/\/+$/, "");
  return p === "" ? "/" : p;
};

/** Stable CSS path from #root to the element, using tag:nth-of-type. */
export function cssPath(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node.id !== "root" && node !== document.body && node !== document.documentElement) {
    const parent: Element | null = node.parentElement;
    if (!parent) break;
    const same = Array.from(parent.children).filter((c) => c.tagName === node!.tagName);
    parts.unshift(`${node.tagName.toLowerCase()}:nth-of-type(${same.indexOf(node) + 1})`);
    node = parent;
  }
  return "#root > " + parts.join(" > ");
}

/** Text fingerprint used so a saved path only matches the intended element. */
export const fingerprint = (el: Element) => normalizeText(el.textContent).slice(0, 40);

export const resolvePath = (path: string): Element | null => {
  try {
    return document.querySelector(path);
  } catch {
    return null;
  }
};

/** Human readable label for an element. */
export function describeElement(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const text = normalizeText(el.textContent).slice(0, 48);
  if (tag === "img") return `Image${(el as HTMLImageElement).alt ? ` – ${(el as HTMLImageElement).alt.slice(0, 40)}` : ""}`;
  return text ? `<${tag}> ${text}` : `<${tag}>`;
}

/** Resize + compress an image file to a data URI (keeps the saved content small). */
export function fileToDataUri(file: File, maxSize = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    if (file.type === "image/svg+xml") {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(new Error("Could not read file."));
      return r.readAsDataURL(file);
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas not supported."));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const type = file.type === "image/png" ? "image/png" : "image/jpeg";
      resolve(canvas.toDataURL(type, quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not load image."));
    };
    img.src = url;
  });
}

export const deepClone = <T,>(v: T): T => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
