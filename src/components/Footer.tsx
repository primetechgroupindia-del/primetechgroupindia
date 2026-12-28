import React, { useState } from "react";
import { COMPANY_INFO } from "../data/companyData";
import { navigateTo } from "../lib/router";
import { sendSubmission } from "../lib/submit";
import { PrimeTechLogo } from "./PrimeTechLogo";

const LINKS = [
  { id: "about", label: "About us" },
  { id: "publication", label: "PrimeTech Publication" },
  { id: "pjsei-journal", label: "PJSEI Journal" },
  { id: "iot", label: "Prime IoT" },
  { id: "projects", label: "Engineering Projects" },
  { id: "patents", label: "Patents & IP" },
  { id: "online-services", label: "Online Services" },
  { id: "contact", label: "Contact us" },
];

const link = "text-slate-300 hover:text-white hover:underline underline-offset-4";

export const Footer: React.FC<{ onNavigate: (sectionId: string) => void }> = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      await sendSubmission("Newsletter", { email });
      setState("done");
    } catch (err: any) {
      setError(err.message);
      setState("idle");
    }
  };

  return (
    <footer className="bg-[#071326] text-slate-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <PrimeTechLogo size={48} />
              <span className="font-bold text-xl text-white">Prime Tech Group</span>
            </div>
            <address className="not-italic leading-relaxed max-w-sm">{COMPANY_INFO.headOffice}</address>
            <a href={COMPANY_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
              Open in Google Maps
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <h2 className="font-bold text-white mb-3">Pages</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <button type="button" onClick={() => onNavigate(id)} className={`${link} text-left`}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-bold text-white mb-3">Contact</h2>
              <ul className="space-y-2.5">
                {COMPANY_INFO.contacts.map((c) => (
                  <li key={c.rawPhone}>
                    {c.name}:{" "}
                    <a href={`tel:+91${c.rawPhone}`} className={link}>
                      {c.phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${COMPANY_INFO.email}`} className={`${link} break-all`}>
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className={link}>
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-bold text-white mb-3">Newsletter</h2>
              {state === "done" ? (
                <p role="status" className="text-emerald-300">Thank you. Your email address has been saved.</p>
              ) : (
                <form onSubmit={subscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0 flex-1 bg-white/5 border border-white/20 px-3 py-2 rounded-lg text-white placeholder-slate-400"
                  />
                  <button type="submit" disabled={state === "sending"} className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-4 rounded-lg">
                    {state === "sending" ? "Saving…" : "Join"}
                  </button>
                </form>
              )}
              {error && <p role="alert" className="mt-2 text-red-300">{error}</p>}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-slate-400">
          <p>© {new Date().getFullYear()} Prime Tech Group</p>
          <div className="flex gap-6">
            <a href="/privacy" onClick={(e) => { e.preventDefault(); navigateTo("/privacy"); }} className="hover:text-white">Privacy</a>
            <a href="/admin" className="hover:text-white">Admin login</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
