import React, { useEffect, useRef, useState } from "react";
import { Btn, useT } from "./ui";

const VIEW = 260;
const OUT = 480;

/** Drag and zoom a photo inside the circle; gives back a small square image. */
export const PhotoCrop: React.FC<{ file: File; onDone: (blob: Blob) => void; onCancel: () => void }> = ({ file, onDone, onCancel }) => {
  const t = useT();
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 }); // offset of the picture centre
  const [error, setError] = useState("");
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const i = new Image();
    i.onload = () => {
      setImg(i);
      // faces are usually in the upper part of a portrait photo
      if (i.height > i.width) setPos({ x: 0, y: ((i.height / i.width - 1) * VIEW) / 4 });
    };
    i.onerror = () => setError("This picture cannot be opened. Please use a JPG or PNG photo.");
    i.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const base = img ? VIEW / Math.min(img.width, img.height) : 1;
  const w = img ? img.width * base * zoom : VIEW;
  const h = img ? img.height * base * zoom : VIEW;
  const limit = (p: { x: number; y: number }, ww = w, hh = h) => ({
    x: Math.max(-(ww - VIEW) / 2, Math.min((ww - VIEW) / 2, p.x)),
    y: Math.max(-(hh - VIEW) / 2, Math.min((hh - VIEW) / 2, p.y)),
  });
  const p = limit(pos);

  const done = () => {
    const c = document.createElement("canvas");
    c.width = c.height = OUT;
    const k = OUT / VIEW;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, OUT, OUT);
    g.imageSmoothingQuality = "high";
    g.drawImage(img!, ((VIEW - w) / 2 + p.x) * k, ((VIEW - h) / 2 + p.y) * k, w * k, h * k);
    // Safari cannot write WebP and returns PNG for it, so JPEG is the common choice
    c.toBlob((b) => (b ? onDone(b) : setError("The photo could not be prepared.")), "image/jpeg", 0.88);
  };

  if (error) return <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>;
  return (
    <div className="flex flex-col items-center gap-4">
      <div
        role="img"
        aria-label="Photo preview. Drag to move it."
        className="relative overflow-hidden rounded-full cursor-grab active:cursor-grabbing touch-none bg-slate-200"
        style={{ width: VIEW, height: VIEW }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX - p.x, y: e.clientY - p.y };
        }}
        onPointerMove={(e) => drag.current && setPos(limit({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }))}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {img && <img src={img.src} alt="" draggable={false} className="absolute max-w-none select-none" style={{ width: w, height: h, left: (VIEW - w) / 2 + p.x, top: (VIEW - h) / 2 + p.y }} />}
      </div>
      <label className="w-64 text-sm">
        <span className={t.muted}>Drag the photo to move it. Zoom:</span>
        <input type="range" min={1} max={3} step={0.02} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full" />
      </label>
      <div className="flex gap-2">
        <Btn onClick={onCancel}>Cancel</Btn>
        <Btn variant="primary" onClick={done} disabled={!img}>Use this photo</Btn>
      </div>
    </div>
  );
};
