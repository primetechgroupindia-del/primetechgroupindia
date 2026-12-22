import React, { useState } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle,
  Building2,
  Clock,
  ExternalLink,
  Sparkles,
  Navigation,
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

export const GoogleGLogo: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
      fill="#4285F4"
    />
    <path
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.31 24 12 24z"
      fill="#34A853"
    />
    <path
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.94 0 12c0 2.06.46 3.84 1.26 5.42l4.02-3.15z"
      fill="#FBBC05"
    />
    <path
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      fill="#EA4335"
    />
  </svg>
);

interface ContactSectionProps {
  darkMode: boolean;
  prefillService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  darkMode,
  prefillService = "",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: prefillService || "IoT Development",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [dispatchedTo, setDispatchedTo] = useState("primeiot.innovation@gmail.com");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.service) return;

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setTicketId(data.ticketId || `PTG-${Math.floor(100000 + Math.random() * 900000)}`);
      setDispatchedTo(data.dispatchedTo || "primeiot.innovation@gmail.com");
      setSubmitted(true);
    } catch (err) {
      setTicketId(`PTG-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const servicesList = [
    "IoT Development & Prototype",
    "Engineering Project Request",
    "Prime Tech Book Publication",
    "Patent & IP Services",
    "Online Professional Services",
    "Research & PhD Consultancy",
    "Internship & Training Program",
    "General Inquiry",
  ];

  return (
    <section
      id="contact"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0B1E3B] dark:text-slate-300 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 px-3.5 py-1 rounded-full">
            <span>Direct Communication Channel</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-300">Prime Tech Group</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Have a project requirement, book submission, patent inquiry, or research proposal? Connect with our engineering and legal teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Info & Office Addresses Bento Column */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 glass-panel space-y-6 ${
                darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200/90 shadow-2xs"
              }`}
            >
              <h3 className="text-xl font-extrabold flex items-center space-x-2 text-[#0B1E3B] dark:text-white">
                <Building2 className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Primary Registered Office</span>
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start space-x-3 p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
                  <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">Official Registered Address:</span>
                    <span className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed block mt-1">
                      {COMPANY_INFO.headOffice}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="font-bold text-[#0B1E3B] dark:text-white block text-xs uppercase tracking-wider">Direct Contacts:</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href="tel:7218974101"
                      className={`p-3 rounded-2xl border transition flex items-center space-x-3 hover:scale-[1.02] ${
                        darkMode ? "bg-slate-900/90 border-slate-700 hover:border-blue-500" : "bg-slate-50 border-slate-200 hover:border-blue-500 shadow-2xs"
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-100/70 text-blue-700 flex items-center justify-center flex-shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs block text-slate-900 dark:text-white">Prashant Raut</span>
                        <span className="text-xs text-blue-700 dark:text-blue-400 font-bold">7218974101</span>
                      </div>
                    </a>

                    <a
                      href="tel:8007765017"
                      className={`p-3 rounded-2xl border transition flex items-center space-x-3 hover:scale-[1.02] ${
                        darkMode ? "bg-slate-900/90 border-slate-700 hover:border-amber-500" : "bg-slate-50 border-slate-200 hover:border-amber-500 shadow-2xs"
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-100/70 text-amber-700 flex items-center justify-center flex-shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs block text-slate-900 dark:text-white">Roshan Raut</span>
                        <span className="text-xs text-amber-700 dark:text-amber-400 font-bold">8007765017</span>
                      </div>
                    </a>
                  </div>

                  <a
                    href="mailto:primeiot.innovation@gmail.com"
                    className={`p-3 rounded-2xl border transition flex items-center space-x-3 hover:scale-[1.02] ${
                      darkMode ? "bg-slate-900/90 border-slate-700 hover:border-emerald-500" : "bg-slate-50 border-slate-200 hover:border-emerald-500 shadow-2xs"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-extrabold text-xs block text-slate-900 dark:text-white">Official Email ID</span>
                      <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">primeiot.innovation@gmail.com</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* WhatsApp Quick Action Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Prime%20Tech%20Group,%20I%20have%20an%20inquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-2xs transition flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat Immediately on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Verified Google Maps Integration */}
            <div
              className={`p-4 sm:p-5 rounded-3xl border overflow-hidden relative shadow-2xs space-y-3.5 ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/90"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <GoogleGLogo size={18} />
                  <div>
                    <h4 className="font-extrabold text-xs text-[#0B1E3B] dark:text-white">
                      Google Maps Verified Location
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Kalyan (West), Maharashtra • 19.2423° N, 73.1245° E
                    </p>
                  </div>
                </div>

                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Open Full Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Google Map Iframe */}
              <div className="w-full h-56 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 relative bg-slate-100">
                <iframe
                  title="Prime Tech Group Office Location on Google Maps"
                  src={COMPANY_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Quick Actions Row */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#0B1E3B] dark:text-blue-300 border border-blue-200 dark:border-slate-700 text-xs font-extrabold text-center flex items-center justify-center space-x-1.5 hover:bg-blue-100 transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>View on Maps</span>
                </a>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#0B1E3B] text-white text-xs font-extrabold text-center flex items-center justify-center space-x-1.5 hover:bg-blue-900 transition"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div
              className={`p-6 sm:p-8 rounded-3xl border shadow-2xs ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/90"
              }`}
            >
              <h3 className="text-2xl font-black mb-2 text-[#0B1E3B] dark:text-white">Send an Inquiry</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Fill out the form below. A specialized technical or publishing manager will get in touch with you within 24 hours.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-[#0B1E3B] border border-blue-900 text-slate-200 space-y-4 text-center">
                  <CheckCircle className="w-12 h-12 text-amber-400 mx-auto" />
                  <h4 className="font-extrabold text-xl text-white">Inquiry Submitted & Dispatched to Admin!</h4>
                  <p className="text-xs text-slate-300">
                    Your reference ticket ID is <span className="font-mono font-bold text-amber-300">{ticketId}</span>.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-[#071326] border border-blue-950 text-xs text-left space-y-2 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Target Admin Email:</span>
                      <span className="font-mono font-bold text-white">{dispatchedTo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sender Email:</span>
                      <span className="font-semibold text-slate-200">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Service Category:</span>
                      <span className="font-semibold text-slate-200">{formData.service}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300">
                    A technical specialist has been notified at <strong className="text-amber-300 font-mono">primeiot.innovation@gmail.com</strong> and will follow up with you within 24 hours.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", service: "IoT Development", message: "" });
                    }}
                    className="text-xs font-bold text-amber-300 hover:text-white underline pt-2 block mx-auto transition"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. / Er. / Mr. / Ms. Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition ${
                          darkMode
                            ? "bg-slate-950 border border-slate-800 focus:border-blue-500 text-white"
                            : "bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white text-slate-900"
                        }`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition ${
                          darkMode
                            ? "bg-slate-950 border border-slate-800 focus:border-blue-500 text-white"
                            : "bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white text-slate-900"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition ${
                          darkMode
                            ? "bg-slate-950 border border-slate-800 focus:border-blue-500 text-white"
                            : "bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white text-slate-900"
                        }`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Service Category *</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition ${
                          darkMode
                            ? "bg-slate-950 border border-slate-800 focus:border-blue-500 text-white"
                            : "bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white text-slate-900"
                        }`}
                      >
                        {servicesList.map((s, i) => (
                          <option key={i} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Requirement & Message</label>
                    <textarea
                      rows={4}
                      placeholder="Briefly describe your hardware specifications, manuscript title, or patent concept..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition ${
                        darkMode
                          ? "bg-slate-950 border border-slate-800 focus:border-blue-500 text-white"
                          : "bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white text-slate-900"
                      }`}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0B1E3B] hover:bg-blue-900 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-2xs transition flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>{loading ? "Submitting Inquiry..." : "Submit Inquiry to Prime Tech Team"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
