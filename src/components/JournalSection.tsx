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
import { JournalPaper, JournalTrack, ManuscriptSubmission, EditorialBoardMember } from "../types";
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
  const [templateDownloaded, setTemplateDownloaded] = useState<string | null>(null);

  // User submitted manuscripts state in session
  const [userSubmissions, setUserSubmissions] = useState<ManuscriptSubmission[]>([]);

  // Tracker state
  const [trackerInput, setTrackerInput] = useState("");
  const [trackedStatus, setTrackedStatus] = useState<ManuscriptSubmission | null>(null);
  const [trackerNotFound, setTrackerNotFound] = useState(false);

  // Reviewer Application Modal state
  const [isReviewerModalOpen, setIsReviewerModalOpen] = useState(false);
  const [reviewerApplied, setReviewerApplied] = useState(false);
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

  const handleDownloadTemplate = (type: "DOCX" | "LaTeX") => {
    setTemplateDownloaded(type);
    setTimeout(() => setTemplateDownloaded(null), 3500);
  };

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = trackerInput.trim().toUpperCase();
    if (!query) return;

    // Check if matches user submissions
    const matched = userSubmissions.find((s) => s.manuscriptId.toUpperCase() === query);
    if (matched) {
      setTrackedStatus(matched);
      setTrackerNotFound(false);
      return;
    }

    // If matches any inaugural format
    if (query.startsWith("PJSEI-") || query.startsWith("V1I1") || query.includes("MS-")) {
      setTrackedStatus({
        manuscriptId: query,
        title: "Submitted Research Manuscript (Inaugural Issue Screening)",
        authorName: "Corresponding Author",
        email: "author@institution.edu",
        institution: "Academic / Research Institution",
        country: "India",
        track: "Artificial Intelligence & Data Science",
        abstract: "Manuscript currently undergoing desk editorial originality check and double-blind reviewer assignment.",
        keywords: "Research, Science, Engineering",
        submissionDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        status: "Initial Screening",
        turnitinScore: "Under Turnitin Desk Audit (<10% Required)",
      });
      setTrackerNotFound(false);
    } else {
      setTrackedStatus(null);
      setTrackerNotFound(true);
    }
  };

  const handleReviewerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewerApplied(true);
    setTimeout(() => {
      setReviewerApplied(false);
      setIsReviewerModalOpen(false);
      setReviewerForm({
        name: "",
        designation: "",
        institution: "",
        email: "",
        domain: "Artificial Intelligence & Data Science",
        orcid: "",
      });
    }, 2500);
  };

  // Group Editorial Board
  const editorInChief = EDITORIAL_BOARD_MEMBERS.find((m) => m.role === "Editor-in-Chief");
  const associateEditors = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Associate Editor");
  const sectionEditors = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Section Editor");
  const advisoryBoard = EDITORIAL_BOARD_MEMBERS.filter((m) => m.role === "Advisory Board" || m.role === "Reviewer Board");

  return (
    <section
      id="pjsei-journal"
      className={`py-16 sm:py-24 border-t transition-colors duration-300 relative ${
        darkMode ? "bg-slate-950 text-slate-100 border-slate-800" : "bg-[#F8FAFC] text-slate-800 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header & Official Journal Masthead */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-bold border shadow-2xs bg-blue-50 text-blue-800 border-blue-200 dark:bg-slate-900 dark:text-blue-300 dark:border-slate-800">
            <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-amber-400" />
            <span className="font-extrabold uppercase tracking-wider">Official Academic Research Journal</span>
            <span>•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">Volume 1, Issue 1 (Inaugural Issue)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white leading-[1.2]">
            Prime Journal of Science, Engineering & Innovation{" "}
            <span className="text-blue-600 dark:text-amber-400 font-mono">(PJSEI)</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            {JOURNAL_METADATA.tagline}. Published by Prime Tech Group. An authentic platform dedicated to original research,
            innovative engineering designs, and multidisciplinary scientific breakthroughs.
          </p>

          {/* Journal Identifiers Badges Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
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
              ? "bg-gradient-to-r from-blue-950/70 via-slate-900 to-slate-950 border-blue-900/60"
              : "bg-gradient-to-r from-[#0B1E3B] via-blue-900 to-indigo-950 text-white border-blue-950"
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
                  📅 <strong>Submission Status:</strong> {JOURNAL_METADATA.callForPapers.manuscriptDeadline}
                </span>
                <span>
                  ⚡ <strong>Initial Decision:</strong> {JOURNAL_METADATA.callForPapers.firstDecision}
                </span>
                <span>
                  📜 <strong>Peer Review:</strong> Double-Blind Review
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

              <button
                onClick={() => handleDownloadTemplate("DOCX")}
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center justify-center space-x-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>{templateDownloaded === "DOCX" ? "Template Downloaded!" : "Paper Template (.DOCX)"}</span>
              </button>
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
              <div className="text-lg sm:text-xl font-black text-[#0B1E3B] dark:text-amber-400 font-mono">
                {m.value}
              </div>
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 pt-0.5">
                {m.label}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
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
                  <button
                    onClick={() => handleDownloadTemplate("DOCX")}
                    className="py-3 px-5 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center space-x-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Paper Template</span>
                  </button>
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
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {track.description}
                        </p>
                      </div>

                      <button
                        onClick={() => setIsSubmitModalOpen(true)}
                        className="text-[11px] font-extrabold text-blue-600 dark:text-amber-400 hover:underline flex items-center space-x-1 pt-1"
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
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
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

            {/* If user has submitted papers in this session */}
            {userSubmissions.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-base font-black text-[#0B1E3B] dark:text-white flex items-center space-x-2">
                  <Inbox className="w-4 h-4 text-emerald-500" />
                  <span>My Submitted Manuscripts for Volume 1, Issue 1 ({userSubmissions.length})</span>
                </h4>
                <div className="space-y-3">
                  {userSubmissions.map((sub) => (
                    <div
                      key={sub.manuscriptId}
                      className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                        darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-black text-blue-600 dark:text-amber-400">
                            {sub.manuscriptId}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                            {sub.status}
                          </span>
                        </div>
                        <h5 className="font-extrabold text-sm text-[#0B1E3B] dark:text-white">
                          {sub.title}
                        </h5>
                        <p className="text-xs text-slate-500">
                          {sub.authorName} • {sub.track} • Submitted on {sub.submissionDate}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setTrackedStatus(sub);
                          setTrackerInput(sub.manuscriptId);
                          setActiveTab("tracker");
                        }}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1.5 transition flex-shrink-0"
                      >
                        <span>View Status & Milestones</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-amber-400">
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
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Editorial Desk Email</span>
                  <span className="font-bold text-blue-600 dark:text-amber-400 font-mono">
                    {JOURNAL_METADATA.editorialSecretariat.email}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Review Protocol</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Double-Blind Independent Peer Review
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Editorial Governance</span>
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
                  <p className="text-slate-500 text-[11px] leading-relaxed">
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
                  <p className="text-slate-500 text-[11px] leading-relaxed">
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
                  <p className="text-slate-500 text-[11px] leading-relaxed">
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
                      <span className="text-[10px] font-black uppercase text-blue-600 dark:text-amber-400">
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
                      <span className="text-xs font-black text-blue-600 dark:text-amber-400 font-mono">
                        Stage {st.step}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-extrabold">
                        {st.duration}
                      </span>
                    </div>

                    <h5 className="font-extrabold text-xs text-[#0B1E3B] dark:text-white leading-snug">
                      {st.title}
                    </h5>

                    <p className="text-[11px] text-slate-500 leading-relaxed">{st.desc}</p>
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

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                As a Gold Open Access journal, PJSEI provides immediate, unrestricted online access to all published
                articles under CC BY 4.0. There is <strong>no submission fee</strong> to submit a paper.
              </p>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1 text-emerald-900 dark:text-emerald-300">
                <span className="font-black text-sm block">🎉 Special Inaugural Issue Support:</span>
                <p className="leading-relaxed">
                  {JOURNAL_METADATA.apcInfo.inauguralOffer}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-1">
                  {JOURNAL_METADATA.apcInfo.waivers}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => handleDownloadTemplate("DOCX")}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{templateDownloaded === "DOCX" ? "Template Saved!" : "Download Word (.DOCX) Template"}</span>
                </button>

                <button
                  onClick={() => handleDownloadTemplate("LaTeX")}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs flex items-center space-x-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{templateDownloaded === "LaTeX" ? "Template Saved!" : "Download LaTeX Template (.ZIP)"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TRACK MANUSCRIPT STATUS */}
        {activeTab === "tracker" && (
          <div className="space-y-8 max-w-3xl mx-auto">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">
                Live Manuscript Status Tracker
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Track real-time editorial progress, Turnitin desk scan status, and double-blind peer reviewer decisions for Volume 1, Issue 1
              </p>
            </div>

            {/* Lookup Form */}
            <form onSubmit={handleTrackSearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Manuscript ID (e.g., PJSEI-V1I1-MS-101)"
                value={trackerInput}
                onChange={(e) => {
                  setTrackerInput(e.target.value);
                  setTrackerNotFound(false);
                }}
                className="flex-1 p-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="py-3 px-6 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-xs flex items-center space-x-1.5 shadow-md transition cursor-pointer"
              >
                <Search className="w-4 h-4 text-amber-400" />
                <span>Track Progress</span>
              </button>
            </form>

            {/* If no result found message */}
            {trackerNotFound && (
              <div className="p-6 rounded-3xl border border-dashed text-center space-y-2 dark:border-slate-800">
                <Info className="w-8 h-8 text-amber-500 mx-auto" />
                <h4 className="font-bold text-sm text-[#0B1E3B] dark:text-white">
                  No manuscript found with ID "{trackerInput}"
                </h4>
                <p className="text-xs text-slate-500">
                  Please verify your Manuscript Tracking ID or submit a paper using the online submission form.
                </p>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                >
                  Submit a Paper Now →
                </button>
              </div>
            )}

            {/* Default Helpful State if no query executed yet */}
            {!trackedStatus && !trackerNotFound && (
              <div
                className={`p-8 rounded-3xl border text-center space-y-4 ${
                  darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <Clock className="w-10 h-10 mx-auto text-blue-500" />
                <div className="space-y-1">
                  <h4 className="font-black text-base text-[#0B1E3B] dark:text-white">
                    Track Your Volume 1, Issue 1 Submissions
                  </h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    When you submit a manuscript to PJSEI, you receive a unique tracking ID (e.g. <code>PJSEI-V1I1-MS-...</code>). Enter your ID above to inspect real-time peer-review progress and editorial decisions.
                  </p>
                </div>
                {userSubmissions.length > 0 && (
                  <div className="pt-2">
                    <span className="text-xs text-slate-400 block pb-2">Your recent session submissions:</span>
                    <div className="flex flex-wrap justify-center gap-2">
                      {userSubmissions.map((sub) => (
                        <button
                          key={sub.manuscriptId}
                          onClick={() => {
                            setTrackedStatus(sub);
                            setTrackerInput(sub.manuscriptId);
                          }}
                          className="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-200 dark:bg-slate-800 dark:text-blue-300 dark:border-slate-700 hover:scale-105 transition"
                        >
                          {sub.manuscriptId}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tracker Result Card */}
            {trackedStatus && (
              <div
                className={`p-6 sm:p-8 rounded-3xl border shadow-md space-y-6 ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Manuscript Tracking ID (Volume 1, Issue 1)
                    </span>
                    <span className="text-lg font-mono font-black text-blue-600 dark:text-amber-400">
                      {trackedStatus.manuscriptId}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black ${
                      trackedStatus.status === "Published"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    Current Status: {trackedStatus.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm sm:text-base text-[#0B1E3B] dark:text-white leading-snug">
                    {trackedStatus.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    <strong>Corresponding Author:</strong> {trackedStatus.authorName} ({trackedStatus.institution})
                  </p>
                  <p className="text-xs text-slate-500">
                    <strong>Submission Track:</strong> {trackedStatus.track} • Submitted on {trackedStatus.submissionDate}
                  </p>
                  {trackedStatus.turnitinScore && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold pt-1">
                      🛡️ Plagiarism Audit: {trackedStatus.turnitinScore}
                    </p>
                  )}
                </div>

                {/* Milestones Progress Visualizer */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                    Editorial Milestone Timeline
                  </span>

                  <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
                    <div className="space-y-1">
                      <div className="w-8 h-8 rounded-full bg-emerald-500 text-white font-bold mx-auto flex items-center justify-center">
                        ✓
                      </div>
                      <span className="font-bold block text-slate-700 dark:text-slate-300">Desk Scan</span>
                      <span className="text-[9px] text-emerald-600 font-semibold">In Review</span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 font-bold mx-auto flex items-center justify-center">
                        2
                      </div>
                      <span className="font-bold block text-slate-700 dark:text-slate-300">Turnitin Check</span>
                      <span className="text-[9px] text-slate-400">&lt;10% Required</span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 font-bold mx-auto flex items-center justify-center">
                        3
                      </div>
                      <span className="font-bold block text-slate-700 dark:text-slate-300">Peer Review</span>
                      <span className="text-[9px] text-slate-400">Double-Blind</span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 font-bold mx-auto flex items-center justify-center">
                        4
                      </div>
                      <span className="font-bold block text-slate-700 dark:text-slate-300">Proofing</span>
                      <span className="text-[9px] text-slate-400">Typesetting</span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 font-bold mx-auto flex items-center justify-center">
                        5
                      </div>
                      <span className="font-bold block text-slate-700 dark:text-slate-300">Publication</span>
                      <span className="text-[9px] text-slate-400">Vol. 1, Iss. 1</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-950 border border-blue-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
                  <span>Questions about your submission or need an official acknowledgement letter?</span>
                  <button
                    onClick={() => onRequestAssistance && onRequestAssistance(`Manuscript Tracking Inquiry: ${trackedStatus.manuscriptId}`)}
                    className="font-extrabold text-blue-600 dark:text-amber-400 hover:underline flex-shrink-0 cursor-pointer"
                  >
                    Contact Editorial Desk →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Global Standards & Open Science Strip */}
        <div className="border-t pt-10 dark:border-slate-800 space-y-4 text-center">
          <div className="space-y-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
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
                <span className="text-[9px] text-slate-400 block mt-0.5 leading-tight">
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
        onSubmissionSuccess={(sub) => {
          setUserSubmissions((prev) => [sub, ...prev]);
          setTrackedStatus(sub);
          setTrackerInput(sub.manuscriptId);
          setActiveTab("tracker");
        }}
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
                onClick={() => setIsReviewerModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            {reviewerApplied ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-black text-lg text-[#0B1E3B] dark:text-white">
                  Application Submitted!
                </h4>
                <p className="text-xs text-slate-500">
                  Our Editorial Secretariat will evaluate your research profile, Scopus/Google Scholar profile, and
                  convey appointment credentials within 3 business days.
                </p>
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

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-xs transition cursor-pointer"
                  >
                    Submit Reviewer Application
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
