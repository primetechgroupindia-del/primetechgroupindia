import React from "react";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";
import { BookCoverVisual } from "./BookCoverVisual";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenEstimator: () => void;
  onOpenAppointment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenEstimator, onOpenAppointment }) => (
  <section id="home" className="bg-white dark:bg-slate-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7">
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-[#0B1E3B] dark:text-white text-balance">
          Engineering, research and publication under one roof
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
          We build IoT products and engineering projects, publish academic books with ISBN, and help with patents and research
          papers for students, researchers and companies.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="bg-[#0B1E3B] hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Discuss your project
          </button>
          <button
            type="button"
            onClick={onOpenAppointment}
            className="border border-slate-300 dark:border-slate-700 hover:border-[#0B1E3B] dark:hover:border-slate-400 text-[#0B1E3B] dark:text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Book a consultation
          </button>
        </div>
        <button type="button" onClick={onOpenEstimator} className="mt-5 text-sm font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4">
          Estimate how long your project will take
        </button>
      </div>

      {/* Published work: books on one side, the open journal call below */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl bg-[#0B1E3B] p-6 sm:p-8 text-white">
          <div className="flex gap-6 items-center">
            <button
              type="button"
              onClick={() => onNavigate("publication")}
              aria-label="See our books"
              className="relative shrink-0 w-[150px] h-[212px] overflow-hidden rounded-md shadow-xl"
            >
              <span aria-hidden="true" className="absolute top-0 left-0 w-[384px] origin-top-left scale-[0.39] text-left pointer-events-none" inert>
                <BookCoverVisual bookId="book-rgpv-chemistry" size="lg" />
              </span>
            </button>
            <div>
              <h2 className="text-xl font-bold">Books we publish</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">University textbooks and solved question papers, from manuscript to print.</p>
              <button type="button" onClick={() => onNavigate("publication")} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-white">
                See the books <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/15">
            <h2 className="text-lg font-bold">PJSEI journal: call for papers</h2>
            <p className="mt-1 text-sm text-slate-300">Submissions are open for Volume 1, Issue 1.</p>
            <button type="button" onClick={() => onNavigate("pjsei-journal")} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-white">
              Submit a paper <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div className="border-y border-slate-200 dark:border-slate-800">
      <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6">
        {COMPANY_INFO.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-snug text-slate-600 dark:text-slate-400">{stat.label}</dt>
            <dd className="text-3xl font-bold tabular-nums text-[#0B1E3B] dark:text-white">{stat.count}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
