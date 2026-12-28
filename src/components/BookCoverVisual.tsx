import React, { useState } from "react";
import {
  Sparkles,
  BookOpen,
  Award,
  CheckCircle2,
  Atom,
  Magnet,
  Layers,
  Cpu,
  GraduationCap,
  FlaskConical,
  Beaker,
  ShieldCheck,
  Zap,
  Leaf,
  Sun,
  Sprout,
  RefreshCw,
  IndianRupee,
  Mail,
  Globe,
  MapPin,
  Check,
} from "lucide-react";

interface BookCoverVisualProps {
  bookId: string;
  size?: "sm" | "md" | "lg";
  /** just the front cover, without the front/back switch */
  coverOnly?: boolean;
}

export const BookCoverVisual: React.FC<BookCoverVisualProps> = ({
  bookId,
  size = "lg",
  coverOnly = false,
}) => {
  const [activeSide, setActiveSide] = useState<"front" | "back">("front");

  if (bookId === "book-mumbai-agriculture-economics") {
    // Book: Indian Agriculture Economics - Asst. Prof. Dipika Mayur Kabadi
    return (
      <div className="space-y-3">
        {!coverOnly && (
        <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setActiveSide("front")}
            className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition ${
              activeSide === "front"
                ? "bg-[#0B1E3B] text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>Front Cover</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSide("back")}
            className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition ${
              activeSide === "back"
                ? "bg-[#0B1E3B] text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
            <span>Back Cover (About & Bio)</span>
          </button>
        </div>
        )}

        {activeSide === "front" ? (
          /* ================= FRONT COVER ================= */
          <div className="w-full max-w-md mx-auto aspect-[1/1.42] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#0e3b24] via-[#14532d] to-[#052e16] border-4 border-emerald-400/50 text-white relative flex flex-col justify-between p-4 sm:p-5 select-none font-sans">
            {/* Top Syllabus Banner */}
            <div className="z-10 space-y-1.5">
              <div className="bg-[#052e16]/90 border border-emerald-400/60 py-1 px-3 rounded-md text-center shadow-md">
                <span className="text-[9px] sm:text-[10px] font-black text-emerald-200 uppercase tracking-wider block">
                  AS PER SYLLABUS UNIVERSITY OF MUMBAI
                </span>
              </div>

              <div className="flex items-center justify-between">
                {/* NEP 2020 Badge */}
                <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[9px] sm:text-[10px] px-2.5 py-1 rounded-md shadow-md border border-amber-300 uppercase flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-slate-950" />
                  <span>AS PER NEP 2020</span>
                </div>

                {/* Degree & Semester */}
                <div className="bg-emerald-950/90 border border-emerald-300/40 text-emerald-200 font-extrabold text-[9px] sm:text-[10px] px-2.5 py-1 rounded-md">
                  T.Y.B.A. ECONOMICS SEMESTER-V
                </div>
              </div>
            </div>

            {/* Main Book Title */}
            <div className="z-10 text-center my-1 space-y-1">
              <div className="bg-white/95 text-slate-950 py-2.5 px-3 rounded-xl shadow-xl border-2 border-emerald-400">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-[#052e16] leading-tight">
                  INDIAN AGRICULTURE ECONOMICS
                </h1>
                <div className="text-sm sm:text-base font-black text-emerald-800 mt-0.5 tracking-wide">
                  भारतीय कृषी अर्थशास्त्र
                </div>
              </div>
            </div>

            {/* Agricultural Landscape Illustration Artwork */}
            <div className="relative my-1 rounded-xl overflow-hidden bg-gradient-to-b from-sky-400 via-emerald-400 to-emerald-700 p-2 shadow-inner border border-emerald-300/40 z-10">
              {/* Sun & Sky */}
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-1 bg-white/70 backdrop-blur-xs px-2 py-0.5 rounded-full text-[8px] font-bold text-emerald-900">
                  <Leaf className="w-3 h-3 text-emerald-700" />
                  <span>Sustainable Agronomy</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 shadow-md flex items-center justify-center animate-pulse">
                  <Sun className="w-5 h-5 text-amber-900/60" />
                </div>
              </div>

              {/* Terraced Fields / Valley SVG */}
              <svg viewBox="0 0 400 120" className="w-full h-20 sm:h-24 my-1">
                <defs>
                  <linearGradient id="hill1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#15803d" />
                    <stop offset="100%" stopColor="#166534" />
                  </linearGradient>
                  <linearGradient id="hill2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#15803d" />
                  </linearGradient>
                  <linearGradient id="river" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                </defs>
                {/* Background Hills */}
                <path d="M0,80 Q100,30 200,60 T400,40 L400,120 L0,120 Z" fill="#14532d" opacity="0.7" />
                {/* Midground Terraces */}
                <path d="M0,90 Q120,50 240,75 T400,60 L400,120 L0,120 Z" fill="url(#hill1)" />
                {/* Winding River */}
                <path d="M120,120 Q160,85 200,80 Q240,75 280,60 L300,60 Q250,80 210,90 Q160,105 140,120 Z" fill="url(#river)" />
                {/* Foreground Terrace Lines */}
                <path d="M0,100 Q150,80 300,95 T400,85 L400,120 L0,120 Z" fill="url(#hill2)" />
                {/* Rice terrace lines */}
                <path d="M30,95 Q100,88 170,96" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.8" />
                <path d="M10,108 Q120,100 240,106" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.8" />
                {/* Wheat / Crop Stalks */}
                <g transform="translate(350, 60)">
                  <path d="M0,50 Q-5,25 0,0" stroke="#fef08a" strokeWidth="2" fill="none" />
                  <ellipse cx="-4" cy="15" rx="3" ry="6" fill="#facc15" transform="rotate(-20 -4 15)" />
                  <ellipse cx="4" cy="20" rx="3" ry="6" fill="#facc15" transform="rotate(20 4 20)" />
                  <ellipse cx="-4" cy="30" rx="3" ry="6" fill="#facc15" transform="rotate(-20 -4 30)" />
                  <ellipse cx="4" cy="35" rx="3" ry="6" fill="#facc15" transform="rotate(20 4 35)" />
                </g>
              </svg>

              <div className="flex justify-between items-center text-[8px] font-extrabold text-emerald-950 bg-white/85 px-2 py-0.5 rounded">
                <span>🌾 Farm Production & Markets</span>
                <span>📊 Agricultural Policy & Pricing</span>
                <span>🌱 Rural Development</span>
              </div>
            </div>

            {/* Author Block & Prime Tech Publication Emblem */}
            <div className="grid grid-cols-12 gap-2 items-center z-10 pt-1 border-t border-emerald-500/40">
              {/* Author Details Box */}
              <div className="col-span-8 bg-slate-950/90 border border-emerald-400/40 rounded-xl p-2.5 space-y-0.5">
                <div className="text-[8px] font-black uppercase text-amber-400 tracking-wider">
                  AUTHOR
                </div>
                <div className="text-[10px] sm:text-[11px] font-black text-white leading-snug">
                  ASST. PROF. DIPIKA MAYUR KABADI
                </div>
                <div className="text-[8px] font-bold text-emerald-300 leading-tight">
                  DEPARTMENT OF ECONOMICS
                </div>
                <div className="text-[7px] font-medium text-slate-300 leading-tight">
                  UTKARSH COLLEGE OF ARTS, COMMERCE AND SCIENCE (IT)
                </div>
                <div className="text-[6.5px] text-slate-400">
                  VASIND, TAL- SHAHAPUR, DIST- THANE
                </div>
              </div>

              {/* Official Prime Tech Publication Golden Seal */}
              <div className="col-span-4 flex flex-col items-center justify-center">
                <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-white text-slate-900 p-1 shadow-lg border-2 border-amber-400 flex flex-col items-center justify-center text-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-emerald-700 mb-0.5" />
                  <div className="text-[6px] font-black tracking-tight leading-none text-slate-950">
                    PRIME TECH
                  </div>
                  <div className="text-[5px] font-bold text-slate-700 leading-none">
                    PUBLICATION
                  </div>
                  <div className="text-[4px] font-extrabold text-emerald-800 uppercase tracking-tighter mt-0.5">
                    INFORM • INNOVATE
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================= BACK COVER ================= */
          <div className="w-full max-w-md mx-auto aspect-[1/1.42] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#0a2e19] via-[#0f3c22] to-[#061d10] border-4 border-emerald-400/50 text-white relative flex flex-col justify-between p-3.5 sm:p-4 select-none font-sans text-xs">
            {/* Slogan Banner */}
            <div className="z-10 bg-gradient-to-r from-emerald-800 via-green-700 to-emerald-800 py-1.5 px-3 rounded-lg border border-emerald-300/40 text-center shadow-md flex items-center justify-center space-x-2">
              <Leaf className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-black text-white tracking-wide uppercase">
                "Better Agriculture for a Brighter Future"
              </span>
              <Leaf className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
            </div>

            {/* Split Content: About the Book & About the Author */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-1.5 z-10 flex-1 overflow-hidden">
              {/* Left Column: About the Book */}
              <div className="bg-slate-950/85 border border-emerald-500/30 rounded-xl p-2.5 flex flex-col justify-between space-y-1.5">
                <div>
                  <div className="text-[9px] font-black uppercase text-amber-300 tracking-wider border-b border-emerald-800 pb-0.5 mb-1 flex items-center space-x-1">
                    <BookOpen className="w-3 h-3 text-amber-400" />
                    <span>ABOUT THE BOOK</span>
                  </div>
                  <p className="text-[7.5px] sm:text-[8px] text-slate-300 leading-relaxed">
                    Indian Agriculture Economics provides a comprehensive overview of the structure, function and contemporary issues of the agricultural sector in India. The book aims to equip students with a clear understanding of economic principles as applied to agriculture.
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-1 pt-1 border-t border-slate-800">
                  <div className="text-[8px] font-black uppercase text-emerald-400">
                    KEY FEATURES:
                  </div>
                  <ul className="text-[7px] text-slate-300 space-y-0.5 leading-tight">
                    <li className="flex items-start space-x-1">
                      <span className="text-amber-400 font-bold">✔</span>
                      <span>Fundamental & advanced concepts</span>
                    </li>
                    <li className="flex items-start space-x-1">
                      <span className="text-amber-400 font-bold">✔</span>
                      <span>Real-life examples & case studies</span>
                    </li>
                    <li className="flex items-start space-x-1">
                      <span className="text-amber-400 font-bold">✔</span>
                      <span>For students, teachers & researchers</span>
                    </li>
                    <li className="flex items-start space-x-1">
                      <span className="text-amber-400 font-bold">✔</span>
                      <span>Simple language & clear explanation</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: About the Author */}
              <div className="bg-slate-950/85 border border-emerald-500/30 rounded-xl p-2.5 flex flex-col justify-between space-y-1.5">
                <div>
                  <div className="text-[9px] font-black uppercase text-amber-300 tracking-wider border-b border-emerald-800 pb-0.5 mb-1 flex items-center space-x-1">
                    <GraduationCap className="w-3 h-3 text-amber-400" />
                    <span>ABOUT THE AUTHOR</span>
                  </div>

                  <div className="font-black text-white text-[9px] sm:text-[10px] leading-tight">
                    PROF. DIPIKA MAYUR KABADI
                  </div>
                  <div className="text-[7.5px] font-bold text-amber-400 mt-0.5">
                    M.A (ECONOMICS), B.ED, DSM
                  </div>
                  <div className="text-[7px] text-emerald-300 mt-0.5 leading-tight">
                    Department of Economics, Utkarsh College of Arts, Commerce and Science (IT) Vasind
                  </div>
                </div>

                <div className="pt-1 border-t border-slate-800">
                  <p className="text-[7px] sm:text-[7.5px] text-slate-300 leading-relaxed italic">
                    "Prof. Dipika Mayur Kabadi is a dedicated academician with a strong interest in economic development, rural economy and agricultural policy. She has been actively involved in teaching and research, and is committed to promoting knowledge and practical solutions for a sustainable agricultural future."
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Publisher & Price Bar */}
            <div className="z-10 bg-slate-950 border border-emerald-500/40 rounded-xl p-2 flex items-center justify-between gap-2">
              {/* Publisher Identity */}
              <div className="space-y-0.5">
                <div className="text-[8px] font-black text-white tracking-wide">
                  PRIME TECH PUBLICATION
                </div>
                <div className="text-[6.5px] font-bold text-emerald-400 uppercase tracking-wider">
                  INFORM | INNOVATE | INSPIRE
                </div>
                <div className="text-[6px] text-slate-400">
                  www.primetechgroup.co.in • Mumbai, Maharashtra, India
                </div>
              </div>

              {/* Price & Barcode */}
              <div className="bg-white text-slate-950 px-2 py-1 rounded-md text-right flex flex-col items-center justify-center border border-slate-300 flex-shrink-0">
                <div className="text-[9px] font-black text-slate-950">
                  PRICE : ₹250
                </div>
                {/* Barcode Lines Illustration */}
                <div className="flex items-center space-x-0.5 mt-0.5 h-4">
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2].map((w, i) => (
                    <div
                      key={i}
                      className="bg-slate-950 h-full"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <span className="text-[5px] font-mono text-slate-600 mt-0.5">
                  978-93-94812-45-2
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (bookId === "book-rgpv-chemistry") {
    // Book 2: Engineering Chemistry - RGPV University - N. S. Patidar
    return (
      <div className="w-full max-w-md mx-auto aspect-[1/1.42] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#0b172a] via-[#0f2744] to-[#040d1a] border-4 border-amber-500/40 text-white relative flex flex-col justify-between p-4 sm:p-5 select-none font-sans">
        {/* Top Header Corner Badges */}
        <div className="flex justify-between items-start z-10">
          {/* Top Left Ribbon: Previous Years Solved Questions */}
          <div className="bg-amber-400 text-slate-950 font-black text-[9px] sm:text-[10px] px-2.5 py-1.5 rounded-b-md shadow-md border-b-2 border-amber-600 uppercase text-center leading-tight tracking-wider">
            <span className="text-[8px] font-bold block text-slate-800">PREVIOUS YEARS</span>
            <span className="text-red-700 font-extrabold text-[11px] block">SOLVED</span>
            <span className="text-[8px] block">QUESTIONS BOOK</span>
          </div>

          {/* Center RGPV University Header */}
          <div className="text-center flex-1 px-2 pt-1">
            <div className="flex items-center justify-center space-x-1 text-amber-400 text-[10px]">
              <span>★</span>
              <span className="text-xs">✦</span>
              <span>★</span>
            </div>
            <div className="text-xs sm:text-sm font-black tracking-wider text-amber-300 uppercase">
              RGPV UNIVERSITY
            </div>
            <div className="text-[10px] sm:text-xs font-bold tracking-widest text-slate-200 uppercase">
              EXAMINATIONS
            </div>
          </div>

          {/* Top Right Golden Rosette: Gateway to Success */}
          <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 p-1 shadow-lg flex items-center justify-center text-center">
            <div className="w-full h-full rounded-full bg-white text-slate-900 flex flex-col items-center justify-center p-0.5 border border-amber-500">
              <span className="text-[6px] sm:text-[7px] font-bold uppercase text-slate-700 leading-tight">GATEWAY TO</span>
              <span className="text-[7px] sm:text-[8px] font-black uppercase text-red-600 leading-none">SUCCESS IN</span>
              <span className="text-[6px] sm:text-[7px] font-extrabold uppercase text-slate-900 leading-tight">ENGINEERING</span>
            </div>
          </div>
        </div>

        {/* Main Title White Banner */}
        <div className="relative my-2 z-10">
          <div className="bg-white text-slate-950 py-2.5 px-3 rounded-lg shadow-xl text-center border-y-2 border-slate-300 transform -rotate-0.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#0f2744]">
              Engineering Chemistry
            </h1>
          </div>

          {/* B.Tech 1st Year Badge */}
          <div className="flex justify-center -mt-2">
            <span className="bg-gradient-to-r from-red-800 to-rose-700 text-white font-extrabold text-xs sm:text-sm px-6 py-1 rounded-full shadow-md border border-rose-400">
              B.Tech 1<sup>st</sup> Year
            </span>
          </div>
        </div>

        {/* Feature Checkmarks Strip */}
        <div className="grid grid-cols-2 gap-1.5 bg-slate-900/80 border border-slate-700/80 rounded-lg p-2 text-[9px] sm:text-[10px] z-10">
          <div className="flex items-center space-x-1 text-amber-300 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span>Chapterwise Solved Questions</span>
          </div>
          <div className="flex items-center space-x-1 text-amber-300 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span>University Exam Questions</span>
          </div>
          <div className="flex items-center space-x-1 text-amber-300 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span>Detailed Step-by-Step Solutions</span>
          </div>
          <div className="flex items-center space-x-1 text-amber-300 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span>All Latest Syllabus Covered</span>
          </div>
        </div>

        {/* Sub-Banner */}
        <div className="text-center my-1 z-10">
          <div className="text-amber-400 font-black text-xs sm:text-sm tracking-wide uppercase">
            FOR RGPV UNIVERSITY EXAMINATIONS
          </div>
          <div className="text-[8px] sm:text-[9px] text-slate-300">
            Strictly as per Latest Syllabus and Scheme • RGPV Question Papers with Solutions
          </div>
          <div className="mt-1 inline-block bg-amber-400/20 border border-amber-400/50 px-2.5 py-0.5 rounded text-[10px] font-extrabold text-amber-300">
            Author: Prof. N. S. Patidar (M.Sc. Chemistry)
          </div>
        </div>

        {/* Visual Chemistry Lab Flasks & Elements Graphic Area */}
        <div className="relative py-2 px-3 rounded-xl bg-gradient-to-r from-blue-950/60 via-slate-900/80 to-blue-950/60 border border-blue-500/30 overflow-hidden flex items-center justify-between z-10">
          {/* Chemical Molecular Schematic */}
          <div className="opacity-80 text-[8px] space-y-1 font-mono text-cyan-300">
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
              <span>H₂O / EDTA</span>
            </div>
            <div className="text-[7px] text-slate-400">Ca²⁺ / Mg²⁺ Chelation</div>
            <div className="text-[7px] text-slate-400">Beer-Lambert UV/IR</div>
          </div>

          {/* Center Flasks Icon Representation */}
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-blue-600/30 border border-blue-400 text-blue-300">
              <FlaskConical className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div className="p-2 rounded-lg bg-purple-600/30 border border-purple-400 text-purple-300">
              <Beaker className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
          </div>

          {/* Exam Oriented Badge */}
          <div className="bg-white text-slate-900 px-2 py-1.5 rounded-lg shadow-md text-center border border-amber-400">
            <div className="text-[8px] font-black uppercase text-red-700">EXAM</div>
            <div className="text-[9px] font-black uppercase text-slate-950">ORIENTED</div>
            <div className="text-[7px] font-bold uppercase text-slate-700">APPROACH</div>
          </div>
        </div>

        {/* Highlights List & Prime Tech Publication Seal */}
        <div className="flex items-center justify-between gap-2 mt-1 z-10">
          {/* Highlights Box */}
          <div className="flex-1 bg-slate-950/90 border border-amber-500/40 rounded-lg p-2 text-[8px] sm:text-[9px] space-y-0.5">
            <div className="text-amber-400 font-extrabold uppercase text-[9px]">HIGHLIGHTS</div>
            <div className="text-slate-300">● Solved University Question Papers</div>
            <div className="text-slate-300">● Model Question Papers with Solutions</div>
            <div className="text-slate-300">● Unitwise & Topicwise Arrangement</div>
            <div className="text-slate-300">● Easy to Understand Answers</div>
          </div>

          {/* Official Prime Tech Publication Seal */}
          <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-white text-slate-900 p-1 shadow-lg border-2 border-amber-400 flex flex-col items-center justify-center text-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-slate-900 mb-0.5" />
            <div className="text-[6px] font-black tracking-tight leading-none text-slate-950">
              PRIME TECH
            </div>
            <div className="text-[5px] font-bold text-slate-700 leading-none">
              PUBLICATION
            </div>
            <div className="text-[4px] font-semibold text-emerald-800 uppercase tracking-tighter mt-0.5">
              INFORM • INNOVATE
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-2 pt-1 border-t border-slate-700 flex justify-around text-[8px] sm:text-[9px] font-black tracking-wider uppercase text-slate-300 z-10">
          <span>🧠 LEARN SMART</span>
          <span>|</span>
          <span>🎯 SCORE HIGH</span>
          <span>|</span>
          <span>📈 BUILD BRIGHT FUTURE</span>
        </div>
      </div>
    );
  }

  // Book 1: Basic Science (Physics & Chemistry) - MSBTE K Scheme
  return (
    <div className="w-full max-w-md mx-auto aspect-[1/1.42] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#0b2447] via-[#19376d] to-[#0b2447] border-4 border-blue-400/40 text-white relative flex flex-col justify-between p-4 sm:p-5 select-none font-sans">
      {/* Top Scheme Banner */}
      <div className="flex justify-between items-center z-10 border-b border-blue-400/30 pb-2">
        <div className="bg-slate-900/90 border border-blue-400/40 px-2.5 py-1 rounded text-[9px] sm:text-[10px] font-extrabold text-blue-200 tracking-wide uppercase">
          AS PER MSBTE K SCHEME SYLLABUS
        </div>

        <div className="flex items-center space-x-1 text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded border border-amber-400/40 text-[8px] font-bold">
          <BookOpen className="w-3 h-3 text-amber-400" />
          <span>MSBTE K SCHEME</span>
        </div>
      </div>

      {/* Main Title Section */}
      <div className="text-center my-1 z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-md">
          BASIC SCIENCE
        </h1>
        <div className="text-sm sm:text-base font-extrabold tracking-widest text-cyan-300 uppercase mt-0.5">
          PHYSICS & CHEMISTRY
        </div>
        <div className="text-[9px] sm:text-[10px] font-semibold text-slate-200 mt-1 uppercase tracking-wide">
          FIRST YEAR DIPLOMA ENGINEERING AND TECHNOLOGY • SEM-I
        </div>

        {/* Foundation Ribbon */}
        <div className="mt-2 inline-block bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-700 text-white font-extrabold text-[10px] sm:text-xs px-4 py-1 rounded shadow-md border border-blue-300">
          A FOUNDATION FOR ENGINEERING EXCELLENCE
        </div>
      </div>

      {/* Central Content: Authors List + Hexagonal Thumbnails */}
      <div className="grid grid-cols-12 gap-2 items-center my-1 z-10">
        {/* Authors Details */}
        <div className="col-span-7 bg-slate-950/85 border border-blue-400/30 rounded-xl p-2.5 space-y-1 text-[8px] sm:text-[9px]">
          <div className="text-[9px] sm:text-[10px] font-black uppercase text-amber-400 tracking-wider mb-1 border-b border-slate-800 pb-0.5">
            AUTHORS
          </div>

          <div>
            <div className="font-black text-white text-[9px] sm:text-[10px]">MR. ROSHAN ARUN RAUT</div>
            <div className="text-slate-300 text-[7px] sm:text-[8px]">Asst. Professor, Atma Malik Institute of Tech & Research</div>
          </div>

          <div>
            <div className="font-black text-white text-[9px] sm:text-[10px]">MR. PRASHANT ARUN RAUT</div>
            <div className="text-slate-300 text-[7px] sm:text-[8px]">Asst. Professor, Atma Malik Institute of Tech & Research</div>
          </div>

          <div>
            <div className="font-black text-white text-[9px] sm:text-[10px]">MS. NEHA PRAKASH SASE</div>
            <div className="text-slate-300 text-[7px] sm:text-[8px]">Asst. Professor, Atma Malik Institute of Tech & Research</div>
          </div>

          <div>
            <div className="font-black text-white text-[9px] sm:text-[10px]">MS. SIMA KAMALAKAR TIWARE</div>
            <div className="text-slate-300 text-[7px] sm:text-[8px]">Asst. Professor, Atma Malik Institute of Tech & Research</div>
          </div>
        </div>

        {/* Science Visual Hexagonal Thumbnails */}
        <div className="col-span-5 grid grid-cols-2 gap-1.5">
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-lg p-1.5 flex flex-col items-center justify-center text-center">
            <Atom className="w-4 h-4 text-cyan-400" />
            <span className="text-[7px] font-bold text-slate-200 mt-0.5">Atomic Orbitals</span>
          </div>

          <div className="bg-slate-900/90 border border-blue-500/40 rounded-lg p-1.5 flex flex-col items-center justify-center text-center">
            <Magnet className="w-4 h-4 text-rose-400" />
            <span className="text-[7px] font-bold text-slate-200 mt-0.5">Magnetism</span>
          </div>

          <div className="bg-slate-900/90 border border-emerald-500/40 rounded-lg p-1.5 flex flex-col items-center justify-center text-center">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="text-[7px] font-bold text-slate-200 mt-0.5">P-N Junction</span>
          </div>

          <div className="bg-slate-900/90 border border-amber-500/40 rounded-lg p-1.5 flex flex-col items-center justify-center text-center">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-[7px] font-bold text-slate-200 mt-0.5">Fiber Optics</span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Pillars & Publisher Emblem */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-blue-400/30 z-10">
        {/* Three Core Pillars */}
        <div className="flex-1 flex justify-around text-center text-[7px] sm:text-[8px] font-black uppercase text-blue-200">
          <div className="flex flex-col items-center">
            <BookOpen className="w-3 h-3 text-cyan-300 mb-0.5" />
            <span>CONCEPTUAL CLARITY</span>
          </div>
          <div className="flex flex-col items-center">
            <FlaskConical className="w-3 h-3 text-emerald-300 mb-0.5" />
            <span>PRACTICAL APPLICATIONS</span>
          </div>
          <div className="flex flex-col items-center">
            <GraduationCap className="w-3 h-3 text-amber-300 mb-0.5" />
            <span>CAREER FOCUSED</span>
          </div>
        </div>

        {/* Official Prime Tech Publication Golden Seal */}
        <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-white text-slate-900 p-1 shadow-lg border-2 border-amber-400 flex flex-col items-center justify-center text-center flex-shrink-0">
          <BookOpen className="w-4 h-4 text-slate-900 mb-0.5" />
          <div className="text-[6px] font-black tracking-tight leading-none text-slate-950">
            PRIME TECH
          </div>
          <div className="text-[5px] font-bold text-slate-700 leading-none">
            PUBLICATION
          </div>
          <div className="text-[4px] font-semibold text-emerald-800 uppercase tracking-tighter mt-0.5">
            INFORM • INNOVATE
          </div>
        </div>
      </div>
    </div>
  );
};

