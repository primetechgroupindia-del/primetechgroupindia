export type EditScope = "global" | "page" | "element";

export interface TextEdit {
  id: string;
  scope: EditScope;
  page?: string;
  path?: string;
  original: string;
  value: string;
}

export interface ImageEdit {
  id: string;
  scope: "global" | "element";
  page?: string;
  path?: string;
  original: string;
  value: string;
}

export interface LinkEdit {
  id: string;
  scope: "global" | "element";
  page?: string;
  path?: string;
  original: string;
  value: string;
}

export interface HiddenEdit {
  id: string;
  page: string;
  path: string;
  fp: string;
  label: string;
}

export interface StyleEdit {
  id: string;
  page: string;
  path: string;
  fp: string;
  label: string;
  css: Record<string, string>;
}

export interface Announcement {
  enabled: boolean;
  text: string;
  link: string;
  linkLabel: string;
  tone: "info" | "success" | "warning";
}

export interface CMSSettings {
  announcement: Announcement;
  customCss: string;
  pages: Record<string, { enabled?: boolean; title?: string }>;
}

export interface CMSContent {
  version: number;
  updatedAt: string | null;
  updatedBy: string | null;
  texts: TextEdit[];
  images: ImageEdit[];
  links: LinkEdit[];
  hidden: HiddenEdit[];
  styles: StyleEdit[];
  collections: Record<string, any>;
  settings: CMSSettings;
}

export const emptyContent = (): CMSContent => ({
  version: 0,
  updatedAt: null,
  updatedBy: null,
  texts: [],
  images: [],
  links: [],
  hidden: [],
  styles: [],
  collections: {},
  settings: {
    announcement: { enabled: false, text: "", link: "", linkLabel: "", tone: "info" },
    customCss: "",
    pages: {},
  },
});

/** Make sure a (possibly partial / old) object has every field. */
export const normalizeContent = (raw: any): CMSContent => {
  const base = emptyContent();
  if (!raw || typeof raw !== "object") return base;
  const arr = (v: any) => (Array.isArray(v) ? v : []);
  return {
    version: Number(raw.version) || 0,
    updatedAt: raw.updatedAt || null,
    updatedBy: raw.updatedBy || null,
    texts: arr(raw.texts),
    images: arr(raw.images),
    links: arr(raw.links),
    hidden: arr(raw.hidden),
    styles: arr(raw.styles),
    collections: raw.collections && typeof raw.collections === "object" ? raw.collections : {},
    settings: {
      announcement: { ...base.settings.announcement, ...(raw.settings?.announcement || {}) },
      customCss: String(raw.settings?.customCss || ""),
      pages: raw.settings?.pages && typeof raw.settings.pages === "object" ? raw.settings.pages : {},
    },
  };
};
