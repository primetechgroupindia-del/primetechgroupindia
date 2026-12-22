import React, { useState } from "react";
import {
  BookOpen,
  Sparkles,
  Award,
  CheckCircle2,
  Calendar,
  Layers,
  FileText,
  UserCheck,
  Download,
  Send,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Bookmark,
  FlaskConical,
  Atom,
  GraduationCap,
  Barcode,
  Palette,
  Printer,
  Globe,
  Share2,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";
import {
  PUBLISHED_BOOKS,
  PUBLISHING_SERVICES_LIST,
  PUBLISHING_STEPS,
  PublishedBook,
} from "../data/publicationData";
import { BookCoverVisual } from "./BookCoverVisual";
import { UploadCard, useUploads } from "./PublicationShelf";
import { COMPANY_INFO } from "../data/companyData";

interface DivisionPublicationProps {
  darkMode: boolean;
  onRequestPublicationService: (serviceName: string) => void;
  onOpenSubmitModal: () => void;
  onOpenAuthorPortal: () => void;
}

export const DivisionPublication: React.FC<DivisionPublicationProps> = ({
  darkMode = false,
  onRequestPublicationService,
  onOpenSubmitModal,
  onOpenAuthorPortal,
}) => {
  const [selectedBookId, setSelectedBookId] = useState<string>("book-rgpv-chemistry");
  const [activeSyllabusTab, setActiveSyllabusTab] = useState<number>(0);
  const [expandedChapter, setExpandedChapter] = useState<string | null>("Unit 01");

  // Books uploaded from Super Admin get their own selector box.
  const uploads = [...useUploads("books"), ...useUploads("other")];
  const currentUpload = uploads.find((u) => `upload-${u.id}` === selectedBookId);

  const currentBook: PublishedBook =
    PUBLISHED_BOOKS.find((b) => b.id === selectedBookId) || PUBLISHED_BOOKS[0];

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="w-5 h-5" />;
      case "Barcode":
        return <Barcode className="w-5 h-5" />;
      case "Palette":
        return <Palette className="w-5 h-5" />;
      case "Printer":
        return <Printer className="w-5 h-5" />;
      case "Globe":
        return <Globe className="w-5 h-5" />;
      case "FileText":
        return <FileText className="w-5 h-5" />;
      case "FlaskConical":
        return <FlaskConical className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <section id="publication" className="py-20 lg:py-28 relative scroll-mt-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div
          className={`absolute top-1/4 right-0 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? "bg-emerald-600/30" : "bg-emerald-400/20"
          }`}
        />
        <div
          className={`absolute bottom-1/4 left-0 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? "bg-indigo-600/30" : "bg-indigo-400/20"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 text-[#0B1E3B] dark:text-slate-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Division 01 • PrimeTech Publication</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Academic & Science{" "}
            <span className="bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-300 bg-clip-text text-transparent">
              Publication Showcase
            </span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            PrimeTech Publication publishes curriculum-aligned textbooks, solved question books, and laboratory manuals with registered ISBNs, professional typesetting, and peer-reviewed rigor.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE DUAL PUBLICATION SELECTOR                                    */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch gap-3 max-w-4xl mx-auto">
          {PUBLISHED_BOOKS.map((book) => {
            const isSelected = book.id === selectedBookId;
            return (
              <button
                key={book.id}
                onClick={() => {
                  setSelectedBookId(book.id);
                  setActiveSyllabusTab(0);
                  setExpandedChapter("Unit 01");
                }}
                className={`w-full sm:w-auto flex-1 px-5 py-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center space-x-3.5 shadow-2xs ${
                  isSelected
                    ? "bg-[#0B1E3B] text-white border-[#0B1E3B] ring-2 ring-amber-400/70 shadow-md"
                    : darkMode
                    ? "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200 hover:border-slate-700"
                    : "bg-white hover:bg-blue-50/50 border-slate-200 text-slate-800 hover:border-blue-300"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0 ${
                    isSelected
                      ? "bg-amber-400 text-slate-950"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                      isSelected ? "text-amber-400" : "text-slate-500"
                    }`}
                  >
                    {book.badge}
                  </span>
                  <div className="font-extrabold text-sm truncate">
                    {book.title}
                  </div>
                  <span className="text-[11px] opacity-75 truncate block">
                    {book.authors[0]?.name}
                  </span>
                </div>
              </button>
            );
          })}
          {uploads.map((u) => {
            const isSelected = currentUpload?.id === u.id;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedBookId(`upload-${u.id}`)}
                className={`w-full sm:w-64 px-5 py-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center space-x-3.5 ${
                  isSelected
                    ? "bg-[#0B1E3B] text-white border-[#0B1E3B] ring-2 ring-amber-400/70 shadow-md"
                    : darkMode
                    ? "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200"
                    : "bg-white hover:bg-blue-50/50 border-slate-200 text-slate-800"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isSelected ? "bg-amber-400 text-slate-950" : "bg-blue-50 text-blue-700"}`}>
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${isSelected ? "text-amber-400" : "text-slate-500"}`}>
                    {u.details?.Type || "Book"}
                  </span>
                  <div className="font-extrabold text-sm truncate">{u.title}</div>
                  <span className="text-[11px] opacity-75 truncate block">{u.details?.Author}</span>
                </div>
              </button>
            );
          })}
        </div>

        {currentUpload ? (
          <UploadCard key={currentUpload.id} item={currentUpload} label="Book Publication" darkMode={darkMode} />
        ) : (
          <>
        {/* ========================================================================= */}
        {/* SELECTED PUBLICATION DETAILED SHOWCASE                                     */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          {/* Top Bar: Metadata Tags */}
          <div className="bg-[#0B1E3B] text-white p-4 sm:px-8 flex flex-wrap items-center justify-between gap-4 border-b border-blue-950">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-400 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Publication</span>
              </span>
              <span className="bg-[#0F284E] text-slate-200 text-xs font-semibold px-3 py-1 rounded-full border border-blue-900/60 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-amber-300" />
                <span>{currentBook.edition}</span>
              </span>
              <span className="bg-[#0F284E] text-slate-200 text-xs font-semibold px-3 py-1 rounded-full border border-blue-900/60 flex items-center space-x-1">
                <Barcode className="w-3.5 h-3.5 text-blue-300" />
                <span>ISBN: {currentBook.isbn}</span>
              </span>
            </div>

            <div className="flex items-center space-x-3 text-xs font-medium text-slate-300">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Official Prime Tech Group Imprint</span>
              </span>
            </div>
          </div>

          {/* Main Showcase Grid */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Visual Cover Card */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Official Published Cover
                  </div>
                  {/* High-Fidelity Book Cover Visual */}
                  <BookCoverVisual bookId={currentBook.id} size="lg" />
                </div>
              </div>

              {/* Right Column: Book Details, Highlights, Syllabus & Solved Papers */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{currentBook.scheme}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    {currentBook.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                    {currentBook.subtitle}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mt-3 leading-relaxed">
                    {currentBook.description}
                  </p>
                </div>

                {/* Core Pillars / Three Badges */}
                <div className="grid grid-cols-3 gap-2.5 py-2 border-y border-slate-200 dark:border-slate-800">
                  {currentBook.pillars.map((pillar, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 text-center"
                    >
                      <div className="font-extrabold text-xs text-slate-900 dark:text-white">
                        {pillar.title}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                        {pillar.subtitle}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Features Bullet Points */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Book Highlights & Exam Features:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentBook.keyHighlights.map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/50"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Syllabus Units Accordion */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                      <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Curriculum Units & Chapter Content</span>
                    </h4>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {currentBook.universityOrBoard}
                    </span>
                  </div>

                  {/* Section Switcher Tabs */}
                  {currentBook.syllabus.length > 1 && (
                    <div className="flex space-x-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
                      {currentBook.syllabus.map((sec, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setActiveSyllabusTab(idx);
                            setExpandedChapter(sec.chapters[0]?.unit || null);
                          }}
                          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                            activeSyllabusTab === idx
                              ? "bg-slate-900 text-white shadow-sm"
                              : "text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white dark:hover:bg-slate-700"
                          }`}
                        >
                          <span>{sec.section}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Syllabus Chapters */}
                  <div className="space-y-2">
                    {currentBook.syllabus[activeSyllabusTab]?.chapters.map((ch, idx) => {
                      const isExpanded = expandedChapter === ch.unit;
                      return (
                        <div
                          key={idx}
                          className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 overflow-hidden transition"
                        >
                          <button
                            onClick={() => setExpandedChapter(isExpanded ? null : ch.unit)}
                            className="w-full p-3 text-left flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                          >
                            <div className="flex items-center space-x-2.5">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-mono text-[10px] font-bold">
                                {ch.unit}
                              </span>
                              <span>{ch.title}</span>
                            </div>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-500" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500" />
                            )}
                          </button>
                          {isExpanded && (
                            <div className="p-3 pt-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900/50 space-y-2">
                              <p className="leading-relaxed">{ch.desc}</p>
                              {ch.topics && (
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {ch.topics.map((top, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                    >
                                      {top}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sample Solved Questions Preview */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-500" />
                    <span>Sample Solved Question Format</span>
                  </h4>
                  <div className="space-y-2">
                    {currentBook.sampleQuestions.slice(0, 2).map((sq, sqIdx) => (
                      <div
                        key={sqIdx}
                        className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-slate-800/60 border border-amber-200 dark:border-slate-700 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between font-bold text-slate-900 dark:text-slate-100">
                          <span className="text-slate-900 dark:text-white font-extrabold">
                            {sq.question}
                          </span>
                          <span className="text-[10px] bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded-md flex-shrink-0 ml-2">
                            {sq.marks}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            Model Solution:{" "}
                          </span>
                          {sq.solutionSnippet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4">
                  <button
                    onClick={() =>
                      onRequestPublicationService(
                        `Book Order / Institutional Inquiry: ${currentBook.title} (${currentBook.universityOrBoard})`
                      )
                    }
                    className="flex-1 min-w-[200px] bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition shadow-md"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Order Copies / Bulk Purchase</span>
                  </button>

                  <button
                    onClick={onOpenSubmitModal}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-bold text-xs sm:text-sm py-3 px-5 rounded-xl flex items-center space-x-2 transition"
                  >
                    <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Publish Your Manuscript</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* AUTHORS & ACADEMIC PANEL FOR CURRENT BOOK                                */}
            {/* ========================================================================= */}
            <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                    <UserCheck className="w-4 h-4" />
                    <span>Distinguished Authors & Editorial Panel</span>
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                    Authored by Eminent Engineering & Science Educators
                  </h4>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {currentBook.title} Academic Authors
                </span>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  currentBook.authors.length > 2
                    ? "sm:grid-cols-2 lg:grid-cols-4"
                    : currentBook.authors.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1 max-w-2xl"
                } gap-4`}
              >
                {currentBook.authors.map((author) => (
                  <div
                    key={author.id}
                    className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-base flex-shrink-0">
                          {author.name
                            .split(" ")
                            .map((n) => n[0])
                            .filter((c) => c !== ".")
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                            {author.role}
                          </span>
                          <h5 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">
                            {author.name}
                          </h5>
                        </div>
                      </div>

                      <div className="space-y-1 pt-1">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                          <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          <span>{author.qualifications}</span>
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                          {author.affiliation}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Subject: {author.subject}</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-0.5">
                        <span>Prime Author</span>
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* COMPREHENSIVE PUBLICATION SERVICES SUITE                                  */}
        {/* ========================================================================= */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Full-Stack Publishing Infrastructure</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              End-to-End Publication Services
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
              We handle every technical, legal, and operational phase of manuscript publishing with guaranteed high standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBLISHING_SERVICES_LIST.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-400 dark:hover:border-slate-700 transition flex flex-col justify-between shadow-xs hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      {getServiceIcon(srv.iconName)}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Official Service
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {srv.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Deliverables:
                    </span>
                    <ul className="space-y-1">
                      {srv.deliverables.map((deliv, dIdx) => (
                        <li
                          key={dIdx}
                          className="text-xs text-slate-600 dark:text-slate-300 flex items-center space-x-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    onClick={() => onRequestPublicationService(`Publication Service: ${srv.title}`)}
                    className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center space-x-1.5"
                  >
                    <span>Inquire for {srv.title.split(" ")[0]}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 6-STEP PUBLISHING PIPELINE WORKFLOW                                      */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-8 shadow-xs">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Transparent & Methodical
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              The PrimeTech 6-Step Publishing Roadmap
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              From raw manuscript draft to official ISBN allotment, high-quality printing, and global royalty distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBLISHING_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 space-y-2"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-black text-xs flex items-center justify-center shadow-xs">
                    {step.step}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* AUTHOR CALL TO ACTION BANNER                                              */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Authors & Faculty Welcome</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
              Have a Manuscript, Syllabus Book, or Solved Papers Proposal?
            </h3>
            <p className="text-slate-300 text-sm font-medium leading-relaxed">
              Partner with PrimeTech Publication for rapid peer review, official ISBN assignment, premium cover artwork, and institutional distribution across universities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenSubmitModal}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm px-7 py-3.5 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>Submit Manuscript Proposal</span>
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20PrimeTech%20Publication,%20I%20would%20like%20to%20discuss%20a%20book%20publishing%20proposal.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm flex items-center justify-center space-x-2 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Editorial Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
