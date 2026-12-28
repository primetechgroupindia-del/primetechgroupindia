import React from "react";
import { BookOpen, EyeOff, Image as ImageIcon, Layers, MousePointerClick, Type } from "lucide-react";
import { useCMS } from "../cms/CMSProvider";
import { COLLECTIONS, getDefault } from "../cms/registry";
import { navigateTo } from "../lib/router";
import { Btn, Card, PageTitle, useT } from "./ui";

export const Dashboard: React.FC<{ go: (v: string) => void }> = ({ go }) => {
  const t = useT();
  const cms = useCMS();
  const c = cms.content;
  const modified = COLLECTIONS.filter((x) => c.collections[x.key] !== undefined && JSON.stringify(c.collections[x.key]) !== JSON.stringify(getDefault(x.key))).length;

  const stat = (icon: React.ReactNode, label: string, value: number | string, to: string) => (
    <button type="button" onClick={() => go(to)} className={`text-left rounded-2xl p-5 transition ${t.card} ${t.hover}`}>
      <div className={`mb-3 ${t.accent}`}>{icon}</div>
      <div className="text-3xl font-black">{value}</div>
      <div className={`text-xs font-semibold mt-0.5 ${t.muted}`}>{label}</div>
    </button>
  );

  return (
    <div>
      <PageTitle title="Dashboard" subtitle={`Welcome${cms.adminEmail ? `, ${cms.adminEmail}` : ""}. Control every part of the website from here.`} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stat(<Layers className="w-6 h-6" />, "Content lists edited", `${modified}/${COLLECTIONS.length}`, "content")}
        {stat(<Type className="w-6 h-6" />, "Text changes", c.texts.length, "edits")}
        {stat(<ImageIcon className="w-6 h-6" />, "Image & link changes", c.images.length + c.links.length, "edits")}
        {stat(<EyeOff className="w-6 h-6" />, "Hidden elements", c.hidden.length, "edits")}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <h3 className="font-black mb-2 flex items-center gap-2">
            <MousePointerClick className="w-5 h-5" /> Live Editor – click &amp; edit on the real website
          </h3>
          <p className={`text-sm mb-4 ${t.muted}`}>
            Open the website, press <b>Start editing</b>, then click any text, image, card or button. Choose Edit text, Change style, Replace image, Change link or Delete (hide). Press <b>Publish changes</b> when you are happy.
          </p>
          <Btn
            variant="primary"
            onClick={() => {
              cms.setEditMode(true);
              navigateTo("/");
            }}
          >
            Open Live Editor
          </Btn>
        </Card>
        <Card>
          <h3 className="font-black mb-2 flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Website Content – lists &amp; data
          </h3>
          <p className={`text-sm mb-4 ${t.muted}`}>
            Add, edit, reorder or delete books, journal papers, projects, services, contacts, statistics and more using simple forms.
          </p>
          <Btn onClick={() => go("content")}>Manage content</Btn>
        </Card>
        <Card>
          <h3 className="font-black mb-3">Status</h3>
          <dl className="text-sm space-y-1.5">
            <div className="flex justify-between">
              <dt className={t.muted}>Last published</dt>
              <dd className="font-semibold">{c.updatedAt ? new Date(c.updatedAt).toLocaleString() : "Never (original content)"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className={t.muted}>Published by</dt>
              <dd className="font-semibold">{c.updatedBy || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className={t.muted}>Version</dt>
              <dd className="font-semibold">{c.version}</dd>
            </div>
            <div className="flex justify-between">
              <dt className={t.muted}>Storage</dt>
              <dd className="font-semibold">{cms.storage === "supabase" ? "Supabase database" : cms.storage === "postgresql" ? "PostgreSQL database" : "Server files (cms-data folder)"}</dd>
            </div>
          </dl>
        </Card>
        <Card>
          <h3 className="font-black mb-2">How it works</h3>
          <ul className={`text-sm space-y-1.5 list-disc pl-5 ${t.muted}`}>
            <li>Your changes stay a <b>draft</b> until you press “Publish changes”.</li>
            <li>Every publish keeps a backup – restore any time from Backups.</li>
            <li>The original source code is never modified; edits are layered on top.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
