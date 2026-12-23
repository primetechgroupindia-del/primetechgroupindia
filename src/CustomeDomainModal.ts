import { authFetch } from "../cms/api";
import React, { useState, useEffect } from "react";
import {
  Globe,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  Plus,
  Trash2,
  ExternalLink,
  Lock,
  Server,
  ArrowRight,
  Sparkles,
  Info,
  X,
} from "lucide-react";

export interface CustomDomain {
  id: number;
  domain: string;
  targetService: string;
  sslStatus: "Active" | "Provisioning" | "Pending Verification" | "Failed";
  dnsStatus: "Verified" | "Pending" | "Error";
  verificationToken: string;
  isPrimary: "true" | "false";
  cnameTarget: string;
  createdAt: string;
}

interface CustomDomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const CustomDomainModal: React.FC<CustomDomainModalProps> = ({
  isOpen,
  onClose,
  darkMode,
}) => {
  const [domains, setDomains] = useState<CustomDomain[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [newDomainInput, setNewDomainInput] = useState<string>("");
  const [targetServiceInput, setTargetServiceInput] = useState<string>("Prime Tech Main App & Portal");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [verifyingId, setVerifyingId] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [selectedRegistrar, setSelectedRegistrar] = useState<"cloudflare" | "hostinger" | "godaddy" | "namecheap" | "googlecloud">("hostinger");
  const [activeView, setActiveView] = useState<"domains" | "dns_guide" | "cloudrun">("domains");

  const fetchDomains = async () => {
    setLoading(true);
    try {
      const res = await authFetch("/api/domains");
      const data = await res.json();
      if (data.domains) {
        setDomains(data.domains);
      }
    } catch (err) {
      console.error("Failed to fetch custom domains:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchDomains();
    }
  }, [isOpen]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleAddDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomainInput.trim()) return;

    setSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await authFetch("/api/domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: newDomainInput.trim(),
          targetService: targetServiceInput,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatusMessage({
          type: "success",
          text: data.message || `Custom domain '${newDomainInput}' added successfully!`,
        });
        setNewDomainInput("");
        fetchDomains();
      } else {
        setStatusMessage({
          type: "error",
          text: data.error || "Failed to register custom domain.",
        });
      }
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: "Network error occurred while registering custom domain.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify = async (domainObj: CustomDomain) => {
    setVerifyingId(domainObj.id);
    setStatusMessage(null);
    try {
      const res = await authFetch("/api/domains/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: domainObj.id,
          domain: domainObj.domain,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMessage({
          type: "success",
          text: data.message || `Domain '${domainObj.domain}' verified successfully!`,
        });
        fetchDomains();
      }
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: `Verification check failed for ${domainObj.domain}. Ensure DNS records have propagated.`,
      });
    } finally {
      setVerifyingId(null);
    }
  };

  const handleSetPrimary = async (id: number) => {
    try {
      const res = await authFetch("/api/domains/primary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        fetchDomains();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this custom domain configuration?")) return;
    try {
      const res = await authFetch(`/api/domains/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchDomains();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200">
              <Globe className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white flex items-center space-x-2">
                <span>Custom Domain Management</span>
                <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono">
                  Cloud Run & DNS SSL
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Connect your brand domain (e.g. primetechgroup.in, yourdomain.com) with automatic HTTPS & Cloud SQL persistence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900 px-5 pt-3 space-x-2 text-xs font-bold">
          <button
            onClick={() => setActiveView("domains")}
            className={`px-4 py-2.5 rounded-t-xl transition flex items-center space-x-2 border-t border-x ${
              activeView === "domains"
                ? "bg-slate-950 border-slate-800 text-white"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Server className="w-4 h-4 text-indigo-400" />
            <span>Configured Domains ({domains.length})</span>
          </button>

          <button
            onClick={() => setActiveView("dns_guide")}
            className={`px-4 py-2.5 rounded-t-xl transition flex items-center space-x-2 border-t border-x ${
              activeView === "dns_guide"
                ? "bg-slate-950 border-slate-800 text-white"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>DNS Records & Setup Guide</span>
          </button>

          <button
            onClick={() => setActiveView("cloudrun")}
            className={`px-4 py-2.5 rounded-t-xl transition flex items-center space-x-2 border-t border-x ${
              activeView === "cloudrun"
                ? "bg-slate-950 border-slate-800 text-white"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Cloud Run Domain Mapping</span>
          </button>
        </div>

        {/* Status Message Banner */}
        {statusMessage && (
          <div
            className={`px-5 py-3 text-xs flex items-center justify-between border-b ${
              statusMessage.type === "success"
                ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-300"
                : "bg-rose-950/40 border-rose-800/60 text-rose-300"
            }`}
          >
            <div className="flex items-center space-x-2">
              {statusMessage.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-slate-400 hover:text-white text-xs underline ml-2"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-950 text-xs">
          {activeView === "domains" && (
            <>
              {/* Add New Domain Form */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-white flex items-center space-x-2">
                      <Plus className="w-4 h-4 text-indigo-400" />
                      <span>Add Custom Domain or Subdomain</span>
                    </h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Connect your root domain (e.g. <span className="font-mono text-slate-300">primetechgroup.co.in</span>) or subdomain (e.g. <span className="font-mono text-slate-300">iot.primetechgroup.co.in</span>)
                    </p>
                  </div>
                  <button
                    onClick={fetchDomains}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    title="Refresh domain list"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                  </button>
                </div>

                <form onSubmit={handleAddDomain} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1">
                      Domain Name (FQDN)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. primetechgroup.co.in or iot.primetechgroup.co.in"
                      value={newDomainInput}
                      onChange={(e) => setNewDomainInput(e.target.value)}
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white font-mono text-xs outline-none focus:border-indigo-500 transition"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="block text-slate-400 text-[11px] font-semibold mb-1">
                      Target App Service
                    </label>
                    <select
                      value={targetServiceInput}
                      onChange={(e) => setTargetServiceInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-indigo-500 transition"
                    >
                      <option value="Prime Tech Main App & Portal">Prime Tech Main App & Portal</option>
                      <option value="Prime IoT & R&D Center">Prime IoT & R&D Center</option>
                      <option value="Prime Publications & Book Registry">Prime Publications & Book Registry</option>
                      <option value="Prime Patent & IP Consultations">Prime Patent & IP Consultations</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 flex items-end">
                    <button
                      type="submit"
                      disabled={submitting || !newDomainInput.trim()}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-2 px-3 rounded-xl transition flex items-center justify-center space-x-1.5 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{submitting ? "Adding..." : "Add Domain"}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Configured Domains List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-white flex items-center space-x-2">
                    <Server className="w-4 h-4 text-slate-400" />
                    <span>Active Domain Records</span>
                  </h4>
                  <span className="text-slate-400 text-[11px]">
                    Persisted in Cloud SQL (table: <code className="font-mono text-slate-300">custom_domains</code>)
                  </span>
                </div>

                {loading && domains.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 flex items-center justify-center space-x-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Loading custom domain records from Cloud SQL...</span>
                  </div>
                ) : domains.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 space-y-2">
                    <Globe className="w-8 h-8 mx-auto text-slate-500" />
                    <p className="font-bold text-white">No custom domains added yet</p>
                    <p className="text-xs">Add your official domain above to start mapping DNS & SSL certificates.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {domains.map((dom) => (
                      <div
                        key={dom.id}
                        className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3.5 transition hover:border-slate-700"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center space-x-2.5">
                            <div className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200">
                              <Globe className="w-4 h-4 text-indigo-400" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-mono font-extrabold text-white text-sm">
                                  {dom.domain}
                                </span>
                                {dom.isPrimary === "true" && (
                                  <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                    Primary Domain
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-400 block mt-0.5">
                                Target: {dom.targetService}
                              </span>
                            </div>
                          </div>

                          {/* Status badges and Actions */}
                          <div className="flex items-center space-x-2 flex-wrap">
                            <div
                              className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                                dom.dnsStatus === "Verified"
                                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                  : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                              }`}
                            >
                              {dom.dnsStatus === "Verified" ? (
                                <CheckCircle2 className="w-3 h-3" />
                              ) : (
                                <RefreshCw className="w-3 h-3 animate-spin" />
                              )}
                              <span>DNS: {dom.dnsStatus}</span>
                            </div>

                            <div
                              className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                                dom.sslStatus === "Active"
                                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                  : "bg-sky-500/10 border-sky-500/30 text-sky-400"
                              }`}
                            >
                              <Lock className="w-3 h-3" />
                              <span>SSL: {dom.sslStatus}</span>
                            </div>

                            <button
                              onClick={() => handleVerify(dom)}
                              disabled={verifyingId === dom.id}
                              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-lg border border-slate-700 font-semibold flex items-center space-x-1 transition text-[11px]"
                            >
                              <RefreshCw className={`w-3 h-3 ${verifyingId === dom.id ? "animate-spin" : ""}`} />
                              <span>{verifyingId === dom.id ? "Checking..." : "Verify DNS"}</span>
                            </button>

                            {dom.isPrimary !== "true" && (
                              <button
                                onClick={() => handleSetPrimary(dom.id)}
                                className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] transition"
                              >
                                Make Primary
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(dom.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
                              title="Delete domain"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* DNS Record specifications box */}
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                            <span>Required DNS Records for {dom.domain}:</span>
                            <span className="text-[10px] text-indigo-400">Copy & paste into your domain DNS registrar</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                            {/* CNAME Record */}
                            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                              <div>
                                <span className="text-slate-400 block text-[10px]">Type CNAME (Host: www / sub)</span>
                                <span className="font-mono text-slate-200 font-bold truncate max-w-[200px] block">
                                  {dom.cnameTarget}
                                </span>
                              </div>
                              <button
                                onClick={() => copyToClipboard(dom.cnameTarget, `cname-${dom.id}`)}
                                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                                title="Copy CNAME value"
                              >
                                {copiedKey === `cname-${dom.id}` ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>

                            {/* Verification TXT Record */}
                            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                              <div>
                                <span className="text-slate-400 block text-[10px]">Type TXT (Domain Verification)</span>
                                <span className="font-mono text-slate-200 font-bold truncate max-w-[200px] block">
                                  {dom.verificationToken}
                                </span>
                              </div>
                              <button
                                onClick={() => copyToClipboard(dom.verificationToken, `txt-${dom.id}`)}
                                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                                title="Copy TXT token"
                              >
                                {copiedKey === `txt-${dom.id}` ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeView === "dns_guide" && (
            <div className="space-y-5">
              {/* Registrar Selector */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="font-extrabold text-sm text-white flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Choose Your DNS Provider / Registrar Guide</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { id: "hostinger", name: "Hostinger" },
                    { id: "godaddy", name: "GoDaddy / BigRock" },
                    { id: "cloudflare", name: "Cloudflare" },
                    { id: "namecheap", name: "Namecheap" },
                    { id: "googlecloud", name: "Google Cloud" },
                  ].map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRegistrar(r.id as any)}
                      className={`p-2.5 rounded-xl border font-bold text-center transition ${
                        selectedRegistrar === r.id
                          ? "bg-indigo-600/20 border-indigo-500 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Standard DNS Table */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">Recommended DNS Configurations for primetechgroup.co.in:</h4>
                  <span className="text-[10px] text-emerald-400 font-mono">Free SSL Certificate Managed</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="p-2.5 font-bold">Type</th>
                        <th className="p-2.5 font-bold">Host / Name</th>
                        <th className="p-2.5 font-bold">Target Value</th>
                        <th className="p-2.5 font-bold">TTL</th>
                        <th className="p-2.5 font-bold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 font-mono">
                      <tr>
                        <td className="p-2.5 font-bold text-indigo-400">CNAME</td>
                        <td className="p-2.5 text-slate-200">www</td>
                        <td className="p-2.5 text-slate-300 truncate max-w-xs">
                          ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app
                        </td>
                        <td className="p-2.5 text-slate-400">Auto / 300</td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() =>
                              copyToClipboard(
                                "ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app",
                                "guide-cname"
                              )
                            }
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            {copiedKey === "guide-cname" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">A</td>
                        <td className="p-2.5 text-slate-200">@</td>
                        <td className="p-2.5 text-slate-300">216.239.32.21</td>
                        <td className="p-2.5 text-slate-400">Auto / 300</td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => copyToClipboard("216.239.32.21", "guide-a1")}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            {copiedKey === "guide-a1" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">A</td>
                        <td className="p-2.5 text-slate-200">@</td>
                        <td className="p-2.5 text-slate-300">216.239.34.21</td>
                        <td className="p-2.5 text-slate-400">Auto / 300</td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => copyToClipboard("216.239.34.21", "guide-a2")}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            {copiedKey === "guide-a2" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">A</td>
                        <td className="p-2.5 text-slate-200">@</td>
                        <td className="p-2.5 text-slate-300">216.239.36.21</td>
                        <td className="p-2.5 text-slate-400">Auto / 300</td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => copyToClipboard("216.239.36.21", "guide-a3")}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            {copiedKey === "guide-a3" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Provider Specific Step-by-Step */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-slate-300">
                <h4 className="font-extrabold text-sm text-white">
                  Step-by-Step Instructions for <span className="font-mono text-indigo-400">primetechgroup.co.in</span> ({selectedRegistrar.toUpperCase()}):
                </h4>
                {selectedRegistrar === "hostinger" && (
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-300">
                    <li>Log into your <strong>Hostinger hPanel</strong> &gt; Click <strong>Domains</strong> &gt; Select <strong className="text-white font-mono">primetechgroup.co.in</strong>.</li>
                    <li>Open <strong>DNS / Nameservers</strong> management page.</li>
                    <li>Add a <strong>CNAME</strong> record: Name <code className="font-mono text-white">www</code>, Target <code className="font-mono text-white">ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app</code>, TTL: 300.</li>
                    <li>Add an <strong>A</strong> record: Name <code className="font-mono text-white">@</code>, Points to <code className="font-mono text-white">216.239.32.21</code> (repeat for .34.21 and .36.21).</li>
                    <li>Click <strong>Save</strong>. Hostinger updates DNS in minutes.</li>
                  </ol>
                )}

                {selectedRegistrar === "godaddy" && (
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-300">
                    <li>Log in to <strong>GoDaddy / BigRock India</strong> &gt; <strong>Domain Portfolio</strong> &gt; Select <strong className="text-white font-mono">primetechgroup.co.in</strong>.</li>
                    <li>Click <strong>Manage DNS</strong> &gt; <strong>Add New Record</strong>.</li>
                    <li>Select Type <strong>CNAME</strong>, Name <code className="font-mono text-white">www</code>, Value <code className="font-mono text-white">ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app</code>, TTL 1/2 hour.</li>
                    <li>Add the <strong>A</strong> records for apex (<code className="font-mono text-white">@</code>) pointing to <code className="font-mono text-white">216.239.32.21</code>.</li>
                    <li>Save and click <strong>Verify DNS</strong> in this modal.</li>
                  </ol>
                )}

                {selectedRegistrar === "cloudflare" && (
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-300">
                    <li>Log into your <strong>Cloudflare Dashboard</strong> and select <strong className="text-white font-mono">primetechgroup.co.in</strong>.</li>
                    <li>Navigate to the <strong>DNS</strong> tab and click <strong>Add record</strong>.</li>
                    <li>Add a <strong>CNAME</strong> record with Name <code className="font-mono text-white">www</code> pointing to your Cloud Run host. Set Proxy status to <strong>Proxied</strong> or <strong>DNS Only</strong>.</li>
                    <li>Add an <strong>A</strong> record with Name <code className="font-mono text-white">@</code> pointing to <code className="font-mono text-white">216.239.32.21</code>.</li>
                    <li>Save changes. Cloudflare propagates DNS within 1–5 minutes.</li>
                  </ol>
                )}

                {selectedRegistrar === "namecheap" && (
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-300">
                    <li>Log in to <strong>Namecheap</strong> &gt; Domain List &gt; Manage.</li>
                    <li>Go to the <strong>Advanced DNS</strong> tab.</li>
                    <li>Click <strong>Add New Record</strong> &gt; CNAME Record &gt; Host <code className="font-mono text-white">www</code>.</li>
                    <li>Enter target URL and set TTL to Automatic.</li>
                  </ol>
                )}

                {selectedRegistrar === "googlecloud" && (
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-300">
                    <li>In Google Cloud Console, open <strong>Cloud Run &gt; Custom Domain Mappings</strong>.</li>
                    <li>Click <strong>Add Mapping</strong>, select your Cloud Run service and enter your domain.</li>
                    <li>Google Cloud will provision automatic managed SSL certificates with zero manual renewal required.</li>
                  </ol>
                )}
              </div>
            </div>
          )}

          {activeView === "cloudrun" && (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-white flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-amber-400" />
                    <span>Cloud Run Custom Domain Mapping Details</span>
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                    SSL Managed By Google
                  </span>
                </div>

                <p className="text-slate-400 text-[11px]">
                  When mapping custom domains to Google Cloud Run containers, Google automatically provisions, verifies, and renews <strong>Let's Encrypt / Google Trust Services SSL/TLS certificates</strong> for free.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Cloud Run Service Host</span>
                    <span className="font-mono font-bold text-white text-[11px] truncate block mt-0.5">
                      ais-dev-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Ingress Port & Proxy</span>
                    <span className="font-mono font-bold text-white text-[11px] block mt-0.5">
                      Port 3000 (HTTPS 443 proxy)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Database Sync</span>
                    <span className="font-mono font-bold text-emerald-400 text-[11px] block mt-0.5">
                      Cloud SQL PostgreSQL
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 text-slate-300 space-y-2">
                <h5 className="font-bold text-white text-xs flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Pro Tip for Email Routing & Branded Domains:</span>
                </h5>
                <p className="text-[11px]">
                  To receive inquiries on your custom domain email (e.g. <code className="font-mono text-white">contact@primetechgroup.in</code>), configure your Google Workspace MX records. All form inquiries will automatically sync to your designated admin inbox (<code className="font-mono text-white">primeiot.innovation@gmail.com</code>).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
