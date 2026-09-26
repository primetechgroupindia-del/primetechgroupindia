import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { TESTIMONIALS } from "../data/galleryAndBlogData";

interface TestimonialsSectionProps {
  darkMode: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  darkMode,
}) => {
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = ["All", "Student", "Researcher", "Industry", "Author", "Startup"];

  const filteredTestimonials = TESTIMONIALS.filter(
    (t) => selectedType === "All" || t.type === selectedType
  );

  return (
    <section
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            What <span className="text-amber-500">Innovators & Authors</span> Say
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Hear directly from engineering scholars, faculty researchers, startup founders, and published authors who transformed their work with Prime Tech Group.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 text-xs font-semibold">
          {types.map((type, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl transition ${
                selectedType === type
                  ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                  : darkMode
                  ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "bg-white text-slate-700 hover:bg-slate-200 shadow-sm"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Testimonials Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTestimonials.map((item, idx) => {
            const isFeatured = idx === 0;
            return (
              <div
                key={item.id}
                className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                  isFeatured ? "bg-gradient-to-br from-amber-950/20 via-slate-900/80 to-slate-900/90" : ""
                } ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-amber-500/50"
                    : "bg-white/90 border-slate-200/90 hover:border-amber-400 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      {item.type}
                    </span>
                  </div>

                  <Quote className="w-8 h-8 text-amber-500/30 mb-2" />
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                    "{item.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                  <img
                    src={item.avatarUrl}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-amber-400/50 shadow-xs"
                  />
                  <div>
                    <h4 className="font-extrabold text-sm leading-snug text-slate-900 dark:text-white">{item.name}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.role}, {item.organization}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
