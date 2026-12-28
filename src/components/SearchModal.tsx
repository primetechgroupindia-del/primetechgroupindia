import React, { useEffect, useState } from "react";
import { Search, X, Layers, ShieldCheck, FileText, BookOpen, ArrowRight } from "lucide-react";
import { ENGINEERING_PROJECTS } from "../data/projectsData";
import { PATENT_SERVICES } from "../data/patentData";
import { ONLINE_SERVICES } from "../data/onlineServicesData";
import { PUBLISHED_BOOKS, PUBLISHING_SERVICES_LIST } from "../data/publicationData";
import { PUBLISHED_JOURNAL_PAPERS } from "../data/journalData";

import { useUploads } from "./PublicationShelf";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  darkMode: boolean;
}

/** Mounted only while open, so a new search always starts empty. */
export const SearchModal: React.FC<SearchModalProps> = (props) => (props.isOpen ? <SearchDialog {...props} /> : null);

const SearchDialog: React.FC<SearchModalProps> = ({
  onClose,
  onNavigate,
  darkMode,
}) => {
  const [query, setQuery] = useState("");

  const uploads = useUploads("books");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filteredProjects = ENGINEERING_PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.domain.toLowerCase().includes(query.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 4);

  const filteredPatents = PATENT_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredServices = ONLINE_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredPublications = [
    ...uploads
      .filter((u) => `${u.title} ${u.details?.Author || ""} ${u.details?.ISBN || ""}`.toLowerCase().includes(query.toLowerCase()))
      .map((u) => ({ id: `upload-${u.id}`, title: u.title, subtitle: `${u.details?.Author || ""} ISBN ${u.details?.ISBN || ""}`, section: "publication" })),
    ...PUBLISHED_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        b.universityOrBoard.toLowerCase().includes(query.toLowerCase()) ||
        b.authors.some((a) => a.name.toLowerCase().includes(query.toLowerCase()))
    ).map((b) => ({
      id: b.id,
      title: `${b.title} (${b.badge})`,
      subtitle: `By ${b.authors.map((a) => a.name).join(", ")} • ${b.edition}`,
      section: "publication",
    })),
    ...PUBLISHING_SERVICES_LIST.filter(
      (s) =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.desc.toLowerCase().includes(query.toLowerCase())
    ).map((s) => ({
      id: s.id,
      title: s.title,
      subtitle: s.desc,
      section: "publication",
    })),
  ].slice(0, 4);

  const filteredJournalPapers = PUBLISHED_JOURNAL_PAPERS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.track.toLowerCase().includes(query.toLowerCase()) ||
      p.authors.some((a) => a.toLowerCase().includes(query.toLowerCase())) ||
      p.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase())) ||
      p.doi.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  const isJournalMatched =
    query.trim().length > 1 &&
    ("pjsei".includes(query.toLowerCase()) ||
      "journal".includes(query.toLowerCase()) ||
      "research paper".includes(query.toLowerCase()) ||
      "science journal".includes(query.toLowerCase()) ||
      "paper submission".includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 p-4">
      <div
        className={`max-w-3xl w-full rounded-3xl p-6 space-y-6 shadow-2xl relative border overflow-y-auto max-h-[85vh] ${
          darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white p-1">
          <X className="w-6 h-6" />
        </button>

        {/* Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-3.5 text-blue-500" />
          <input
            type="text"
            autoFocus
            placeholder="Search across Projects, PrimeTech Publications, Patents, AI, ESP32, Science..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full pl-12 pr-4 py-3 rounded-2xl text-sm outline-none ${
              darkMode ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-100 border border-slate-200 text-slate-900"
            }`}
          />
        </div>

        {/* Results */}
        {query ? (
          <div className="space-y-6 text-xs">
            {/* PrimeTech Publications */}
            {filteredPublications.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400 flex items-center space-x-1 uppercase text-xs">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>PrimeTech Publication & Books ({filteredPublications.length})</span>
                </h4>
                <div className="space-y-1.5">
                  {filteredPublications.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onClose();
                        onNavigate("publication");
                      }}
                      className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="font-bold text-slate-200">{p.title}</p>
                        <p className="text-xs text-slate-400 line-clamp-1">{p.subtitle}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-emerald-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PJSEI Research Journal match */}
            {isJournalMatched && (
              <div className="space-y-2">
                <h4 className="font-bold text-blue-400 flex items-center space-x-1 uppercase text-xs">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Research Journal • Prime Journal of Science, Engineering & Innovation</span>
                </h4>
                <div
                  onClick={() => {
                    onClose();
                    onNavigate("pjsei-journal");
                  }}
                  className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                >
                  <div>
                    <p className="font-bold text-slate-200">
                      Volume 1, Issue 1 (Inaugural Issue) – Call for Papers Active
                    </p>
                    <p className="text-xs text-slate-400">
                      Submit research papers across 6 multidisciplinary tracks • Double-Blind Peer Review
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue-400" />
                </div>
              </div>
            )}

            {/* PJSEI Research Papers (if any published) */}
            {filteredJournalPapers.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-blue-400 flex items-center space-x-1 uppercase text-xs">
                  <FileText className="w-3.5 h-3.5" />
                  <span>PJSEI Research Journal Papers ({filteredJournalPapers.length})</span>
                </h4>
                <div className="space-y-1.5">
                  {filteredJournalPapers.map((paper) => (
                    <div
                      key={paper.id}
                      onClick={() => {
                        onClose();
                        onNavigate("pjsei-journal");
                      }}
                      className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="font-bold text-slate-200">{paper.title}</p>
                        <p className="text-xs text-slate-400 line-clamp-1">
                          By {paper.authors.join(", ")} • {paper.track} • DOI: {paper.doi}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {filteredProjects.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-amber-500 flex items-center space-x-1 uppercase text-xs">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Engineering Projects ({filteredProjects.length})</span>
                </h4>
                <div className="space-y-1.5">
                  {filteredProjects.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onClose();
                        onNavigate("projects");
                      }}
                      className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="font-bold text-slate-200">{p.title}</p>
                        <p className="text-xs text-slate-400">{p.domain} • {p.level}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-amber-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Patent Services */}
            {filteredPatents.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-rose-500 flex items-center space-x-1 uppercase text-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Patent & IP Services ({filteredPatents.length})</span>
                </h4>
                <div className="space-y-1.5">
                  {filteredPatents.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => {
                        onClose();
                        onNavigate("patents");
                      }}
                      className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="font-bold text-slate-200">{s.title}</p>
                        <p className="text-xs text-slate-400">Timeline: {s.timeline}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-rose-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Online Research Services */}
            {filteredServices.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-cyan-400 flex items-center space-x-1 uppercase text-xs">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Research & Online Services ({filteredServices.length})</span>
                </h4>
                <div className="space-y-1.5">
                  {filteredServices.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => {
                        onClose();
                        onNavigate("online-services");
                      }}
                      className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="font-bold text-slate-200">{s.title}</p>
                        <p className="text-xs text-slate-400">{s.category}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-cyan-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-xs text-slate-400 space-y-2">
            <p>Type keywords above to search across our complete engineering & publication database.</p>
            <div className="flex flex-wrap justify-center gap-1.5 pt-2">
              {["Basic Science", "Physics & Chemistry", "Roshan Raut", "Prashant Raut", "ISBN Books", "ESP32", "Patent Filing", "IEEE Paper"].map((k, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(k)}
                  className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg hover:bg-slate-700"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
