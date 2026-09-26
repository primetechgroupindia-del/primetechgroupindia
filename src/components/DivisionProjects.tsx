import React, { useState, useMemo } from "react";
import {
  Layers,
  Search,
  Filter,
  Cpu,
  FileText,
  Send,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { ENGINEERING_PROJECTS } from "../data/projectsData";
import { EngineeringProject, DomainCategory, LevelCategory } from "../types";

interface DivisionProjectsProps {
  darkMode: boolean;
  onRequestProject: (project: EngineeringProject) => void;
}

export const DivisionProjects: React.FC<DivisionProjectsProps> = ({
  darkMode,
  onRequestProject,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [activeProjectModal, setActiveProjectModal] = useState<EngineeringProject | null>(null);

  const domainsList = [
    "All",
    "Electronics Engineering",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Computer Engineering",
    "Artificial Intelligence",
    "Data Science",
    "Agriculture Engineering",
    "Biomedical Engineering",
    "Mechatronics",
    "Environmental Engineering",
    "Renewable Energy",
  ];

  const levelsList = [
    "All",
    "BE/BTech",
    "MTech",
    "MSc",
    "Diploma",
    "Final Year Projects",
    "Mini Projects",
  ];

  const filteredProjects = useMemo(() => {
    return ENGINEERING_PROJECTS.filter((p) => {
      const matchSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchDomain = selectedDomain === "All" || p.domain === selectedDomain;
      const matchLevel = selectedLevel === "All" || p.level === selectedLevel;

      return matchSearch && matchDomain && matchLevel;
    });
  }, [searchTerm, selectedDomain, selectedLevel]);

  return (
    <section
      id="projects"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1E3B] dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-slate-400" />
            <span>Division 03 • Engineering Projects R&D</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1E3B] dark:text-white">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-800 to-[#0B1E3B] dark:from-blue-400 dark:via-blue-300 dark:to-indigo-300">Projects Catalog</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Explore ready-to-implement and custom research project prototypes complete with circuit diagrams, PCB layout files, simulation scripts, and IEEE format reports.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div
          className={`p-5 rounded-2xl border mb-10 shadow-2xs space-y-4 ${
            darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200/90"
          }`}
        >
          {/* Search Box */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-blue-600/70" />
            <input
              type="text"
              placeholder="Search projects by title, domain, microcontrollers (ESP32, ROS, YOLO, ANSYS, PyTorch)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-11 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition ${
                darkMode
                  ? "bg-slate-900 text-white border border-slate-800 focus:border-slate-700"
                  : "bg-slate-50 text-slate-900 border border-slate-200 focus:border-blue-500 focus:bg-white"
              }`}
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Domain Filter Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none text-xs">
              <span className="font-bold text-slate-500 flex items-center space-x-1 flex-shrink-0">
                <Filter className="w-3.5 h-3.5 text-blue-600" />
                <span>Domain:</span>
              </span>
              {domainsList.slice(0, 7).map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDomain(d)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-semibold ${
                    selectedDomain === d
                      ? "bg-[#0B1E3B] text-white border border-[#0B1E3B] shadow-2xs"
                      : darkMode
                      ? "bg-slate-900 text-slate-300 hover:bg-slate-800"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-900"
                  }`}
                >
                  {d}
                </button>
              ))}
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold outline-none cursor-pointer ${
                  darkMode ? "bg-slate-900 text-slate-300" : "bg-slate-100 text-slate-800"
                }`}
              >
                <option value="All">More Domains...</option>
                {domainsList.slice(7).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none text-xs flex-shrink-0">
              <span className="font-bold text-slate-500">Level:</span>
              {levelsList.map((lvl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-semibold ${
                    selectedLevel === lvl
                      ? "bg-[#0B1E3B] text-white border border-[#0B1E3B] shadow-2xs"
                      : darkMode
                      ? "bg-slate-900 text-slate-300 hover:bg-slate-800"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-900"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isWideBento = index === 0 && filteredProjects.length > 2;

            return (
              <div
                key={project.id}
                className={`rounded-3xl border overflow-hidden transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                  isWideBento ? "md:col-span-2" : ""
                } ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/40 text-white"
                    : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-900 shadow-2xs"
                }`}
              >
                <div>
                  {/* Image & Badges */}
                  <div className="relative h-52 overflow-hidden bg-slate-800/90">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="bg-[#0B1E3B]/90 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg border border-blue-900 shadow-xs">
                        {project.domain}
                      </span>
                      <span className="bg-slate-900/80 text-slate-200 text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg border border-slate-700 shadow-xs">
                        {project.level}
                      </span>
                    </div>
                    {project.popular && (
                      <span className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-xs flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-slate-950" />
                        <span>Popular</span>
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-extrabold text-lg line-clamp-2 leading-snug text-[#0B1E3B] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-lg border ${
                            darkMode
                              ? "bg-slate-800/80 border-slate-700/80 text-slate-300"
                              : "bg-slate-100 border-slate-200 text-slate-800"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 pt-0 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/60 mt-4 pt-4">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-900 dark:hover:text-white flex items-center space-x-1 transition"
                  >
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>View Details</span>
                  </button>

                  <button
                    onClick={() => onRequestProject(project)}
                    className="bg-[#0B1E3B] hover:bg-blue-900 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-2xs transition flex items-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                    <span>Request Project</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-slate-500 text-base">
              No matching engineering projects found for "{searchTerm}".
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedDomain("All");
                setSelectedLevel("All");
              }}
              className="text-xs font-bold text-amber-500 underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Project Details Modal */}
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div
              className={`max-w-2xl w-full rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh] ${
                darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-amber-500 uppercase">
                    {activeProjectModal.domain} • {activeProjectModal.level}
                  </span>
                  <h3 className="text-xl font-extrabold mt-1">
                    {activeProjectModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="text-slate-400 hover:text-white text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <img
                src={activeProjectModal.image}
                alt={activeProjectModal.title}
                className="w-full h-48 object-cover rounded-xl"
              />

              <div className="space-y-3 text-sm">
                <h4 className="font-bold text-slate-300">Project Overview</h4>
                <p className="text-slate-400 leading-relaxed">
                  {activeProjectModal.description}
                </p>

                <h4 className="font-bold text-slate-300">Key Features & Deliverables</h4>
                <ul className="space-y-1 text-slate-400">
                  {activeProjectModal.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="font-bold text-slate-300">Technologies & Hardware Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const proj = activeProjectModal;
                    setActiveProjectModal(null);
                    onRequestProject(proj);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-600 flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Full Project Package</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
