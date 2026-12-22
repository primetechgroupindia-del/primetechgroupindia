import React, { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Copy, Pencil, Plus, RotateCcw, Search, Trash2 } from "lucide-react";
import { COLLECTIONS, getCurrent, getDefault, getDef, inferTemplate } from "../cms/registry";
import { useCMS } from "../cms/CMSProvider";
import { deepClone, uid } from "../cms/utils";
import { Badge, Btn, Card, Modal, PageTitle, useConfirm, useT } from "./ui";
import { HintsCtx, ValueEditor, computeHints, itemTitle } from "./ValueEditor";
import { inputBase } from "./ui";

const SUB_KEYS = ["category", "role", "domain", "type", "author", "date", "year", "level", "duration", "price"];
const subtitle = (item: any) => {
  if (!item || typeof item !== "object") return "";
  for (const k of SUB_KEYS) if (typeof item[k] === "string" || typeof item[k] === "number") return `${k}: ${item[k]}`;
  return "";
};

export const Collections: React.FC<{ initialKey?: string; onKey: (k: string) => void }> = ({ initialKey, onKey }) => {
  const t = useT();
  const cms = useCMS();
  const confirm = useConfirm();
  const [key, setKeyState] = useState(initialKey || COLLECTIONS[0].key);
  const setKey = (k: string) => {
    setKeyState(k);
    onKey(k);
    setQuery("");
  };
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<{ index: number | null; item: any } | null>(null);

  const def = getDef(key)!;
  const override = cms.content.collections[key];
  const data: any = override !== undefined ? override : getCurrent(key);
  const modified = override !== undefined && JSON.stringify(override) !== JSON.stringify(getDefault(key));
  const groups = useMemo(() => {
    const g: Record<string, typeof COLLECTIONS> = {};
    COLLECTIONS.forEach((c) => (g[c.group] ||= []).push(c));
    return g;
  }, []);

  const setData = (next: any) => {
    cms.update((d) => {
      if (JSON.stringify(next) === JSON.stringify(getDefault(key))) delete d.collections[key];
      else d.collections[key] = next;
    });
  };

  const minOne = def.kind === "array" && getDefault(key).length > 0;
  const hints = useMemo(() => (Array.isArray(data) ? computeHints(data) : {}), [data]);

  const items: any[] = Array.isArray(data) ? data : [];
  const visible = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !query || JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));

  const move = (i: number, d: number) => {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    setData(n);
  };

  const startAdd = () => {
    const tpl = deepClone(def.template ?? inferTemplate(items));
    if (tpl && typeof tpl === "object" && "id" in tpl) tpl.id = `${key}-${uid()}`;
    setEditing({ index: null, item: tpl });
  };

  const del = async (i: number) => {
    if (minOne && items.length <= 1) {
      await confirm("At least one item must stay in this list so the page can display. To remove it from the page, use the Live Editor → Delete (hide) instead.", { confirmLabel: "OK", danger: false });
      return;
    }
    if (await confirm(`Delete “${itemTitle(items[i], "this item")}”? You can undo until you publish.`)) {
      setData(items.filter((_, j) => j !== i));
    }
  };

  const reset = async () => {
    if (await confirm(`Reset “${def.label}” to the original content?`, { confirmLabel: "Reset" })) {
      cms.update((d) => {
        delete d.collections[key];
      });
    }
  };

  return (
    <div>
      <PageTitle title="Website Content" subtitle="Add, edit, reorder or delete the items shown on the website. Nothing here needs code." />
      <div className="grid lg:grid-cols-[260px_1fr] gap-5">
        {/* collection list */}
        <Card className="!p-3 h-fit lg:sticky lg:top-24">
          {Object.entries(groups).map(([g, list]) => (
            <div key={g} className="mb-3 last:mb-0">
              <div className={`px-2 pb-1 text-[10px] font-black uppercase tracking-widest ${t.muted}`}>{g}</div>
              {list.map((c) => {
                const mod = cms.content.collections[c.key] !== undefined && JSON.stringify(cms.content.collections[c.key]) !== JSON.stringify(getDefault(c.key));
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setKey(c.key)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-sm font-semibold flex items-center justify-between gap-2 ${
                      key === c.key ? (t.dark ? "bg-amber-400/15 text-amber-300" : "bg-blue-50 text-blue-800") : t.hover
                    }`}
                  >
                    <span className="truncate">{c.label}</span>
                    {mod && <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" title="Edited" />}
                  </button>
                );
              })}
            </div>
          ))}
        </Card>

        {/* editor */}
        <div className="min-w-0">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-black flex items-center gap-2 flex-wrap">
                  {def.label} {modified ? <Badge tone="amber">Edited</Badge> : <Badge>Original</Badge>}
                  {def.notShown && <Badge tone="blue">Not on site yet</Badge>}
                </h2>
                <p className={`text-sm mt-1 ${t.muted}`}>{def.description}</p>
              </div>
              <div className="flex gap-2">
                {modified && (
                  <Btn small onClick={reset}>
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </Btn>
                )}
                {def.kind === "array" && (
                  <Btn small variant="primary" onClick={startAdd}>
                    <Plus className="w-3.5 h-3.5" /> Add new
                  </Btn>
                )}
              </div>
            </div>

            {def.kind === "object" ? (
              <HintsCtx.Provider value={{}}>
                <ValueEditor value={data} template={undefined} onChange={setData} />
              </HintsCtx.Provider>
            ) : (
              <>
                <div className="relative mb-3">
                  <Search className={`absolute left-3 top-2.5 w-4 h-4 ${t.muted}`} />
                  <input className={`${inputBase} ${t.input} pl-9`} placeholder={`Search ${items.length} items…`} value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
                {items.length === 0 && <p className={`text-sm py-6 text-center ${t.muted}`}>No items yet – click “Add new”.</p>}
                <div className="space-y-2">
                  {visible.map(({ item, index }) => (
                    <div key={index} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 ${t.cardSoft}`}>
                      <span className={`text-xs font-black w-6 text-center ${t.muted}`}>{index + 1}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold truncate">{itemTitle(item, `Item ${index + 1}`)}</div>
                        <div className={`text-xs truncate ${t.muted}`}>{subtitle(item)}</div>
                      </div>
                      <Btn small onClick={() => setEditing({ index, item: deepClone(item) })}>
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </Btn>
                      <Btn small variant="ghost" onClick={() => move(index, -1)} disabled={index === 0 || !!query} aria-label="Up">
                        <ArrowUp className="w-3.5 h-3.5" />
                      </Btn>
                      <Btn small variant="ghost" onClick={() => move(index, 1)} disabled={index === items.length - 1 || !!query} aria-label="Down">
                        <ArrowDown className="w-3.5 h-3.5" />
                      </Btn>
                      <Btn
                        small
                        variant="ghost"
                        aria-label="Duplicate"
                        onClick={() => {
                          const c = deepClone(item);
                          if (c && typeof c === "object" && "id" in c) c.id = `${key}-${uid()}`;
                          const n = [...items];
                          n.splice(index + 1, 0, c);
                          setData(n);
                        }}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Btn>
                      <Btn small variant="ghost" onClick={() => del(index)} aria-label="Delete">
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </Btn>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        </div>
      </div>

      {editing && (
        <Modal
          wide
          title={editing.index === null ? `Add to ${def.label}` : `Edit: ${itemTitle(editing.item, "item")}`}
          onClose={() => setEditing(null)}
          footer={
            <>
              <Btn onClick={() => setEditing(null)}>Cancel</Btn>
              <Btn
                variant="primary"
                onClick={() => {
                  const n = [...items];
                  if (editing.index === null) n.push(editing.item);
                  else n[editing.index] = editing.item;
                  setData(n);
                  setEditing(null);
                }}
              >
                {editing.index === null ? "Add item" : "Apply changes"}
              </Btn>
            </>
          }
        >
          <HintsCtx.Provider value={hints}>
            <ValueEditor value={editing.item} template={inferTemplate(items.length ? items : [editing.item])} onChange={(v) => setEditing({ ...editing, item: v })} />
          </HintsCtx.Provider>
        </Modal>
      )}
    </div>
  );
};

export default Collections;
