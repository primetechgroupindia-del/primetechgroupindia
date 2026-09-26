import React from "react";
import { Cpu, Send, Linkedin, Youtube, Twitter, ShieldCheck, Mail, MapPin, Phone, FileText, Sun, Moon } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { PrimeTechLogo } from "./PrimeTechLogo";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  darkMode: boolean;
  toggleDarkMode?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, darkMode, toggleDarkMode }) => {
  const [subscribed, setSubscribed] = React.useState(false);

  return (
    <footer className="bg-[#071326] text-slate-300 border-t border-blue-950/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate("home")}>
              <PrimeTechLogo size={54} />
              <div>
                <span className="font-black text-xl text-white tracking-tight">PRIME TECH </span>
                <span className="text-amber-400 font-extrabold text-xl">GROUP</span>
              </div>
            </div>

            <p className="text-xs text-amber-400 font-bold tracking-wider uppercase">
              Inform • Innovate • Inspire
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              A multidisciplinary organization dedicated to IoT product engineering, patent filing consultancy, research publication, and student skill development in India.
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-slate-300 border-t border-blue-950">
              <p className="font-extrabold text-amber-400 text-[11px] uppercase tracking-wider">Registered Office:</p>
              <p className="text-slate-400 text-[11px] leading-relaxed flex items-start space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.headOffice}{" "}
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:underline font-bold inline-flex items-center ml-1"
                  >
                    (View on Google Maps ↗)
                  </a>
                </span>
              </p>
              <p className="font-extrabold text-amber-400 text-[11px] uppercase tracking-wider pt-1">Direct Contacts:</p>
              <p>📞 <strong>Prashant Raut:</strong> <a href="tel:7218974101" className="text-blue-300 hover:underline">7218974101</a></p>
              <p>📞 <strong>Roshan Raut:</strong> <a href="tel:8007765017" className="text-amber-400 hover:underline">8007765017</a></p>
              <p>✉️ <strong>Email:</strong> <a href="mailto:primeiot.innovation@gmail.com" className="text-emerald-400 hover:underline">primeiot.innovation@gmail.com</a></p>
            </div>

            <div className="flex items-center space-x-3 pt-2 text-slate-400">
              <a href="#" className="w-8 h-8 rounded-lg bg-[#0B1E3B] border border-blue-900/60 flex items-center justify-center hover:text-blue-400 hover:border-blue-500 transition">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-[#0B1E3B] border border-blue-900/60 flex items-center justify-center hover:text-red-500 hover:border-red-500 transition">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-[#0B1E3B] border border-blue-900/60 flex items-center justify-center hover:text-sky-400 hover:border-sky-500 transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-[#0B1E3B] border border-blue-900/60 flex items-center justify-center hover:text-emerald-400 hover:border-emerald-500 transition">
                <ShieldCheck className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              {["home", "about", "publication", "pjsei-journal", "iot", "projects", "patents", "online-services", "contact"].map((sec) => (
                <li key={sec}>
                  <button
                    onClick={() => onNavigate(sec)}
                    className="hover:text-amber-400 transition capitalize text-slate-400 text-left"
                  >
                    {sec === "publication"
                      ? "PrimeTech Publication"
                      : sec === "pjsei-journal"
                      ? "PJSEI Journal"
                      : sec === "patents"
                      ? "Patent & IP Services"
                      : sec === "iot"
                      ? "Prime IoT"
                      : sec === "online-services"
                      ? "Online Services"
                      : sec === "contact"
                      ? "Contact Us"
                      : sec}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Divisions Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Divisions & Services</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onNavigate("pjsei-journal")} className="hover:text-amber-400 text-left text-amber-300 font-bold">PJSEI Research Journal (Vol. 1, Iss. 1)</button></li>
              <li><button onClick={() => onNavigate("publication")} className="hover:text-amber-400 text-left">PrimeTech Publication & ISBN</button></li>
              <li><button onClick={() => onNavigate("publication")} className="hover:text-amber-400 text-left">Basic Science (Physics & Chemistry)</button></li>
              <li><button onClick={() => onNavigate("iot")} className="hover:text-amber-400 text-left">ESP32 & Embedded Systems</button></li>
              <li><button onClick={() => onNavigate("projects")} className="hover:text-amber-400 text-left">BE/BTech & MTech Projects</button></li>
              <li><button onClick={() => onNavigate("patents")} className="hover:text-amber-400 text-left">Patent Prior-Art Search & Filing</button></li>
              <li><button onClick={() => onNavigate("online-services")} className="hover:text-amber-400 text-left">IEEE & Scopus Research Services</button></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Newsletter Subscription</h4>
            <p className="text-xs text-slate-400">
              Subscribe for monthly updates on technology trends, patent grant news, and research paper calls.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#0F284E] border border-blue-800 rounded-xl text-xs text-amber-300 font-semibold">
                ✓ Subscribed! You will receive updates at your inbox.
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full bg-[#0B1E3B] border border-blue-900/80 px-3.5 py-2 rounded-xl text-xs outline-none text-white placeholder-slate-400 focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-slate-950" />
                  <span>Subscribe Now</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-blue-950/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Prime Tech Group. All Rights Reserved. Designed for Innovators & Researchers.</p>
          
          <div className="flex flex-wrap items-center gap-4">
            {toggleDarkMode && (
              <button
                type="button"
                onClick={toggleDarkMode}
                className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-[#0B1E3B] border border-blue-900/80 text-amber-300 hover:text-amber-200 transition font-bold"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-blue-400" />}
                <span>{darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
              </button>
            )}

            <div className="flex space-x-3 text-slate-500">
              <a href="#" className="hover:underline text-slate-400">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:underline text-slate-400">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:underline text-slate-400">IP & Security Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
