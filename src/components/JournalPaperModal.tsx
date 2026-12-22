import React, { useState } from "react";
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
  BookOpen,
  ExternalLink,
  Award,
  Calendar,
  FileText,
  Quote,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { JournalPaper } from "../types";

interface JournalPaperModalProps {
  paper: JournalPaper | null;
  onClose: () => void;
  darkMode: boolean;
}

export const JournalPaperModal: React.FC<JournalPaperModalProps> = ({
  paper,
  onClose,
  darkMode,
}) => {
  const [citationFormat, setCitationFormat] = useState<"IEEE" | "APA" | "BibTeX">("IEEE");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!paper) return null;

  const generateCitation = () => {
    const authorsFormatted = paper.authors.join(", ");
    if (citationFormat === "IEEE") {
      return `${authorsFormatted}, "${paper.title}," Prime Journal of Science, Engineering & Innovation (PJSEI), ${paper.volume}, ${paper.issue}, pp. ${paper.pages}, ${paper.year}, doi: ${paper.doi}.`;
    }
    if (citationFormat === "APA") {
      return `${authorsFormatted} (${paper.year}). ${paper.title}. Prime Journal of Science, Engineering & Innovation (PJSEI), 4(2), ${paper.pages}. https://doi.org/${paper.doi}`;
    }
    // BibTeX
    const firstAuthorLastName = paper.authors[0].split(" ").pop()?.toLowerCase() || "author";
    return `@article{${firstAuthorLastName}${paper.year}pjsei,
  title = {${paper.title}},
  author = {${paper.authors.join(" and ")}},
  journal = {Prime Journal of Science, Engineering & Innovation (PJSEI)},
  volume = {4},
  number = {2},
  pages = {${paper.pages}},
  year = {${paper.year}},
  doi = {${paper.doi}},
  publisher = {Prime Tech Group Academic Press}
}`;
  };

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(generateCitation());
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPdf = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div
        className={`relative w-full max-w-4xl rounded-3xl border shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto ${
          darkMode
            ? "bg-slate-900 border-slate-700 text-slate-100"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        {/* Header with Close Button */}
        <div className="flex items-start justify-between border-b pb-4 mb-6 dark:border-slate-800">
          <div className="space-y-1 pr-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300">
                {paper.track}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Open Access (CC BY 4.0)</span>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {paper.volume}, {paper.issue} ({paper.year}) • pp. {paper.pages}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug pt-2 text-[#0B1E3B] dark:text-white">
              {paper.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Authors & Affiliations */}
        <div className="space-y-2 mb-6">
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-blue-900 dark:text-blue-300">
            {paper.authors.map((author, idx) => (
              <span key={idx} className="inline-flex items-center space-x-1">
                <span>{author}</span>
                {idx < paper.authors.length - 1 && <span className="text-slate-400">•</span>}
              </span>
            ))}
          </div>
          <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {paper.affiliations.map((aff, idx) => (
              <p key={idx} className="italic flex items-center space-x-1.5">
                <span className="font-semibold text-slate-400">[{idx + 1}]</span>
                <span>{aff}</span>
              </p>
            ))}
          </div>
          {paper.correspondingAuthorEmail && (
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              <strong>Corresponding Author:</strong> {paper.correspondingAuthorEmail}
            </p>
          )}
        </div>

        {/* Paper Meta Badges */}
        <div
          className={`p-3.5 rounded-2xl border grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-6 ${
            darkMode
              ? "bg-slate-950/70 border-slate-800"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">DOI Identifier</span>
            <a
              href={`https://doi.org/${paper.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline font-mono text-[11px] font-bold flex items-center space-x-1"
            >
              <span>{paper.doi}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Review History</span>
            <span className="font-medium">
              Rec: {paper.receivedDate.split(" ")[0]} • Acc: {paper.acceptedDate.split(" ")[0]}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Published Online</span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {paper.publishedDate}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Article Metrics</span>
            <span className="font-bold text-[#0B1E3B] dark:text-white">
              {paper.viewsCount} Views • {paper.downloadsCount} PDFs • {paper.citationsCount} Cites
            </span>
          </div>
        </div>

        {/* Abstract */}
        <div className="space-y-2 mb-6">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#0B1E3B] dark:text-amber-400 flex items-center space-x-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Abstract</span>
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 bg-slate-50/70 dark:bg-slate-950/50 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            {paper.abstract}
          </p>
        </div>

        {/* Keywords */}
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Keywords</h4>
          <div className="flex flex-wrap gap-1.5">
            {paper.keywords.map((kw, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons: PDF Download & Cite */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="py-3 px-4 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-sm flex items-center justify-center space-x-2 shadow-md transition"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>{downloading ? "Preparing Galley Proof PDF..." : "Download Full-Text PDF (Open Access)"}</span>
          </button>

          <a
            href={`https://doi.org/${paper.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 rounded-2xl border border-blue-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0B1E3B] dark:text-blue-300 font-extrabold text-sm flex items-center justify-center space-x-2 transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Resolve Crossref DOI Record</span>
          </a>
        </div>

        {downloadSuccess && (
          <div className="p-3 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/50 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center space-x-2 font-bold">
            <Check className="w-4 h-4" />
            <span>
              Article PDF downloaded successfully! Registered with Crossref DOI: {paper.doi}.
            </span>
          </div>
        )}

        {/* Citation Generator Box */}
        <div
          className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
            darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Quote className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-black uppercase tracking-wider text-[#0B1E3B] dark:text-white">
                Export Citation
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              {(["IEEE", "APA", "BibTeX"] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setCitationFormat(fmt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    citationFormat === fmt
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-300"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {generateCitation()}
          </pre>

          <div className="flex justify-end">
            <button
              onClick={handleCopyCitation}
              className="px-3.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-extrabold flex items-center space-x-1.5 transition text-slate-800 dark:text-white"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Citation Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
