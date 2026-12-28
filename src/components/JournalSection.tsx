import React, { useState } from "react";
import {
  BookOpen,
  FileText,
  Users,
  Search,
  Download,
  Award,
  CheckCircle2,
  Calendar,
  Sparkles,
  ShieldCheck,
  Send,
  Filter,
  ArrowRight,
  Clock,
  Briefcase,
  Globe,
  Building,
  Brain,
  Cpu,
  Cog,
  Microscope,
  Zap,
  Inbox,
  Info,
  Check,
} from "lucide-react";
import {
  JOURNAL_METADATA,
  JOURNAL_TRACKS,
  EDITORIAL_BOARD_MEMBERS,
  PUBLISHED_JOURNAL_PAPERS,
  PEER_REVIEW_STAGES,
  AUTHOR_GUIDELINES_CHECKLIST,
} from "../data/journalData";
import { JournalPaper, JournalTrack, EditorialBoardMember } from "../types";
import { sendSubmission } from "../lib/submit";
import { FormError } from "./FormError";
import { JournalPaperModal } from "./JournalPaperModal";
import { ManuscriptSubmitModal } from "./ManuscriptSubmitModal";

interface JournalSectionProps {
  darkMode: boolean;
  onRequestAssistance?: (subject: string) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  darkMode,
  onRequestAssistance,
}) => {
  const [activeTab, setActiveTab] = useState<"papers" | "editorial" | "guidelines" | "tracker">("papers");
  const [selectedTrack, setSelectedTrack] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPaper, setSelectedPaper] = useState<JournalPaper | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // Tracker state
  const [trackerInput, setTrackerInput] = useState("");
  const [tracked, setTracked] = useState<{ id: string; track: string; status: string; submittedAt: string } | null>(null);
  const [trackerError, setTrackerError] = useState("");
  const [tracking, setTracking] = useState(false);

  // Reviewer Application Modal state
  const [isReviewerModalOpen, setIsReviewerModalOpen] = useState(false);
  const [reviewerApplied, setReviewerApplied] = useState(false);
  const [reviewerSending, setReviewerSending] = useState(false);
  const [reviewerError, setReviewerError] = useState("");
  const [reviewerForm, setReviewerForm] = useState({
    name: "",
    designation: "",
    institution: "",
    email: "",
    domain: "Artificial Intelligence & Data Science",
    orcid: "",
  });

  // Filter papers (from published archive)
  const filteredPapers = PUBLISHED_JOURNAL_PAPERS.filter((paper) => {
    const matchesTrack = selectedTrack === "All" || paper.track === selectedTrack;
    const matchesSearch =
      searchQuery === "" ||
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      paper.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase())) ||
      paper.doi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTrack && matchesSearch;
  });

  const handleTrackSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = trackerInput.trim();
    if (!id) return;
    setTracking(true);
    setTracked(null);
    setTrackerError("");
    try {
      const res = await fetch(`/api/manuscripts/${encodeURIComponent(id)}`);
      const data = await res.json().catch(() => null);
      if (res.ok && data) setTracked(data);
      else setTrackerError(data?.error || "Tracking is not available right now. Please try again shortly.");
    } catch {
      setTrackerError("Please check your internet connection and try again.");
    } finally {
      setTracking(false);
    }
  };

  const handleReviewerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewerSending(true);
    setReviewerError("");
    try {
      const { name, email, domain, institution, orcid } = reviewerForm;
      await sendSubmission("Reviewer Application", { name, email, service: domain, details: { institution, orcid } });
      setReviewerApplied(true);
      setReviewerForm({ name: "", designation: "", institution: "", email: "", domain: "Artificial Intelligence & Data Science", orcid: "" });
    } catch (err: any) {
      setReviewerError(err.message);
    } finally {
      setReviewerSending(false);
    }
  };

  // Group Editorial Board
  const editorInChief = EDITORIAL_BOARD_MEMBERS.find((m) => m.role === "Editor-in-Chief");
  const associateEditors = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Associate Editor");
  const sectionEditors = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Section Editor");
  const advisoryBoard = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Advisory Board" || m.role === "Reviewer Board");

  return (
    <section
      id="pjsei-journal"
      className={`pt-6 pb-14 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-950 text-slate-100 border-slate-800" : "bg-[#F8FAFC] text-slate-800 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header & Official Journal Masthead */}
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-bold border shadow-2xs bg-blue-50 text-blue-800 border-blue-200 dark:bg-slate-900 dark:text-blue-300 dark:border-slate-800">
            <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-amber-400" />
            <span className="font-extrabold uppercase tracking-wider">Official Academic Research Journal</span>
            <span>•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">Volume 1, Issue 1 (Inaugural Issue)</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white leading-[1.2]">
            Prime Journal of Science, Engineering & Innovation{" "}
            <span className="text-blue-600 dark:text-amber-400 ">(PJSEI)</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {JOURNAL_METADATA.tagline}. Published by Prime Tech Group. An authentic platform dedicated to original research,
            innovative engineering designs, and multidisciplinary scientific breakthroughs.
          </p>

          {/* Journal Identifiers Badges Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="px-3 py-1 rounded-xl font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
              <strong className="text-slate-400">Current Issue:</strong> {JOURNAL_METADATA.currentIssue.issue}
            </span>
            <span className="px-3 py-1 rounded-xl font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
              <strong className="text-slate-400">Review Process:</strong> {JOURNAL_METADATA.reviewProcess}
            </span>
            <span className="px-3 py-1 rounded-xl font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
              <strong className="text-slate-400">Frequency:</strong> {JOURNAL_METADATA.frequency}
            </span>
            <span className="px-3 py-1 rounded-xl font-extrabold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              Gold Open Access (CC BY 4.0)
            </span>
            <span className="px-3 py-1 rounded-xl font-bold bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              {JOURNAL_METADATA.issnStatus}
            </span>
          </div>
        </div>

        {/* Call for Papers (CFP) High-Impact Announcement Banner for Issue 1 */}
        <div
          className={`p-6 sm:p-8 rounded-3xl border shadow-md relative overflow-hidden ${
            darkMode
              ? "bg-[#0B1E3B] border-blue-900/60"
              : "bg-[#0B1E3B] text-white border-blue-950"
          }`}
        >
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-400 text-slate-950">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Call For Papers (CFP) • Volume 1, Issue 1 (Inaugural Issue)</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {JOURNAL_METADATA.callForPapers.targetIssue}
              </h3>
              <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
                <strong>Focus Theme:</strong> {JOURNAL_METADATA.callForPapers.theme}. Professors, research scholars,
                industry professionals, and engineering students are warmly invited to submit their original, unpublished research papers.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-blue-200 pt-1">
                <span>
                  <strong>Submission Status:</strong> {JOURNAL_METADATA.callForPapers.manuscriptDeadline}
                </span>
                <span>
                  <strong>Initial Decision:</strong> {JOURNAL_METADATA.callForPapers.firstDecision}
                </span>
                <span>
                  <strong>Peer Review:</strong> Double-Blind Review
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <button
                onClick={() => setIsSubmitModalOpen(true)}
                className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 shadow-lg hover:scale-105 transition cursor-pointer"
              >
                <Send className="w-4 h-4 text-slate-950" />
                <span>Submit Manuscript for Issue 1</span>
              </button>

              <a
                href="/templates/PJSEI-Paper-Template.docx"
                download
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center justify-center space-x-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Paper Template (.DOCX)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Journal Inaugural Benchmarks Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {JOURNAL_METADATA.metrics.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-center transition ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                  : "bg-white border-slate-200 hover:border-blue-300 shadow-2xs"
              }`}
            >
              <div className="text-lg sm:text-xl font-black text-[#0B1E3B] dark:text-amber-400 ">
                {m.value}
              </div>
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 pt-0.5">
                {m.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Main Tabbed Navigation Bar */}
        <div className="flex border-b overflow-x-auto whitespace-nowrap scrollbar-none dark:border-slate-800">
          <button
            onClick={() => setActiveTab("papers")}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition flex items-center space-x-2 flex-shrink-0 ${
              activeTab === "papers"
                ? "border-blue-600 text-blue-600 dark:border-amber-400 dark:text-amber-400"
                : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Volume 1, Issue 1 (Inaugural Submissions)</span>
          </button>

          <button
            onClick={() => setActiveTab("editorial")}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition flex items-center space-x-2 flex-shrink-0 ${
              activeTab === "editorial"
                ? "border-blue-600 text-blue-600 dark:border-amber-400 dark:text-amber-400"
                : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Editorial Secretariat & Board</span>
          </button>

          <button
            onClick={() => setActiveTab("guidelines")}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition flex items-center space-x-2 flex-shrink-0 ${
              activeTab === "guidelines"
                ? "border-blue-600 text-blue-600 dark:border-amber-400 dark:text-amber-400"
                : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Aims, Scope & Author Guidelines</span>
          </button>

          <button
            onClick={() => setActiveTab("tracker")}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition flex items-center space-x-2 flex-shrink-0 ${
              activeTab === "tracker"
                ? "border-blue-600 text-blue-600 dark:border-amber-400 dark:text-amber-400"
                : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Track Manuscript Status</span>
          </button>
        </div>

        {/* TAB 1: VOLUME 1, ISSUE 1 INAUGURAL SUBMISSIONS HUB */}
        {activeTab === "papers" && (
          <div className="space-y-8">
            {/* Inaugural Issue Active Showcase Banner */}
            <div
              className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                darkMode ? "bg-slate-900/90 border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-6 dark:border-slate-800">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-amber-400" />
                    <span>Inaugural Issue in Production • Call for Papers Active</span>
                  </div>
                  <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">
                    Volume 1, Issue 1 (Inaugural Founding Issue)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    This is the inaugural issue of the <strong>Prime Journal of Science, Engineering & Innovation (PJSEI)</strong>.
                    Submissions are currently active and being accepted for peer review. No prior volume papers exist because this is our founding issue!
                    Submit your original manuscript to be among the founding authors published in Volume 1, Issue 1.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  <button
                    onClick={() => setIsSubmitModalOpen(true)}
                    className="py-3 px-6 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white dark:bg-blue-600 dark:hover:bg-blue-500 font-black text-xs flex items-center justify-center space-x-2 shadow-md transition"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>Submit Paper for Issue 1</span>
                  </button>
                  <a
                    href="/templates/PJSEI-Paper-Template.docx"
                    download
                    className="py-3 px-5 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center space-x-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Paper Template</span>
                  </a>
                </div>
              </div>

              {/* Multidisciplinary Tracks Grid with Quick Submit */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-blue-600 dark:text-amber-400" />
                    <span>Accepted Disciplines & Research Tracks for Volume 1, Issue 1:</span>
                  </h4>
                  <span className="text-xs text-slate-500">6 Multidisciplinary Tracks</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {JOURNAL_TRACKS.map((track) => (
                    <div
                      key={track.id}
                      className={`p-4 rounded-2xl border transition hover:shadow-md flex flex-col justify-between space-y-3 ${
                        darkMode ? "bg-slate-950/70 border-slate-800 hover:border-slate-700" : "bg-slate-50 border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-2">
                          <div className="p-2 rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300">
                            {track.icon === "Brain" && <Brain className="w-4 h-4" />}
                            {track.icon === "Cpu" && <Cpu className="w-4 h-4" />}
                            {track.icon === "Cog" && <Cog className="w-4 h-4" />}
                            {track.icon === "Building" && <Building className="w-4 h-4" />}
                            {track.icon === "Microscope" && <Microscope className="w-4 h-4" />}
                            {track.icon === "Zap" && <Zap className="w-4 h-4" />}
                          </div>
                          <h5 className="font-black text-xs text-[#0B1E3B] dark:text-white">
                            {track.label}
                          </h5>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {track.description}
                        </p>
                      </div>

                      <button
                        onClick={() => setIsSubmitModalOpen(true)}
                        className="text-xs font-extrabold text-blue-600 dark:text-amber-400 hover:underline flex items-center space-x-1 pt-1"
                      >
                        <span>Submit to this Track</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Founding Author Privileges & Commitments */}
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-950/80 border border-blue-200 dark:border-slate-800 space-y-2 text-xs">
                <h5 className="font-black text-[#0B1E3B] dark:text-white flex items-center space-x-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Founding Author Privileges for Volume 1, Issue 1:</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>14–21 Days Review:</strong> Fast-track double-blind review process.</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Official Publication Certificate:</strong> Signed e-certificate with author credentials.</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Inaugural Subsidies:</strong> Special student & scholar waivers for founding issue authors.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: EDITORIAL SECRETARIAT & BOARD FORMATION */}
        {activeTab === "editorial" && (
          <div className="space-y-8">
            {/* Editorial Secretariat Official Office */}
            <div
              className={`p-6 sm:p-8 rounded-3xl border space-y-4 ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center space-x-3 border-b pb-4 dark:border-slate-800">
                <div className="p-3 rounded-2xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-amber-400">
                    Publisher & Governing Patron
                  </span>
                  <h3 className="text-xl font-black text-[#0B1E3B] dark:text-white">
                    {JOURNAL_METADATA.editorialSecretariat.office}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Prime Tech Group • Registered Office: {JOURNAL_METADATA.editorialSecretariat.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="text-xs uppercase font-bold text-slate-400 block">Editorial Desk Email</span>
                  <span className="font-bold text-blue-600 dark:text-amber-400 ">
                    {JOURNAL_METADATA.editorialSecretariat.email}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="text-xs uppercase font-bold text-slate-400 block">Review Protocol</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Double-Blind Independent Peer Review
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="text-xs uppercase font-bold text-slate-400 block">Editorial Governance</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    COPE Ethical Publishing Standards
                  </span>
                </div>
              </div>
            </div>

            {/* Call for Editorial Board Members & Reviewers */}
            <div
              className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden space-y-6 ${
                darkMode
                  ? "bg-slate-900/90 border-blue-900/50"
                  : "bg-gradient-to-br from-blue-50 via-white to-amber-50/40 border-blue-200 shadow-sm"
              }`}
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-600 text-white">
                    <Users className="w-3.5 h-3.5" />
                    <span>Call for Editorial Board & Reviewers • Volume 1, Issue 1</span>
                  </div>
                  <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">
                    Join the PJSEI Editorial & Reviewer Board
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    As we launch our <strong>Volume 1, Issue 1 inaugural issue</strong>, we invite distinguished Professors,
                    Associate Professors, Doctorate holders (Ph.D.), and Senior Industry R&D Scientists to join our
                    Editorial and Peer Reviewer Panel.
                  </p>
                </div>

                <button
                  onClick={() => setIsReviewerModalOpen(true)}
                  className="py-3 px-6 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white dark:bg-blue-600 dark:hover:bg-blue-500 font-black text-xs flex items-center justify-center space-x-2 shadow-md transition flex-shrink-0 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4 text-amber-400" />
                  <span>Apply to Join Editorial / Reviewer Panel</span>
                </button>
              </div>

              {/* Eligibility Criteria & Privileges Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div
                  className={`p-4 rounded-2xl border space-y-1.5 text-xs ${
                    darkMode ? "bg-slate-950/60 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <h5 className="font-extrabold text-[#0B1E3B] dark:text-white flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Eligibility Requirements</span>
                  </h5>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Ph.D. or Master's with significant research publications in Scopus / IEEE / UGC-CARE recognized journals or active patents.
                  </p>
                </div>

                <div
                  className={`p-4 rounded-2xl border space-y-1.5 text-xs ${
                    darkMode ? "bg-slate-950/60 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <h5 className="font-extrabold text-[#0B1E3B] dark:text-white flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-500" />
                    <span>Editorial Responsibilities</span>
                  </h5>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Conduct unbiased double-blind peer reviews (1-2 manuscripts per quarter) within your specific technical domain.
                  </p>
                </div>

                <div
                  className={`p-4 rounded-2xl border space-y-1.5 text-xs ${
                    darkMode ? "bg-slate-950/60 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <h5 className="font-extrabold text-[#0B1E3B] dark:text-white flex items-center space-x-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Editorial Privileges</span>
                  </h5>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Official Appointment Certificate, listing on PJSEI journal masthead, and special publication fee waivers.
                  </p>
                </div>
              </div>
            </div>

            {/* If any verified members are present */}
            {EDITORIAL_BOARD_MEMBERS.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-lg font-black text-[#0B1E3B] dark:text-white">
                  Appointed Editorial Board Members
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {EDITORIAL_BOARD_MEMBERS.map((member) => (
                    <div
                      key={member.id}
                      className={`p-5 rounded-2xl border space-y-2 ${
                        darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                      }`}
                    >
                      <span className="text-xs font-black uppercase text-blue-600 dark:text-amber-400">
                        {member.role}
                      </span>
                      <h5 className="font-black text-sm text-[#0B1E3B] dark:text-white">{member.name}</h5>
                      <p className="text-xs text-slate-500">{member.designation} • {member.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: AIMS, SCOPE & AUTHOR GUIDELINES */}
        {activeTab === "guidelines" && (
          <div className="space-y-8">
            {/* Peer Review Workflow & Timeline */}
            <div className="space-y-4">
              <div className="border-b pb-2 dark:border-slate-800">
                <h3 className="text-xl font-black text-[#0B1E3B] dark:text-white">
                  Double-Blind Peer Review Workflow & Timeline
                </h3>
                <p className="text-xs text-slate-500">
                  Ensuring zero reviewer/author bias with rapid 14–21 day initial decisions for Volume 1, Issue 1
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {PEER_REVIEW_STAGES.map((st, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border relative space-y-2 ${
                      darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-blue-600 dark:text-amber-400 ">
                        Stage {st.step}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-extrabold">
                        {st.duration}
                      </span>
                    </div>

                    <h5 className="font-extrabold text-xs text-[#0B1E3B] dark:text-white leading-snug">
                      {st.title}
                    </h5>

                    <p className="text-xs text-slate-500 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Author Guidelines Checklist */}
            <div className="space-y-4">
              <div className="border-b pb-2 dark:border-slate-800">
                <h3 className="text-xl font-black text-[#0B1E3B] dark:text-white">
                  Author Submission Standards & Formatting Checklist
                </h3>
                <p className="text-xs text-slate-500">
                  Strict adherence to COPE, Turnitin originality, and IEEE formatting standards
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AUTHOR_GUIDELINES_CHECKLIST.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-start space-x-3 text-xs ${
                      darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h5 className="font-bold text-[#0B1E3B] dark:text-white">{item.heading}</h5>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.rule}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Article Processing Charge (APC) & Fee Transparency */}
            <div
              className={`p-6 rounded-3xl border space-y-4 ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
              }`}
            >
              <h4 className="text-lg font-black text-[#0B1E3B] dark:text-white flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Open Access & Inaugural Issue Publication Support</span>
              </h4>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                As a Gold Open Access journal, PJSEI provides immediate, unrestricted online access to all published
                articles under CC BY 4.0. There is <strong>no submission fee</strong> to submit a paper.
              </p>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1 text-emerald-900 dark:text-emerald-300">
                <span className="font-black text-sm block">Special Inaugural Issue Support:</span>
                <p className="leading-relaxed">
                  {JOURNAL_METADATA.apcInfo.inauguralOffer}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
                  {JOURNAL_METADATA.apcInfo.waivers}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/templates/PJSEI-Paper-Template.docx"
                  download
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Word (.DOCX) Template</span>
                </a>

                <a
                  href="/templates/PJSEI-Paper-Template.tex"
                  download
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs flex items-center space-x-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download LaTeX Template (.TEX)</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TRACK MANUSCRIPT STATUS */}
        {activeTab === "tracker" && (
          <div className="space-y-8 max-w-3xl">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">Track your manuscript</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Enter the tracking ID you received when you submitted your paper.
              </p>
            </div>

            <form onSubmit={handleTrackSearch} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                aria-label="Tracking ID"
                placeholder="PJSEI-XXXXXXXX"
                value={trackerInput}
                onChange={(e) => {
                  setTrackerInput(e.target.value);
                  setTrackerError("");
                }}
                className="flex-1 p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm  text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={tracking}
                className="py-3 px-6 rounded-xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <Search className="w-4 h-4" />
                {tracking ? "Checking…" : "Check status"}
              </button>
            </form>

            <FormError message={trackerError} />

            {tracked && (
              <div
                role="status"
                className={`p-6 rounded-2xl border space-y-4 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-lg  font-bold text-blue-700 dark:text-blue-300">{tracked.id}</span>
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                    {tracked.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {tracked.track}. Submitted on{" "}
                  {new Date(tracked.submittedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.
                </p>
                <button
                  type="button"
                  onClick={() => onRequestAssistance?.(`Manuscript Tracking Inquiry: ${tracked.id}`)}
                  className="text-sm font-bold text-blue-700 dark:text-blue-300 underline underline-offset-2"
                >
                  Contact the editorial desk
                </button>
              </div>
            )}
          </div>
        )}

        {/* Global Standards & Open Science Strip */}
        <div className="border-t pt-10 dark:border-slate-800 space-y-4 text-center">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
              Open Science Standards & Indexing Roadmap
            </span>
            <h4 className="text-sm font-extrabold text-[#0B1E3B] dark:text-white">
              Committed to Highest International Academic & Publication Ethics Benchmarks
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2">
            {JOURNAL_METADATA.indexingPartners.map((partner, i) => (
              <div
                key={i}
                className={`p-3 rounded-2xl border text-center transition ${
                  darkMode
                    ? "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    : "bg-white border-slate-200 hover:border-blue-300 shadow-2xs"
                }`}
              >
                <span className="font-black text-xs text-[#0B1E3B] dark:text-white block">
                  {partner.name}
                </span>
                <span className="text-xs text-slate-400 block mt-0.5 leading-tight">
                  {partner.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Paper Abstract & Citation Lightbox Modal */}
      <JournalPaperModal
        paper={selectedPaper}
        onClose={() => setSelectedPaper(null)}
        darkMode={darkMode}
      />

      {/* Online Manuscript Submission Modal */}
      <ManuscriptSubmitModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        darkMode={darkMode}
      />

      {/* Join Reviewer Board Modal */}
      {isReviewerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
          <div
            className={`relative w-full max-w-lg rounded-3xl border shadow-2xl p-6 my-8 ${
              darkMode ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 mb-4 dark:border-slate-800">
              <h3 className="font-black text-base text-[#0B1E3B] dark:text-white">
                Apply for Editorial Board / Reviewer Panel (Vol. 1, Iss. 1)
              </h3>
              <button
                onClick={() => {
                  setIsReviewerModalOpen(false);
                  setReviewerApplied(false);
                }}
                aria-label="Close"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            {reviewerApplied ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-black text-lg text-[#0B1E3B] dark:text-white">Application received</h4>
                <p className="text-sm text-slate-500">Our editorial office will review your profile and contact you by email.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewerSubmit} className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold">Full Name with Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. / Prof. / Er. Full Name"
                    value={reviewerForm.name}
                    onChange={(e) => setReviewerForm({ ...reviewerForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold">Designation & Institution *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Professor / Associate Professor, Department of..."
                    value={reviewerForm.institution}
                    onChange={(e) => setReviewerForm({ ...reviewerForm, institution: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold">Academic / Institutional Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="email@university.edu / gmail.com"
                    value={reviewerForm.email}
                    onChange={(e) => setReviewerForm({ ...reviewerForm, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold">Primary Domain of Expertise *</label>
                  <select
                    value={reviewerForm.domain}
                    onChange={(e) => setReviewerForm({ ...reviewerForm, domain: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none font-bold"
                  >
                    {JOURNAL_TRACKS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold">ORCID ID / Google Scholar URL</label>
                  <input
                    type="text"
                    placeholder="0000-0002-XXXX-XXXX or Scholar Profile Link"
                    value={reviewerForm.orcid}
                    onChange={(e) => setReviewerForm({ ...reviewerForm, orcid: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none"
                  />
                </div>

                <FormError message={reviewerError} />

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={reviewerSending}
                    className="w-full py-3 rounded-xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-xs transition cursor-pointer"
                  >
                    {reviewerSending ? "Sending…" : "Submit application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
