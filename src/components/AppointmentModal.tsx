import React, { useState } from "react";
import { sendSubmission } from "../lib/submit";
import { FormError } from "./FormError";
import { Calendar, Clock, Mail, CheckCircle, Send, X, ShieldCheck, User, Phone, Sparkles } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  prefillService?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  prefillService = "IoT & Hardware Consulting",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: prefillService || "IoT & Hardware Consulting",
    date: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
    timeSlot: "11:00 AM - 12:00 PM",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { ticketId } = await sendSubmission("Appointment", formData);
      setTicketId(ticketId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const serviceCategories = [
    "IoT & Hardware Consulting",
    "Engineering Project Guidance",
    "IEEE & Scopus Research Consultation",
    "Patent & IP Novelty Filing",
    "Research & PhD Thesis Mentorship",
    "Industrial Automation & PCB Prototype",
  ];

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "02:00 PM - 03:00 PM",
    "03:30 PM - 04:30 PM",
    "05:00 PM - 06:00 PM",
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div
        className={`max-w-xl w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border overflow-y-auto max-h-[92vh] ${
          darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="w-11 h-11 rounded-2xl bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-6 h-6 text-slate-300" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold tracking-tight">Book a consultation</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choose a date and time. We will confirm it with you.
            </p>
          </div>
        </div>

        {ticketId ? (
          <div role="status" className="space-y-3">
            <CheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h4 className="font-bold text-lg">We have received your appointment request</h4>
            <p className="text-sm">
              Reference <strong className="font-mono">{ticketId}</strong>: {formData.date}, {formData.timeSlot}. We will contact you to confirm the time.
            </p>
            <button
              type="button"
              onClick={() => {
                setTicketId("");
                onClose();
              }}
              className="bg-[#0B1E3B] hover:bg-blue-900 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Your Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Er. / Dr. / Mr. Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl outline-none border transition ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl outline-none border transition ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Phone / WhatsApp</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl outline-none border transition ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Service Domain *</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl outline-none border transition ${
                    darkMode
                      ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                      : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                  }`}
                >
                  {serviceCategories.map((c, i) => (
                    <option key={i} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Preferred Date *</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl outline-none border transition ${
                    darkMode
                      ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                      : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400 uppercase">Time Slot *</label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl outline-none border transition ${
                    darkMode
                      ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                      : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                  }`}
                >
                  {timeSlots.map((ts, i) => (
                    <option key={i} value={ts}>
                      {ts}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase">Agenda / Requirement Details</label>
              <textarea
                rows={3}
                placeholder="Briefly state your hardware requirements, thesis topic, manuscript details, or patent inquiry..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl outline-none border transition ${
                  darkMode
                    ? "bg-slate-950 border-slate-800 focus:border-slate-700 text-white"
                    : "bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-900"
                }`}
              ></textarea>
            </div>

            <FormError message={error} />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 rounded-xl border border-slate-700 shadow-xs transition flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4 text-slate-300" />
              <span>{loading ? "Booking Appointment..." : "Request appointment"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
