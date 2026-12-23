import { authFetch } from "../cms/api";
import React, { useState, useEffect } from "react";
import { UserCheck, BookOpen, Layers, ShieldCheck, Download, CheckCircle, Clock, X, BarChart3, Users, Mail, Calendar, RefreshCw } from "lucide-react";

interface InquiryRecord {
  id: string;
  type: "Inquiry" | "Appointment" | "Manuscript";
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  appointmentDate?: string;
  appointmentTime?: string;
  timestamp: string;
  dispatchedTo: string;
  status: "Pending Admin Review" | "Confirmed" | "Completed";
}

interface PortalsModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const PortalsModal: React.FC<PortalsModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [activeRole, setActiveRole] = useState<"Student" | "Researcher" | "Admin">("Student");
  const [records, setRecords] = useState<InquiryRecord[]>([]);
  const [adminEmail, setAdminEmail] = useState("primeiot.innovation@gmail.com");
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  const fetchAdminData = async () => {
    setLoadingAdmin(true);
    try {
      const res = await authFetch("/api/admin/inquiries");
      const data = await res.json();
      if (data.records) setRecords(data.records);
      if (data.adminEmail) setAdminEmail(data.adminEmail);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAdmin(false);
    }
  };

  useEffect(() => {
    if (isOpen && activeRole === "Admin") {
      fetchAdminData();
    }
  }, [isOpen, activeRole]);

  const updateStatus = async (id: string, newStatus: "Pending Admin Review" | "Confirmed" | "Completed") => {
    try {
      await authFetch("/api/admin/inquiries/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchAdminData();
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div
        className={`max-w-4xl w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border overflow-y-auto max-h-[90vh] ${
          darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white p-1">
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold">Prime Tech Unified Portals</h3>
              <p className="text-xs text-slate-400">Integrated dashboard preview for Students, Researchers, and Administrators.</p>
            </div>
          </div>

          {/* Role Tabs */}
          <div className="flex space-x-1 bg-slate-800 p-1 rounded-xl text-xs font-bold">
            {(["Student", "Researcher", "Admin"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setActiveRole(r)}
                className={`px-4 py-1.5 rounded-lg transition ${
                  activeRole === r ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                {r} Portal
              </button>
            ))}
          </div>
        </div>

        {/* Student Portal Content */}
        {activeRole === "Student" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Assigned Project</span>
                <h4 className="font-bold text-sm text-blue-400 mt-1">Smart Grid Solar Microgrid</h4>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold mt-2 inline-block">
                  Status: Circuit Design Complete
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Internship Program</span>
                <h4 className="font-bold text-sm text-amber-400 mt-1">IoT & Embedded Systems (6 Months)</h4>
                <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold mt-2 inline-block">
                  85% Module Progress
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Report & Synopsis</span>
                <h4 className="font-bold text-sm text-emerald-400 mt-1">IEEE Double-Column Format</h4>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold mt-2 inline-block">
                  Turnitin Similarity: 4%
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700 space-y-3">
              <h4 className="font-bold text-sm">Downloadable Project Resources</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => alert("Downloading PCB Gerber & Circuit Diagram PDF package...")}
                  className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-200">Circuit Gerber & Schematics.zip</span>
                  <Download className="w-4 h-4 text-blue-400" />
                </button>
                <button
                  onClick={() => alert("Downloading IEEE Format Project Synopsis Word Document...")}
                  className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-200">IEEE Project Synopsis.docx</span>
                  <Download className="w-4 h-4 text-emerald-400" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Researcher Portal Content */}
        {activeRole === "Researcher" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Target Journal</span>
                <h4 className="font-bold text-sm text-emerald-400 mt-1">IEEE Internet of Things Journal</h4>
                <p className="text-[11px] text-slate-400 mt-1">Status: Manuscript Draft Review</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Plagiarism / Similarity</span>
                <h4 className="font-bold text-lg text-emerald-400 mt-1">3.2% (Turnitin Certified)</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Below 10% tolerance</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-xs text-slate-400">Patent Drafting Cell</span>
                <h4 className="font-bold text-lg text-blue-400 mt-1">Complete Specification</h4>
                <p className="text-[11px] text-emerald-400 mt-0.5 font-bold">Claims drafted (Form 2)</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700 space-y-3">
              <h4 className="font-bold text-sm">Paper & Patent Review Queue</h4>
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-200">Edge AI Embedded Sensor Node for Microgrid Load Balancing</p>
                  <span className="text-[10px] text-amber-400 font-medium">Stage: Scopus Journal Formatting & Reference Validation</span>
                </div>
                <span className="bg-amber-500/20 text-amber-300 px-2 py-1 rounded text-[10px] font-bold">In Review</span>
              </div>
            </div>
          </div>
        )}

        {/* Admin Portal Content */}
        {activeRole === "Admin" && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Official Admin Notification Inbox:</span>
                  <span className="font-mono font-bold text-slate-100 text-sm">{adminEmail}</span>
                </div>
              </div>
              <button
                onClick={fetchAdminData}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 font-semibold flex items-center space-x-1"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingAdmin ? "animate-spin text-slate-300" : ""}`} />
                <span>Refresh Queue</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-[11px] text-slate-400">Booked Appointments</span>
                <p className="font-extrabold text-xl text-slate-200 mt-1">
                  {records.filter((r) => r.type === "Appointment").length} Scheduled
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-[11px] text-slate-400">Total Inquiries Received</span>
                <p className="font-extrabold text-xl text-slate-200 mt-1">
                  {records.length} Records
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700">
                <span className="text-[11px] text-slate-400">Admin Email Status</span>
                <p className="font-extrabold text-xl text-emerald-400 mt-1 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Sync Active</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-sm flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-slate-300" />
                <span>Recent Appointments & Inquiries Dispatched to Admin Email</span>
              </h4>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {records.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-4 text-center">No appointment requests in queue.</p>
                ) : (
                  records.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold text-slate-300">{rec.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            rec.type === "Appointment" ? "bg-slate-700 text-slate-200" : "bg-slate-800 text-slate-400"
                          }`}>
                            {rec.type}
                          </span>
                          <span className="text-slate-400 text-[11px]">• Dispatched to {rec.dispatchedTo}</span>
                        </div>
                        <p className="font-bold text-white">
                          {rec.name} ({rec.email} | {rec.phone})
                        </p>
                        <p className="text-slate-300 text-[11px]">
                          <strong>Domain:</strong> {rec.service}
                          {rec.appointmentDate && (
                            <span className="ml-2 font-semibold text-slate-200">
                              | Date: {rec.appointmentDate} ({rec.appointmentTime})
                            </span>
                          )}
                        </p>
                        <p className="text-slate-400 text-[11px] line-clamp-1 italic">"{rec.message}"</p>
                      </div>

                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                          rec.status === "Confirmed" ? "bg-slate-700 text-slate-200" : "bg-slate-900 text-slate-400"
                        }`}>
                          {rec.status}
                        </span>
                        {rec.status !== "Confirmed" && (
                          <button
                            onClick={() => updateStatus(rec.id, "Confirmed")}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 py-1 rounded text-[10px] font-bold"
                          >
                            Confirm Slot
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
