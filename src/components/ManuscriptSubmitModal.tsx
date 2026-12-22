import React, { useState } from "react";
import {
  X,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Send,
  Sparkles,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { JournalTrack, ManuscriptSubmission } from "../types";
import { JOURNAL_TRACKS } from "../data/journalData";

interface ManuscriptSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onSubmissionSuccess?: (submission: ManuscriptSubmission) => void;
}

export const ManuscriptSubmitModal: React.FC<ManuscriptSubmitModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onSubmissionSuccess,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    authorName: "",
    email: "",
    phone: "",
    institution: "",
    country: "India",
    coAuthors: "",
    track: "Artificial Intelligence & Data Science" as JournalTrack,
    abstract: "",
    keywords: "",
    originalityAgreed: false,
    ethicsAgreed: false,
  });

  const [fileName, setFileName] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ManuscriptSubmission | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.authorName || !formData.email || !formData.abstract) {
      setErrorMsg("Please fill in all mandatory fields (Title, Author, Email, Abstract).");
      return;
    }
    if (!formData.originalityAgreed || !formData.ethicsAgreed) {
      setErrorMsg("Please accept the originality and publication ethics declaration checkboxes.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    setTimeout(() => {
      const generatedId = `PJSEI-V1I1-MS-${Math.floor(100 + Math.random() * 900)}`;
      const submission: ManuscriptSubmission = {
        manuscriptId: generatedId,
        title: formData.title,
        authorName: formData.authorName,
        email: formData.email,
        phone: formData.phone,
        institution: formData.institution,
        country: formData.country,
        track: formData.track,
        abstract: formData.abstract,
        keywords: formData.keywords,
        submissionDate: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        status: "Initial Screening",
        turnitinScore: "Pending Desk Scan (<10%)",
      };

      setSubmittedData(submission);
      setSubmitting(false);

      if (onSubmissionSuccess) {
        onSubmissionSuccess(submission);
      }
    }, 1200);
  };

  const handleResetAndClose = () => {
    setSubmittedData(null);
    setFormData({
      title: "",
      authorName: "",
      email: "",
      phone: "",
      institution: "",
      country: "India",
      coAuthors: "",
      track: "Artificial Intelligence & Data Science",
      abstract: "",
      keywords: "",
      originalityAgreed: false,
      ethicsAgreed: false,
    });
    setFileName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div
        className={`relative w-full max-w-3xl rounded-3xl border shadow-2xl p-6 sm:p-8 my-8 max-h-[92vh] overflow-y-auto ${
          darkMode
            ? "bg-slate-900 border-slate-700 text-slate-100"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b pb-4 mb-6 dark:border-slate-800">
          <div className="space-y-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-blue-600 dark:text-amber-400">
              PJSEI Journal • Volume 1, Issue 1 (Inaugural Issue) Submissions
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#0B1E3B] dark:text-white">
              Submit Research Manuscript
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Double-Blind Peer-Reviewed • Fast-Track 14-Day Initial Decision • Gold Open Access
            </p>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success View */}
        {submittedData ? (
          <div className="space-y-6 py-4 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-[#0B1E3B] dark:text-white">
                Manuscript Received Successfully!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                Your paper has been queued for desk screening by the Editorial Desk of{" "}
                <strong>Prime Journal of Science, Engineering & Innovation (PJSEI)</strong>.
              </p>
            </div>

            {/* Tracking ID Badge */}
            <div
              className={`p-5 rounded-2xl border max-w-md mx-auto space-y-2 ${
                darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Official Tracking ID
              </span>
              <p className="text-2xl font-mono font-black text-blue-600 dark:text-amber-400">
                {submittedData.manuscriptId}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                A formal submission confirmation receipt and reviewer tracking link has been registered for{" "}
                <strong>{submittedData.email}</strong>.
              </p>
            </div>

            {/* Next Steps Timeline */}
            <div className="text-left max-w-lg mx-auto space-y-2 pt-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#0B1E3B] dark:text-white">
                Next Editorial Stages:
              </h4>
              <ul className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>
                    <strong>Stage 1 (1–3 Days):</strong> Turnitin Plagiarism Check (&lt;10% threshold) & formatting compliance.
                  </span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span>
                    <strong>Stage 2 (7–14 Days):</strong> Double-Blind Review by 2 independent peer reviewers.
                  </span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>
                    <strong>Stage 3:</strong> Final decision email with reviewer commentary & DOI registration.
                  </span>
                </li>
              </ul>
            </div>

            <button
              onClick={handleResetAndClose}
              className="py-3 px-8 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-sm shadow-md transition"
            >
              Close & View Journal Archive
            </button>
          </div>
        ) : (
          /* Submission Form */
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 dark:bg-red-950/60 dark:border-red-900 dark:text-red-300 flex items-center space-x-2 font-bold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Title */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Manuscript Full Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Dual-Band Reconfigurable Antenna Array for 6G Satellite Telemetry"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Track Selector */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Subject Track / Discipline <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.track}
                onChange={(e) => setFormData({ ...formData, track: e.target.value as JournalTrack })}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {JOURNAL_TRACKS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Corresponding Author Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">
                  Corresponding Author Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Dr. / Prof. / Er. Full Name"
                  value={formData.authorName}
                  onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">
                  Author Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="author@university.edu"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">
                  Affiliation / University / Company <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Institution / Department"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">
                  Country & Mobile Number
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Country (e.g. India)"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Co-Authors */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Co-Author(s) (Names & Affiliations)
              </label>
              <input
                type="text"
                placeholder="e.g., Er. Rahul Sharma (IIT Bombay), Dr. A. P. Deshpande (VJTI)"
                value={formData.coAuthors}
                onChange={(e) => setFormData({ ...formData, coAuthors: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Abstract */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Manuscript Abstract (150–250 Words) <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="State the background, problem statement, experimental/theoretical methodology, results, and quantitative conclusions..."
                value={formData.abstract}
                onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
              />
            </div>

            {/* Keywords */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Keywords (4–6 comma-separated terms)
              </label>
              <input
                type="text"
                placeholder="e.g., Edge AI, Computer Vision, SMT Inspection, TensorRT"
                value={formData.keywords}
                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* File Upload Simulator */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Upload Manuscript Document (.DOCX / .PDF)
              </label>
              <div className="border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer hover:border-blue-500 transition dark:border-slate-700 relative">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Upload className="w-6 h-6 mx-auto text-blue-600 dark:text-blue-400 mb-1" />
                <p className="font-bold text-[#0B1E3B] dark:text-white">
                  {fileName ? `Selected File: ${fileName}` : "Click or drag your manuscript file here"}
                </p>
                <p className="text-[11px] text-slate-400">Supports .DOCX or .PDF up to 25MB (Blind review copy)</p>
              </div>
            </div>

            {/* Ethical Checkboxes */}
            <div className="space-y-2 pt-2 border-t dark:border-slate-800">
              <label className="flex items-start space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.originalityAgreed}
                  onChange={(e) => setFormData({ ...formData, originalityAgreed: e.target.checked })}
                  className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  <strong>Originality Declaration:</strong> I certify that this manuscript represents original research, is not under evaluation by any other journal or conference, and contains under 10% similarity on Turnitin/iThenticate.
                </span>
              </label>

              <label className="flex items-start space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.ethicsAgreed}
                  onChange={(e) => setFormData({ ...formData, ethicsAgreed: e.target.checked })}
                  className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  <strong>Publication Ethics (COPE):</strong> All co-authors have reviewed and approved the paper submission. If accepted, the paper will be published Open Access under Creative Commons Attribution (CC BY 4.0).
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-6 rounded-2xl bg-[#0B1E3B] hover:bg-blue-900 text-white font-black text-sm flex items-center justify-center space-x-2 shadow-lg transition"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>{submitting ? "Transmitting to Editorial Desk..." : "Submit Manuscript for Double-Blind Review"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
