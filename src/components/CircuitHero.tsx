import React, { useEffect, useRef, useState } from "react";
import { BookOpen, Cpu, FileText, Globe, Lightbulb, ShieldCheck } from "lucide-react";

/** Order of the journey: an idea is built, protected, then published. */
const NODES = [
  { id: "projects", icon: Lightbulb, label: "Projects", text: "Plan it with guidance for your domain and level.", side: "l", y: 56 },
  { id: "iot", icon: Cpu, label: "IoT", text: "Build it: firmware, PCB, sensors and enclosure.", side: "r", y: 56 },
  { id: "patents", icon: ShieldCheck, label: "Patents", text: "Protect it with a prior-art search and filing.", side: "r", y: 240 },
  { id: "pjsei-journal", icon: FileText, label: "Journal", text: "Share the research in our peer-reviewed journal.", side: "r", y: 424 },
  { id: "publication", icon: BookOpen, label: "Books", text: "Turn the knowledge into a book with ISBN.", side: "l", y: 424 },
  { id: "online-services", icon: Globe, label: "Services", text: "Get help with formatting, CAD, software or thesis.", side: "l", y: 240 },
] as const;

const trace = (side: "l" | "r", y: number) => {
  const m = (x: number) => (side === "l" ? x : 560 - x);
  if (y === 240) return `M${m(204)} 240H${m(138)}`;
  const pin = y < 240 ? 206 : 274;
  const d = y < 240 ? -1 : 1;
  return `M${m(204)} ${pin}H${m(184)}L${m(166)} ${pin + 18 * d}V${y - 18 * d}L${m(148)} ${y}H${m(138)}`;
};

/** An idea in the centre chip sends a signal to each division in turn. */
export const CircuitHero: React.FC<{ onNavigate: (id: string) => void }> = ({ onNavigate }) => {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((n) => (n + 1) % NODES.length), 2800);
    return () => window.clearTimeout(t);
  }, [active, held, visible]);

  const Icon = NODES[active].icon;
  return (
    <div ref={ref} onMouseLeave={() => setHeld(false)}>
      <div className="relative w-full aspect-[560/480]">
        <svg viewBox="0 0 560 480" fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible">
          {NODES.map((n, i) => (
            <g key={n.id}>
              <path d={trace(n.side, n.y)} pathLength={1} className="circuit-trace" style={{ animationDelay: `${0.35 + i * 0.12}s` }} />
              {i === active && <path key={`p${active}`} d={trace(n.side, n.y)} pathLength={1} className="circuit-lit" />}
            </g>
          ))}
          {/* chip pins, top and bottom */}
          {[226, 248, 270, 290, 312, 334].map((x) => (
            <path key={x} d={`M${x} 164V148M${x} 316V332`} stroke="#3B5B8C" strokeWidth="3" strokeLinecap="round" />
          ))}
        </svg>

        <div className="circuit-chip absolute left-[36.4%] top-[34.2%] w-[27.2%] h-[31.6%] rounded-xl bg-[#13305C] border border-[#4B73AD] flex flex-col items-center justify-center text-center text-white">
          <span key={active} className="circuit-icon">
            <Icon className="w-7 h-7 sm:w-10 sm:h-10 text-amber-300" strokeWidth={1.6} />
          </span>
          <span className="mt-1.5 text-xs sm:text-sm font-semibold">Your idea</span>
        </div>

        {NODES.map((n, i) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onNavigate(n.id)}
            onMouseEnter={() => {
              setHeld(true);
              setActive(i);
            }}
            onFocus={() => {
              setHeld(true);
              setActive(i);
            }}
            onBlur={() => setHeld(false)}
            style={{ top: `${(n.y / 480) * 100}%`, [n.side === "l" ? "left" : "right"]: 0, animationDelay: `${0.7 + i * 0.12}s` }}
            className={`circuit-node absolute w-[24.6%] -translate-y-1/2 min-h-12 rounded-lg border text-sm sm:text-base font-semibold ${
              i === active ? "bg-amber-400 border-amber-400 text-slate-950 delay-300" : "bg-[#0F284E] border-[#34558A] text-slate-100"
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>
      <p className="mt-5 text-center text-base text-slate-200 min-h-12 sm:min-h-6">
        <span key={active} className="circuit-caption">{NODES[active].text}</span>
      </p>
    </div>
  );
};
