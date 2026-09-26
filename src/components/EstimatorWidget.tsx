import React, { useState } from "react";
import { Calculator, Clock, Coins, CheckCircle, Send, X, ShieldCheck } from "lucide-react";

interface EstimatorWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (summary: string) => void;
  darkMode: boolean;
}

export const EstimatorWidget: React.FC<EstimatorWidgetProps> = ({
  isOpen,
  onClose,
  onRequestQuote,
  darkMode,
}) => {
  const [serviceType, setServiceType] = useState<"IoT" | "Publication" | "Patent" | "Research" | "Thesis">("IoT");
  const [complexity, setComplexity] = useState<"Basic" | "Intermediate" | "Advanced">("Intermediate");
  const [urgency, setUrgency] = useState<"Standard" | "Express" | "Urgent">("Standard");
  const [addOns, setAddOns] = useState<string[]>([]);

  if (!isOpen) return null;

  // Calculation Logic for Timeline & Deliverables
  let timeline = "10-14 Days";

  if (serviceType === "IoT") {
    timeline = complexity === "Basic" ? "7 Business Days" : complexity === "Intermediate" ? "14 Business Days" : "25 Business Days";
  } else if (serviceType === "Publication") {
    timeline = complexity === "Basic" ? "3-5 Days (ISBN & Proofing)" : complexity === "Intermediate" ? "10 Days (Typesetting & Print Batch)" : "20 Days (Global Print & Distribution)";
  } else if (serviceType === "Patent") {
    timeline = complexity === "Basic" ? "3-5 Days (Search Report)" : complexity === "Intermediate" ? "7 Days (Specification Drafting)" : "Full Filing + IPO FER Defense";
  } else if (serviceType === "Research") {
    timeline = complexity === "Basic" ? "3 Days (Literature Review)" : complexity === "Intermediate" ? "7 Days (IEEE Paper Draft)" : "Full Scopus Journal Submission";
  } else if (serviceType === "Thesis") {
    timeline = complexity === "Basic" ? "24 Hours (Plagiarism Scan)" : complexity === "Intermediate" ? "5 Days (IEEE Formatting)" : "15 Days (Complete Thesis)";
  }

  const toggleAddOn = (item: string) => {
    if (addOns.includes(item)) {
      setAddOns(addOns.filter((i) => i !== item));
    } else {
      setAddOns([...addOns, item]);
    }
  };

  const getAddOnOptions = () => {
    if (serviceType === "IoT") return ["Custom PCB Enclosure 3D Print", "Mobile App Dashboard (Android/iOS)", "Firebase Cloud Database Sync"];
    if (serviceType === "Publication") return ["Official 13-Digit ISBN Allotment", "LaTeX Equation & Circuit Typesetting", "Amazon KDP & Google Books Global Listing", "Physical Author Copy Delivery (10-50 copies)"];
    if (serviceType === "Patent") return ["Expedited FER Hearing Representation", "DPIIT Startup Waiver Registration", "Global PCT International Search"];
    if (serviceType === "Research") return ["Scopus/IEEE Journal Targeting", "LaTeX Master Formatting", "Turnitin Similarity Clearance"];
    return ["Turnitin Official Similarity Certificate", "High-Res Vector Schematic Redraw", "LaTeX Source Files & Presentation Slides"];
  };

  const summaryText = `Project Inquiry: ${serviceType === "Publication" ? "PrimeTech Book Publication & ISBN" : serviceType} (${complexity} Complexity, ${urgency} Delivery). Expected Timeline: ${timeline}. Deliverables/Add-ons: ${addOns.join(", ") || "Standard Package"}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div
        className={`max-w-2xl w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border overflow-y-auto max-h-[90vh] ${
          darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold">Requirement & Timeline Estimator</h3>
            <p className="text-xs text-slate-400">Estimate delivery timelines & scope of work for Prime Tech Group services.</p>
          </div>
        </div>

        {/* Service Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Select Service Domain:</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-bold">
            {(["IoT", "Publication", "Patent", "Research", "Thesis"] as const).map((s) => (
              <button
                key={s}
                onClick={() => {
                  setServiceType(s);
                  setAddOns([]);
                }}
                className={`py-2.5 rounded-xl border transition text-center ${
                  serviceType === s
                    ? "bg-amber-500 text-slate-950 font-black border-amber-500"
                    : "bg-slate-800/50 border-slate-700 text-slate-300"
                }`}
              >
                {s === "IoT" ? "IoT Systems" : s === "Publication" ? "Book & ISBN" : s === "Patent" ? "Patent Filing" : s === "Research" ? "Research Paper" : "Thesis Guidance"}
              </button>
            ))}
          </div>
        </div>

        {/* Complexity Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Scope & Complexity:</label>
          <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
            {(["Basic", "Intermediate", "Advanced"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setComplexity(c)}
                className={`py-2 rounded-xl border transition ${
                  complexity === c
                    ? "bg-blue-600 text-white font-bold border-blue-500"
                    : "bg-slate-800/50 border-slate-700 text-slate-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Urgency Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Delivery Speed:</label>
          <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
            {(["Standard", "Express", "Urgent"] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUrgency(u)}
                className={`py-2 rounded-xl border transition ${
                  urgency === u
                    ? "bg-emerald-600 text-white font-bold border-emerald-500"
                    : "bg-slate-800/50 border-slate-700 text-slate-300"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Optional Deliverables / Add-ons:</label>
          <div className="space-y-1.5">
            {getAddOnOptions().map((opt, i) => (
              <label
                key={i}
                className="flex items-center space-x-2 text-xs cursor-pointer p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 text-slate-200"
              >
                <input
                  type="checkbox"
                  checked={addOns.includes(opt)}
                  onChange={() => toggleAddOn(opt)}
                  className="rounded text-amber-500 focus:ring-0"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Calculated Result Box */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-amber-400 block">
              Estimated Delivery Time
            </span>
            <span className="text-xl sm:text-2xl font-black text-white flex items-center space-x-2 mt-0.5">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>{timeline}</span>
            </span>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Includes quality assurance & technical support</span>
            </p>
          </div>

          <button
            onClick={() => {
              onClose();
              onRequestQuote(summaryText);
            }}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl shadow-lg transition flex items-center justify-center space-x-1.5 whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Request Official Proposal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
