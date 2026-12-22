import React, { useEffect, useRef } from "react";

interface SiteEffectsProps {
  darkMode?: boolean;
  /** Changes on every page switch so the reveal animation re-scans the new page */
  routeKey?: string;
}

const CARD_SELECTOR =
  'main [class*="rounded-2xl"], main [class*="rounded-xl"], main .bento-card';
const REVEAL_SELECTOR =
  'main section h2, main section [class*="rounded-2xl"], main section [class*="rounded-xl"], main section .bento-card';

/**
 * Visual-only layer. It never reads or changes app state, data or handlers:
 *  - top scroll-progress bar
 *  - soft cursor spotlight (desktop mouse only)
 *  - 3D perspective tilt on cards while hovered
 *  - staggered 3D "rise" reveal of section content on scroll
 * Everything respects prefers-reduced-motion.
 */
export const SiteEffects: React.FC<SiteEffectsProps> = ({ darkMode = false, routeKey = "" }) => {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // ---------- Scroll progress ----------
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // ---------- Cursor spotlight ----------
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = glowRef.current;
    if (!fine || reduce || !el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // ---------- 3D card tilt ----------
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let active: HTMLElement | null = null;

    const eligible = (el: HTMLElement): boolean => {
      if (el.closest('[role="dialog"], [data-no-tilt]')) return false;
      if (el.querySelector("input, textarea, select, iframe")) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 140 || r.height < 70) return false;
      if (r.width > 760 || r.height > 560) return false;
      const cls = el.className?.toString() ?? "";
      return /border|bg-|shadow/.test(cls);
    };

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease";
      el.style.transform = "";
      el.classList.remove("fx-tilting");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as HTMLElement | null)?.closest?.(CARD_SELECTOR) as HTMLElement | null;
      if (!target || !eligible(target)) {
        if (active) {
          reset(active);
          active = null;
        }
        return;
      }
      if (active && active !== target) reset(active);
      active = target;

      const r = target.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const max = 7;
      target.style.transition = "transform 0.12s ease-out, box-shadow 0.3s ease";
      target.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(
        2
      )}deg) translateZ(0) scale3d(1.015, 1.015, 1.015)`;
      target.classList.add("fx-tilting");
    };

    const onLeaveDoc = () => {
      reset(active);
      active = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeaveDoc);
    window.addEventListener("blur", onLeaveDoc);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeaveDoc);
      window.removeEventListener("blur", onLeaveDoc);
      reset(active);
    };
  }, []);

  // ---------- Scroll reveal (3D rise) ----------
  const ioRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => (c as HTMLElement).dataset.fx)
            : [];
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.animationDelay = `${Math.min(idx, 6) * 70}ms`;
          el.classList.remove("fx-pre");
          el.classList.add("fx-rise");
          const done = () => {
            el.classList.remove("fx-rise");
            el.style.animationDelay = "";
            el.removeEventListener("animationend", done);
          };
          el.addEventListener("animationend", done);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    ioRef.current = io;
    return () => {
      io.disconnect();
      ioRef.current = null;
    };
  }, []);

  // Re-scan on every page change (pages are lazy loaded, so scan a few times)
  useEffect(() => {
    const io = ioRef.current;
    if (!io) return;

    const scan = () => {
      const all = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const set = new Set(all);
      all
        .filter((el) => {
          if (el.dataset.fx) return false;
          let p = el.parentElement;
          while (p) {
            if (set.has(p)) return false;
            p = p.parentElement;
          }
          return !el.closest('[role="dialog"]');
        })
        .forEach((el) => {
          el.dataset.fx = "1";
          el.classList.add("fx-pre");
          io.observe(el);
        });
    };

    const timers = [0, 80, 250, 600, 1200].map((ms) => window.setTimeout(scan, ms));
    // Safety net: never leave anything hidden
    const safety = window.setTimeout(() => {
      document.querySelectorAll(".fx-pre").forEach((n) => n.classList.remove("fx-pre"));
    }, 12000);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(safety);
    };
  }, [routeKey]);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="fx-progress fixed top-0 left-0 right-0 h-[3px] z-[90] origin-left pointer-events-none"
        style={{ transform: "scaleX(0)" }}
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className={`fx-cursor-glow ${darkMode ? "fx-cursor-glow-dark" : ""}`}
        style={{ opacity: 0 }}
      />
    </>
  );
};

export default SiteEffects;
