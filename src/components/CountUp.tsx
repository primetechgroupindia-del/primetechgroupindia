import React, { useEffect, useRef, useState } from "react";

/** Counts "500+" up from zero the first time it is seen. Shows the real value if motion is reduced. */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    setShown(value);
    const m = value.match(/^(\d+)(.*)$/);
    if (!m || !ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(m[1]);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, now - start) / 1300); // the first frame can be stamped before "start"
        setShown(`${Math.round(target * (1 - Math.pow(1 - p, 4)))}${m[2]}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
};
