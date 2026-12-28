import React, { useEffect, useRef, useState } from "react";
import { COMPANY_INFO } from "../data/companyData";

const ROLL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** "500+" as rolling odometer wheels; the plus sign pops in when they stop. */
const Odometer: React.FC<{ value: string; run: boolean; delay: number }> = ({ value, run, delay }) => {
  const chars = value.split("");
  const digits = chars.filter((c) => /\d/.test(c)).length;
  let n = -1;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="odo">
        {chars.map((c, i) => {
          if (!/\d/.test(c)) {
            return (
              <span key={i} className="odo-sign" data-run={run} style={{ transitionDelay: run ? `${delay + 1500 + digits * 120}ms` : "0ms" }}>
                {c}
              </span>
            );
          }
          n += 1;
          return (
            <span key={i} className="odo-window">
              <span
                className="odo-wheel"
                data-run={run}
                style={{ "--stop": Number(c) + 10, transitionDelay: run ? `${delay}ms` : "0ms", transitionDuration: run ? `${1500 + n * 120}ms` : "0ms" } as React.CSSProperties}
              >
                {ROLL.map((d, k) => (
                  <span key={k}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
};

/** Company numbers. They roll again each time the strip is scrolled back into view. */
export const StatsStrip: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.45) setRun(true);
        else if (!e.isIntersecting) setRun(false);
      },
      { threshold: [0, 0.45] }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-label="Prime Tech Group in numbers" className="stats-strip overflow-x-clip bg-[#071326] text-white" data-run={run}>
      <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
        {COMPANY_INFO.stats.map((stat, i) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="stat-line relative mt-4 pt-5 text-sm sm:text-base leading-snug text-slate-300" style={{ "--d": `${i * 160}ms` } as React.CSSProperties}>
              {stat.label}
            </dt>
            <dd className="text-5xl lg:text-[3.4rem] font-bold tabular-nums tracking-tight">
              <Odometer value={stat.count} run={run} delay={i * 160} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
