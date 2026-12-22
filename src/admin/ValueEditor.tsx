import React, { createContext, useContext, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, ImagePlus, Plus, Trash2 } from "lucide-react";
import { Btn, inputBase, useT } from "./ui";
import { deepClone, fileToDataUri, uid } from "../cms/utils";
import { inferTemplate } from "../cms/registry";

/**
 * Generic, schema-less form generator. It builds an editor for any JSON value
 * (text, numbers, switches, lists, nested objects, image upload) so the Super Admin
 * never has to touch code.
 */

const pretty = (k: string) =>
  k
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/^./, (c) => c.toUpperCase());

const isImageKey = (k?: string) => !!k && /(image|img|cover|avatar|photo|logo|thumbnail)/i.test(k) && !/pdf/i.test(k);
const LONG_KEYS = /^(description|desc|content|bio|abstract|summary|quote|message|text|rule|subtext|address|headOffice)$/i;
const TITLE_KEYS = ["title", "name", "label", "heading", "question", "step", "id"];

export const itemTitle = (item: any, fallback: string) => {
  if (item && typeof item === "object") {
    for (const k of TITLE_KEYS) if (typeof item[k] === "string" && item[k].trim()) return item[k];
    if (typeof item.title === "string") return item.title;
  }
  if (typeof item === "string") return item;
  return fallback;
};

/** Suggested values per field name (e.g. existing categories) → shown as a dropdown list. */
export const HintsCtx = createContext<Record<string, string[]>>({});
export const computeHints = (items: any[]): Record<string, string[]> => {
  const seen: Record<string, Set<string>> = {};
  items.forEach((it) => {
    if (it && typeof it === "object")
      Object.entries(it).forEach(([k, v]) => {
        if (typeof v === "string" && v.length > 0 && v.length <= 48) (seen[k] ||= new Set()).add(v);
      });
  });
  const out: Record<string, string[]> = {};
  Object.entries(seen).forEach(([k, set]) => {
    if (set.size >= 2 && set.size <= 14 && items.length >= set.size) out[k] = Array.from(set);
  });
  return out;
};

interface VEProps {
  value: any;
  onChange: (v: any) => void;
  fieldKey?: string;
  label?: string;
  hints?: string[];
  template?: any;
}

const ImageField: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const onFile = async (f?: File | null) => {
    if (!f) return;
    setBusy(true);
    setErr("");
    try {
      onChange(await fileToDataUri(f));
    } catch (e: any) {
      setErr(e.message || "Upload failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input className={`${inputBase} ${t.input}`} value={value?.startsWith("data:") ? "(uploaded image)" : value || ""} readOnly={value?.startsWith("data:")} onChange={(e) => onChange(e.target.value)} placeholder="Image URL" />
        <label className="inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white cursor-pointer whitespace-nowrap">
          <ImagePlus className="w-4 h-4" /> {busy ? "…" : "Upload"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
      </div>
      {value && (value.startsWith("http") || value.startsWith("data:") || value.startsWith("/")) && (
        <img src={value} alt="" className="h-24 rounded-lg object-cover border border-slate-300" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} />
      )}
      {err && <p className="text-xs text-red-500">{err}</p>}
    </div>
  );
};

const Row: React.FC<{ label?: string; children: React.ReactNode }> = ({ label, children }) => {
  const t = useT();
  return (
    <div>
      {label && <label className={`block text-xs font-bold mb-1 ${t.muted}`}>{label}</label>}
      {children}
    </div>
  );
};

/* ---------- list of primitives ---------- */
const PrimitiveList: React.FC<{ value: any[]; onChange: (v: any[]) => void; numeric?: boolean }> = ({ value, onChange, numeric }) => {
  const t = useT();
  const move = (i: number, d: number) => {
    const n = [...value];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-1.5">
          <input
            className={`${inputBase} ${t.input}`}
            type={numeric ? "number" : "text"}
            value={v ?? ""}
            onChange={(e) => onChange(value.map((x, j) => (j === i ? (numeric ? Number(e.target.value) : e.target.value) : x)))}
          />
          <Btn small variant="ghost" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
            <ArrowUp className="w-3.5 h-3.5" />
          </Btn>
          <Btn small variant="ghost" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label="Move down">
            <ArrowDown className="w-3.5 h-3.5" />
          </Btn>
          <Btn small variant="ghost" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Remove">
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
          </Btn>
        </div>
      ))}
      <Btn small onClick={() => onChange([...value, numeric ? 0 : ""])}>
        <Plus className="w-3.5 h-3.5" /> Add
      </Btn>
    </div>
  );
};

