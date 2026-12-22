import React, { useState } from "react";
import { EyeOff, Image as ImageIcon, Link2, Palette, Trash2, Type, MousePointerClick } from "lucide-react";
import { useCMS } from "../cms/CMSProvider";
import { navigateTo } from "../lib/router";
import { Badge, Btn, Card, PageTitle, inputBase, useConfirm, useT } from "./ui";

type Tab = "texts" | "images" | "links" | "styles" | "hidden";

export const Edits: React.FC = () => {
  const t = useT();
  const cms = useCMS();
  const confirm = useConfirm();
  const [tab, setTab] = useState<Tab>("texts");
  const [q, setQ] = useState("");
  const c = cms.content;

  const tabs: { id: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { id: "texts", label: "Texts", icon: <Type className="w-4 h-4" />, count: c.texts.length },
    { id: "images", label: "Images", icon: <ImageIcon className="w-4 h-4" />, count: c.images.length },
    { id: "links", label: "Links", icon: <Link2 className="w-4 h-4" />, count: c.links.length },
    { id: "styles", label: "Styles", icon: <Palette className="w-4 h-4" />, count: c.styles.length },
    { id: "hidden", label: "Hidden", icon: <EyeOff className="w-4 h-4" />, count: c.hidden.length },
  ];

  const match = (s: string) => !q || s.toLowerCase().includes(q.toLowerCase());
  const scopeBadge = (scope: string, page?: string) => (
    <Badge tone={scope === "global" ? "blue" : scope === "page" ? "amber" : "gray"}>{scope === "global" ? "Whole site" : scope === "page" ? `Page ${page}` : `Element · ${page}`}</Badge>
  );

  const remove = async (kind: "texts" | "images" | "links" | "styles" | "hidden", id: string) => {
    if (await confirm("Remove this edit and restore the original?", { confirmLabel: "Restore original" })) {
      cms.update((d) => {
        (d as any)[kind] = (d as any)[kind].filter((x: any) => x.id !== id);
      });
    }
  };

  return (
    <div>
      <PageTitle
        title="Visual Edits"
        subtitle="Everything changed with the Live Editor appears here. Edit the new value or restore the original."
        right={
          <Btn
            variant="primary"
            onClick={() => {
              cms.setEditMode(true);
              navigateTo("/");
            }}
          >
            <MousePointerClick className="w-4 h-4" /> Open Live Editor
          </Btn>
        }
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setTab(x.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold ${
              tab === x.id ? "bg-blue-700 text-white" : `${t.card} ${t.hover}`
            }`}
          >
            {x.icon} {x.label} <span className="opacity-70">({x.count})</span>
          </button>
        ))}
        <input className={`${inputBase} ${t.input} max-w-xs ml-auto`} placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <Card>
        {tab === "texts" && (
          <List empty="No text edits yet. Use the Live Editor on the website: click any text → change it.">
            {c.texts
              .filter((x) => match(x.original + x.value))
              .map((x) => (
                <Row key={x.id} onDelete={() => remove("texts", x.id)}>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">{scopeBadge(x.scope, x.page)}</div>
                  <div className={`text-xs line-through mb-1 ${t.muted}`}>{x.original}</div>
                  <textarea
                    rows={2}
                    className={`${inputBase} ${t.input}`}
                    value={x.value}
                    onChange={(e) =>
                      cms.update((d) => {
                        const f = d.texts.find((y) => y.id === x.id);
                        if (f) f.value = e.target.value;
                      })
                    }
                  />
                </Row>
              ))}
          </List>
        )}
        {tab === "images" && (
          <List empty="No image replacements yet.">
            {c.images
              .filter((x) => match(x.original + x.value))
              .map((x) => (
                <Row key={x.id} onDelete={() => remove("images", x.id)}>
                  <div className="flex items-center gap-3">
                    <img src={x.value} alt="" className="w-20 h-14 object-cover rounded-lg border border-slate-300" />
                    <div className="min-w-0 text-xs">
                      {scopeBadge(x.scope, x.page)}
                      <div className={`truncate mt-1 ${t.muted}`}>Replaced: {x.original.slice(0, 70)}</div>
                    </div>
                  </div>
                </Row>
              ))}
          </List>
        )}
        {tab === "links" && (
          <List empty="No link changes yet.">
            {c.links
              .filter((x) => match(x.original + x.value))
              .map((x) => (
                <Row key={x.id} onDelete={() => remove("links", x.id)}>
                  <div className="mb-1">{scopeBadge(x.scope, x.page)}</div>
                  <div className={`text-xs line-through mb-1 ${t.muted}`}>{x.original}</div>
                  <input
                    className={`${inputBase} ${t.input}`}
                    value={x.value}
                    onChange={(e) =>
                      cms.update((d) => {
                        const f = d.links.find((y) => y.id === x.id);
                        if (f) f.value = e.target.value;
                      })
                    }
                  />
                </Row>
              ))}
          </List>
        )}
        {tab === "styles" && (
          <List empty="No style changes yet.">
            {c.styles
              .filter((x) => match(x.label + JSON.stringify(x.css)))
              .map((x) => (
                <Row key={x.id} onDelete={() => remove("styles", x.id)}>
                  <div className="text-sm font-bold truncate">{x.label}</div>
                  <div className={`text-xs mt-0.5 ${t.muted}`}>
                    Page {x.page} · {Object.entries(x.css).map(([k, v]) => `${k}: ${v}`).join("; ")}
                  </div>
                </Row>
              ))}
          </List>
        )}
        {tab === "hidden" && (
          <List empty="Nothing is hidden. In the Live Editor choose an element → More → Delete (hide).">
            {c.hidden
              .filter((x) => match(x.label))
              .map((x) => (
                <Row key={x.id} onDelete={() => remove("hidden", x.id)} deleteLabel="Restore">
                  <div className="text-sm font-bold truncate">{x.label}</div>
                  <div className={`text-xs mt-0.5 ${t.muted}`}>Page {x.page}</div>
                </Row>
              ))}
          </List>
        )}
      </Card>
    </div>
  );
};

const List: React.FC<{ children: React.ReactNode; empty: string }> = ({ children, empty }) => {
  const t = useT();
  const arr = React.Children.toArray(children).flat();
  if (!arr.length) return <p className={`text-sm text-center py-8 ${t.muted}`}>{empty}</p>;
  return <div className="space-y-3">{children}</div>;
};

const Row: React.FC<{ children: React.ReactNode; onDelete: () => void; deleteLabel?: string }> = ({ children, onDelete, deleteLabel }) => {
  const t = useT();
  return (
    <div className={`rounded-xl p-3 flex gap-3 items-start ${t.cardSoft}`}>
      <div className="flex-1 min-w-0">{children}</div>
      <Btn small variant="ghost" onClick={onDelete} aria-label={deleteLabel || "Remove"}>
        <Trash2 className="w-3.5 h-3.5 text-red-500" /> {deleteLabel || ""}
      </Btn>
    </div>
  );
};

export default Edits;
