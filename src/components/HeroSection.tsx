import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { CircuitHero } from "./CircuitHero";
import { CountUp } from "./CountUp";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenAppointment: () => void;
  onAsk: (question: string) => void;
}

const EXAMPLES = ["How do I publish my book with ISBN?", "I need an ESP32 project for final year", "Can I patent my invention?", "मला रिसर्च पेपर पब्लिश करायचा आहे"];
const HEADLINE = ["Bring an idea.", "Build it.", "Protect it.", "Publish it."];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenAppointment, onAsk }) => {
  const section = useRef<HTMLElement>(null);
  const [question, setQuestion] = useState("");
  const [example, setExample] = useState(0);

  useEffect(() => {
    if (question || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setExample((n) => (n + 1) % EXAMPLES.length), 3600);
    return () => window.clearInterval(t);
  }, [question]);

  // Moving the mouse lights up the circuit board behind the text
  const light = (e: React.PointerEvent) => {
    const el = section.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <>
      <section id="home" ref={section} onPointerMove={light} className="hero-board relative overflow-hidden bg-[#0B1E3B] text-white">
        <div className="hero-light" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]" aria-label={HEADLINE.join(" ")}>
              {HEADLINE.map((w, i) => (
                <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
                  <span className="hero-word inline-block whitespace-nowrap" style={{ animationDelay: `${i * 0.14}s` }}>
                    {w}&nbsp;
                  </span>
                </span>
              ))}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300 max-w-xl">
              Prime Tech Group builds IoT products and engineering projects, publishes books and research, and helps you protect your invention.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAsk(question.trim() || EXAMPLES[example]);
                setQuestion("");
              }}
              className="mt-8 max-w-xl flex items-center gap-2 rounded-xl bg-white p-2 focus-within:ring-4 focus-within:ring-amber-400/50"
            >
              <div className="relative flex-1 min-w-0">
                <input
                  aria-label="Ask a question"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full bg-transparent px-3 py-2.5 text-base text-slate-900 outline-none"
                />
                {!question && (
                  <span key={example} aria-hidden="true" className="hero-example absolute inset-x-3 top-2.5 text-base text-slate-500 truncate pointer-events-none">
                    {EXAMPLES[example]}
                  </span>
                )}
              </div>
              <button type="submit" className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-4 sm:px-5 py-2.5 transition-colors">
                Ask <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-base font-semibold">
              <button type="button" onClick={() => onNavigate("contact")} className="underline underline-offset-4 decoration-amber-400 decoration-2 hover:text-amber-300">
                Discuss your project
              </button>
              <button type="button" onClick={onOpenAppointment} className="underline underline-offset-4 decoration-amber-400 decoration-2 hover:text-amber-300">
                Book a consultation
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <CircuitHero onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {COMPANY_INFO.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm leading-snug text-slate-600 dark:text-slate-400">{stat.label}</dt>
              <dd className="text-3xl font-bold tabular-nums text-[#0B1E3B] dark:text-white">
                <CountUp value={stat.count} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};
