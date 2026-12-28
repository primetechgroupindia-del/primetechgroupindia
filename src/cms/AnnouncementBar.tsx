import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Megaphone, X } from "lucide-react";
import { useCMS } from "./CMSProvider";

const TONES = {
  info: "bg-blue-700 text-white",
  success: "bg-emerald-600 text-white",
  warning: "bg-amber-500 text-slate-900",
};

/** Optional announcement pill – content is controlled from the Super Admin panel. */
export const AnnouncementBar: React.FC = () => {
  const { content } = useCMS();
  const a = content.settings.announcement;
  const key = `pt_ann_${a.text}`;
  const [closed, setClosed] = useState(() => {
    try {
      return sessionStorage.getItem(key) === "1";
    } catch {
      return false;
    }
  });
  if (!a.enabled || !a.text || closed) return null;

  return createPortal(
    <div
      data-cms-ui
      className={`fixed top-[76px] md:top-[108px] left-1/2 -translate-x-1/2 z-[44] max-w-[92vw] flex items-center gap-3 rounded-full px-4 py-2 shadow-xl text-xs sm:text-sm font-semibold ${TONES[a.tone] || TONES.info}`}
    >
      <Megaphone className="w-4 h-4 shrink-0" />
      <span className="truncate sm:whitespace-normal">{a.text}</span>
      {a.link && (
        <a href={a.link} className="underline underline-offset-2 whitespace-nowrap font-bold">
          {a.linkLabel || "Learn more"}
        </a>
      )}
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => {
          setClosed(true);
          try {
            sessionStorage.setItem(key, "1");
          } catch {
            /* ignore */
          }
        }}
        className="opacity-80 hover:opacity-100"
      >
        <X className="w-4 h-4" />
      </button>
    </div>,
    document.body
  );
};

export default AnnouncementBar;
