import React from "react";
import { Compass } from "lucide-react";
import type { PageProps } from "./types";

/** Shown for any unknown URL */
const NotFoundPage: React.FC<PageProps> = ({ darkMode, onNavigate }) => (
  <section className="page-enter py-28 text-center px-4">
    <Compass className={`w-12 h-12 mx-auto mb-4 ${darkMode ? "text-amber-400" : "text-blue-700"}`} />
    <h1 className="text-3xl sm:text-4xl font-black mb-2">Page not found</h1>
    <p className={`mb-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
      The page you are looking for does not exist or has moved.
    </p>
    <button
      type="button"
      onClick={() => onNavigate("home")}
      className="px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
    >
      Go to Home
    </button>
  </section>
);

export default NotFoundPage;