/* ---------- list of objects ---------- */
const ObjectList: React.FC<{ value: any[]; onChange: (v: any[]) => void; label?: string }> = ({ value, onChange, label }) => {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  const template = useMemo(() => inferTemplate(value), [value]);
  const move = (i: number, d: number) => {
    const n = [...value];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
    setOpen(j);
  };
  const add = () => {
    const item = deepClone(template);
    if (item && typeof item === "object" && "id" in item) item.id = `item-${uid()}`;
    onChange([...value, item]);
    setOpen(value.length);
  };
  return (
    <div className="space-y-2">
      {value.map((item, i) => (
        <div key={i} className={`rounded-xl ${t.cardSoft}`}>
          <div className="flex items-center gap-1.5 px-3 py-2">
            <button type="button" className="flex items-center gap-2 flex-1 min-w-0 text-left" onClick={() => setOpen(open === i ? null : i)}>
              {open === i ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
              <span className="text-sm font-bold truncate">
                {i + 1}. {itemTitle(item, `${label || "Item"} ${i + 1}`)}
              </span>
            </button>
            <Btn small variant="ghost" onClick={() => move(i, -1)} disabled={i === 0}>
              <ArrowUp className="w-3.5 h-3.5" />
            </Btn>
            <Btn small variant="ghost" onClick={() => move(i, 1)} disabled={i === value.length - 1}>
              <ArrowDown className="w-3.5 h-3.5" />
            </Btn>
            <Btn
              small
              variant="ghost"
              onClick={() => {
                const c = deepClone(item);
                if (c && typeof c === "object" && "id" in c) c.id = `item-${uid()}`;
                const n = [...value];
                n.splice(i + 1, 0, c);
                onChange(n);
              }}
              aria-label="Duplicate"
            >
              <Copy className="w-3.5 h-3.5" />
            </Btn>
            <Btn small variant="ghost" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Delete">
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
            </Btn>
          </div>
          {open === i && (
            <div className={`px-3 pb-3 pt-1 border-t ${t.border}`}>
              <ValueEditor value={item} template={template} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
            </div>
          )}
        </div>
      ))}
      <Btn small onClick={add}>
        <Plus className="w-3.5 h-3.5" /> Add item
      </Btn>
    </div>
  );
};

/* ---------- main recursive editor ---------- */
export const ValueEditor: React.FC<VEProps> = ({ value, onChange, fieldKey, label, hints: hintsProp, template }) => {
  const t = useT();
  const hintMap = useContext(HintsCtx);
  const hints = hintsProp ?? (fieldKey ? hintMap[fieldKey] : undefined);

  if (Array.isArray(value)) {
    const objects = value.length > 0 && value.every((v) => v && typeof v === "object" && !Array.isArray(v));
    const numbers = value.length > 0 && value.every((v) => typeof v === "number");
    return (
      <Row label={label}>
        {objects ? (
          <ObjectList value={value} onChange={onChange} label={label} />
        ) : value.length === 0 && template && typeof template === "object" ? (
          <ObjectList value={value} onChange={onChange} label={label} />
        ) : (
          <PrimitiveList value={value} onChange={onChange} numeric={numbers} />
        )}
      </Row>
    );
  }

  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    const missing = template && typeof template === "object" ? Object.keys(template).filter((k) => !(k in value)) : [];
    return (
      <Row label={label}>
        <div className={`space-y-3 ${label ? `pl-3 border-l-2 ${t.border}` : ""}`}>
          {keys.map((k) => (
            <ValueEditor
              key={k}
              fieldKey={k}
              label={pretty(k)}
              value={value[k]}
              template={template?.[k]}
              onChange={(v) => onChange({ ...value, [k]: v })}
            />
          ))}
          {missing.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {missing.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => onChange({ ...value, [k]: deepClone(template[k]) })}
                  className="text-[11px] font-bold px-2 py-1 rounded-full border border-dashed border-slate-400 hover:bg-blue-50 hover:text-blue-700"
                >
                  + {pretty(k)}
                </button>
              ))}
            </div>
          )}
        </div>
      </Row>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2 text-sm font-semibold cursor-pointer">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4" />
        {label}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <Row label={label}>
        <input type="number" className={`${inputBase} ${t.input}`} value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      </Row>
    );
  }

  // string / null / undefined
  const str = value == null ? "" : String(value);
  if (isImageKey(fieldKey)) {
    return (
      <Row label={label}>
        <ImageField value={str} onChange={onChange} />
      </Row>
    );
  }
  const long = str.length > 90 || str.includes("\n") || (fieldKey && LONG_KEYS.test(fieldKey));
  if (long) {
    return (
      <Row label={label}>
        <textarea rows={Math.min(10, Math.max(3, Math.ceil(str.length / 80)))} className={`${inputBase} ${t.input}`} value={str} onChange={(e) => onChange(e.target.value)} />
      </Row>
    );
  }
  const listId = hints && hints.length ? `dl-${fieldKey}-${hints.length}` : undefined;
  return (
    <Row label={label}>
      <input className={`${inputBase} ${t.input}`} value={str} list={listId} onChange={(e) => onChange(e.target.value)} />
      {listId && (
        <datalist id={listId}>
          {hints!.map((h) => (
            <option key={h} value={h} />
          ))}
        </datalist>
      )}
    </Row>
  );
};

export default ValueEditor;
