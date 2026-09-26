import React, { useState } from "react";
import { Image, Eye, X, MapPin, Calendar, Sparkles } from "lucide-react";
import { GALLERY_ITEMS } from "../data/galleryAndBlogData";
import { GalleryItem } from "../types";

interface GallerySectionProps {
  darkMode: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ darkMode }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = [
    "All",
    "IoT",
    "Robotics",
    "Civil",
    "Mechanical",
    "Electrical",
    "AI",
    "Publication",
    "Patent",
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => selectedFilter === "All" || item.category === selectedFilter
  );

  return (
    <section
      id="gallery"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
            Project Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Portfolio & <span className="text-blue-600 dark:text-blue-400">Gallery</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Real-world hardware deployments, prototype fabrications, book unveiling ceremonies, and patent grants across India.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 text-xs font-semibold">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-xl transition ${
                selectedFilter === cat
                  ? "bg-blue-600 text-white shadow-md font-bold"
                  : darkMode
                  ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "bg-white text-slate-700 hover:bg-slate-200 shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => {
            const isSpanTwo = idx === 0 || idx === 5;
            return (
              <div
                key={item.id}
                onClick={() => setActiveLightbox(item)}
                className={`group cursor-pointer rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 glass-panel ${
                  isSpanTwo ? "sm:col-span-2 lg:col-span-2" : ""
                } ${
                  darkMode ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/50" : "bg-white/90 border-slate-200/90 hover:border-blue-400 shadow-xs"
                }`}
              >
                <div className={`relative ${isSpanTwo ? "h-64" : "h-52"} bg-slate-900 overflow-hidden`}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                      <Eye className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg shadow-sm">
                    {item.category}
                  </span>
                </div>

                <div className="p-5 space-y-1.5">
                  <h4 className="font-extrabold text-base line-clamp-1 group-hover:text-blue-500 transition text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  {item.clientLocation && (
                    <div className="flex items-center space-x-1 text-[11px] text-slate-500 dark:text-slate-400 pt-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      <span>{item.clientLocation} ({item.year})</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {activeLightbox && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 text-white space-y-4 p-6 sm:p-8">
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-black">
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-2">
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {activeLightbox.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold">{activeLightbox.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{activeLightbox.description}</p>
                {activeLightbox.clientLocation && (
                  <div className="flex items-center space-x-2 text-xs text-amber-400 font-semibold pt-2">
                    <MapPin className="w-4 h-4" />
                    <span>Deployment: {activeLightbox.clientLocation} ({activeLightbox.year})</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
