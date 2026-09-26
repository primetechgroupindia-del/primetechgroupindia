import React, { useState } from "react";
import { BookOpen, Calendar, Clock, User, Tag, ArrowRight, X, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "../data/galleryAndBlogData";
import { BlogPost } from "../types";

interface BlogSectionProps {
  darkMode: boolean;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = [
    "All",
    "IoT Guides",
    "Patent Awareness",
    "Engineering Tutorials",
    "Publishing Tips",
  ];

  const filteredPosts = BLOG_POSTS.filter(
    (post) => selectedCategory === "All" || post.category === selectedCategory
  );

  return (
    <section
      id="blog"
      className={`py-20 transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
            Technical Insights
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Prime Tech <span className="text-blue-600 dark:text-blue-400">Blog & Insights</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Expert engineering tutorials, patent law updates, IEEE paper writing guides, and publishing strategies written by our domain leads.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 text-xs font-semibold">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md font-bold"
                  : darkMode
                  ? "bg-slate-900 text-slate-300 hover:bg-slate-800"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className={`rounded-3xl border overflow-hidden transition-all duration-300 glass-panel flex flex-col justify-between hover:-translate-y-1 ${
                darkMode ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/50" : "bg-white/90 border-slate-200/90 hover:border-blue-400 shadow-xs"
              }`}
            >
              <div>
                <div className="relative h-60 bg-slate-900 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-blue-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-lg shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-extrabold text-xl leading-snug hover:text-blue-500 transition text-slate-900 dark:text-white">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>

                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    By {post.author}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-200/60 dark:border-slate-800/60 mt-4 pt-4">
                <button
                  onClick={() => setActivePost(post)}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 transition"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Read Article Modal */}
        {activePost && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div
              className={`max-w-3xl w-full rounded-3xl p-6 sm:p-10 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh] ${
                darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-blue-500 uppercase">{activePost.category}</span>
                  <h3 className="text-2xl font-extrabold mt-1">{activePost.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    By {activePost.author} • {activePost.date} ({activePost.readTime})
                  </p>
                </div>
                <button
                  onClick={() => setActivePost(null)}
                  className="text-slate-400 hover:text-white text-xl font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <img
                src={activePost.imageUrl}
                alt={activePost.title}
                className="w-full h-64 object-cover rounded-2xl"
              />

              <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line text-slate-300">
                {activePost.content}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800">
                {activePost.tags.map((t, i) => (
                  <span
                    key={i}
                    className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-2.5 py-1 rounded-lg font-medium"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActivePost(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
