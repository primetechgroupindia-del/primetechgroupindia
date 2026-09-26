import React from "react";

interface PrimeTechLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | number;
  className?: string;
  showText?: boolean;
  variant?: "full" | "badge" | "mark";
}

export const PrimeTechLogo: React.FC<PrimeTechLogoProps> = ({
  size = "md",
  className = "",
  showText = false,
  variant = "full",
}) => {
  // Resolve size to pixel dimensions
  let pixelSize = 48;
  if (typeof size === "number") {
    pixelSize = size;
  } else {
    switch (size) {
      case "xs":
        pixelSize = 28;
        break;
      case "sm":
        pixelSize = 36;
        break;
      case "md":
        pixelSize = 48;
        break;
      case "lg":
        pixelSize = 64;
        break;
      case "xl":
        pixelSize = 100;
        break;
      case "2xl":
        pixelSize = 180;
        break;
      case "3xl":
        pixelSize = 280;
        break;
      default:
        pixelSize = 48;
    }
  }

  // SVG Unique IDs to prevent collision
  const uid = React.useId().replace(/:/g, "_");

  return (
    <div
      className={`inline-flex items-center space-x-3 select-none ${className}`}
      style={{ display: "inline-flex" }}
    >
      <svg
        width={pixelSize}
        height={pixelSize}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 drop-shadow-md"
        role="img"
        aria-label="Prime Tech Group Official Logo"
      >
        <defs>
          {/* Metallic Gold Gradients */}
          <linearGradient id={`goldGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="25%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="75%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          <linearGradient id={`goldGradLight_${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDF0CD" />
            <stop offset="30%" stopColor="#E5A93C" />
            <stop offset="70%" stopColor="#FFF1B8" />
            <stop offset="100%" stopColor="#B87314" />
          </linearGradient>

          {/* Deep Royal Navy Gradients */}
          <linearGradient id={`navyGrad_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F284E" />
            <stop offset="50%" stopColor="#0B1E3B" />
            <stop offset="100%" stopColor="#061224" />
          </linearGradient>

          <linearGradient id={`navyGradPT_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="35%" stopColor="#0369A1" />
            <stop offset="70%" stopColor="#072A5C" />
            <stop offset="100%" stopColor="#031530" />
          </linearGradient>

          {/* Cyan/Tech Gradient */}
          <linearGradient id={`cyanTech_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          {/* Gold Orbit Swoosh Gradient */}
          <linearGradient id={`swooshGrad_${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="40%" stopColor="#E5A93C" />
            <stop offset="70%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Drop Shadows */}
          <filter id={`shadow_${uid}`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.35" />
          </filter>

          {/* Text Curved Paths */}
          {/* Top Arc for PRIME TECH GROUP */}
          <path
            id={`topArc_${uid}`}
            d="M 68 250 A 182 182 0 0 1 432 250"
            fill="none"
          />

          {/* Bottom Arc for KNOWLEDGE • RESEARCH • EXCELLENCE */}
          <path
            id={`bottomArc_${uid}`}
            d="M 432 250 A 182 182 0 0 1 68 250"
            fill="none"
          />
        </defs>

        {/* 1. Outer Ring Base (Deep Navy Blue) */}
        <circle cx="250" cy="250" r="240" fill={`url(#navyGrad_${uid})`} />

        {/* 2. Outer Gold Ring Edge */}
        <circle
          cx="250"
          cy="250"
          r="238"
          stroke={`url(#goldGradLight_${uid})`}
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="250"
          cy="250"
          r="228"
          stroke={`url(#goldGrad_${uid})`}
          strokeWidth="2"
          fill="none"
        />

        {/* 3. Inner Gold Ring Border for Text Zone */}
        <circle
          cx="250"
          cy="250"
          r="164"
          stroke={`url(#goldGrad_${uid})`}
          strokeWidth="3.5"
          fill="none"
        />

        {/* 4. Left & Right Gold 5-point Stars on Navy Ring */}
        {/* Left Star */}
        <path
          d="M 48 240 L 52 248 L 61 249 L 54 255 L 56 264 L 48 259 L 40 264 L 42 255 L 35 249 L 44 248 Z"
          fill={`url(#goldGradLight_${uid})`}
        />
        {/* Right Star */}
        <path
          d="M 452 240 L 456 248 L 465 249 L 458 255 L 460 264 L 452 259 L 444 264 L 446 255 L 439 249 L 448 248 Z"
          fill={`url(#goldGradLight_${uid})`}
        />

        {/* 5. Top Curved Text: PRIME TECH GROUP */}
        <text
          fill={`url(#goldGradLight_${uid})`}
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="4"
        >
          <textPath
            href={`#topArc_${uid}`}
            startOffset="50%"
            textAnchor="middle"
          >
            PRIME TECH GROUP
          </textPath>
        </text>

        {/* 6. Bottom Curved Text: KNOWLEDGE • RESEARCH • EXCELLENCE */}
        <text
          fill={`url(#goldGradLight_${uid})`}
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="3"
        >
          <textPath
            href={`#bottomArc_${uid}`}
            startOffset="50%"
            textAnchor="middle"
          >
            KNOWLEDGE • RESEARCH • EXCELLENCE
          </textPath>
        </text>

        {/* 7. Center Disc (Crisp Ivory/Off-White Background) */}
        <circle cx="250" cy="250" r="162" fill="#FFFFFF" />
        <circle
          cx="250"
          cy="250"
          r="160"
          stroke={`url(#goldGradLight_${uid})`}
          strokeWidth="3"
          fill="#FDFDFE"
        />

        {/* 8. DIGITAL TECH PIXELS (Upper Left of P) */}
        <g id="digital-pixels">
          <rect x="165" y="88" width="13" height="13" fill="#0284C7" rx="1.5" />
          <rect x="180" y="88" width="13" height="13" fill="#0369A1" rx="1.5" />
          <rect x="195" y="88" width="13" height="13" fill="#F59E0B" rx="1.5" />
          <rect x="157" y="103" width="13" height="13" fill="#072A5C" rx="1.5" />
          <rect x="172" y="103" width="13" height="13" fill="#38BDF8" rx="1.5" />
          <rect x="187" y="103" width="13" height="13" fill={`url(#goldGrad_${uid})`} rx="1.5" />
          <rect x="165" y="118" width="13" height="13" fill="#0284C7" rx="1.5" />
          <rect x="180" y="118" width="13" height="13" fill="#072A5C" rx="1.5" />
          <rect x="195" y="118" width="13" height="13" fill="#F59E0B" rx="1.5" />
          <rect x="172" y="133" width="13" height="13" fill="#0369A1" rx="1.5" />
        </g>

        {/* 9. PCB ELECTRONIC CIRCUIT TRACES (Right of T) */}
        <g id="circuit-traces" stroke={`url(#navyGrad_${uid})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Trace 1 */}
          <path d="M 285 195 L 340 195 L 355 185 L 365 185" />
          <circle cx="368" cy="185" r="5" fill="#FFFFFF" stroke={`url(#goldGrad_${uid})`} strokeWidth="3.5" />

          {/* Trace 2 */}
          <path d="M 285 210 L 325 210 L 342 220 L 372 220" />
          <circle cx="376" cy="220" r="5" fill="#FFFFFF" stroke={`url(#goldGrad_${uid})`} strokeWidth="3.5" />

          {/* Trace 3 */}
          <path d="M 285 228 L 315 228 L 332 242 L 350 242" />
          <circle cx="354" cy="242" r="5" fill="#FFFFFF" stroke={`url(#goldGrad_${uid})`} strokeWidth="3.5" />
        </g>

        {/* 10. GOLD & CYAN ORBITING SWOOSH RING */}
        <path
          d="M 148 210 C 145 160, 240 105, 335 115 C 362 118, 368 132, 355 148 C 330 178, 235 220, 160 216 C 152 215, 148 212, 148 210 Z"
          fill={`url(#swooshGrad_${uid})`}
        />
        <path
          d="M 160 215 C 245 220, 335 178, 360 148 C 365 142, 358 130, 335 125 C 230 115, 140 175, 155 212 Z"
          fill="none"
          stroke={`url(#goldGradLight_${uid})`}
          strokeWidth="3"
        />

        {/* 11. CENTRAL 'PT' MONOGRAM */}
        <g id="pt-monogram">
          {/* Main 'P' Body with bevel shading */}
          <path
            d="M 205 102 L 278 102 C 308 102, 326 118, 326 148 C 326 178, 306 195, 276 195 L 246 195 L 246 250 L 205 250 Z"
            fill={`url(#navyGradPT_${uid})`}
          />
          {/* Inner P Counter */}
          <path
            d="M 246 130 L 274 130 C 288 130, 296 138, 296 148 C 296 158, 288 166, 274 166 L 246 166 Z"
            fill="#FFFFFF"
          />
          {/* P Highlight / Bevel line */}
          <path
            d="M 205 102 L 278 102 C 308 102, 326 118, 326 148 C 326 165, 318 178, 304 186 L 296 166 C 288 166, 282 162, 282 152 L 282 130 L 246 130 L 246 102 Z"
            fill="#0284C7"
            opacity="0.6"
          />
          {/* Gold Crown Accent on P */}
          <rect x="205" y="132" width="41" height="10" fill={`url(#goldGrad_${uid})`} />

          {/* Main 'T' Body */}
          <path
            d="M 246 195 L 315 195 L 315 218 L 290 218 L 290 250 L 265 250 L 265 218 L 246 218 Z"
            fill={`url(#navyGradPT_${uid})`}
          />
        </g>

        {/* 12. OPEN BOOK SPREAD BENEATH PT */}
        <g id="open-book-spread">
          {/* Book Shadow */}
          <path
            d="M 250 286 C 215 272, 140 274, 98 296 C 145 278, 220 280, 250 292 C 280 280, 355 278, 402 296 C 360 274, 285 272, 250 286 Z"
            fill="#071E3D"
          />
          {/* Left Main Page (Blue & Gold Trim) */}
          <path
            d="M 250 280 C 210 262, 140 265, 96 288 L 105 278 C 145 255, 215 252, 250 270 Z"
            fill={`url(#navyGradPT_${uid})`}
          />
          <path
            d="M 250 272 C 215 254, 148 257, 108 277 L 118 266 C 155 246, 218 244, 250 262 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 250 264 C 218 246, 155 248, 120 266 L 132 254 C 165 238, 222 236, 250 252 Z"
            fill="#FFFFFF"
            stroke={`url(#goldGradLight_${uid})`}
            strokeWidth="1.5"
          />

          {/* Right Main Page (Blue & Gold Trim) */}
          <path
            d="M 250 280 C 290 262, 360 265, 404 288 L 395 278 C 355 255, 285 252, 250 270 Z"
            fill={`url(#navyGradPT_${uid})`}
          />
          <path
            d="M 250 272 C 285 254, 352 257, 392 277 L 382 266 C 345 246, 282 244, 250 262 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 250 264 C 282 246, 345 248, 380 266 L 368 254 C 335 238, 278 236, 250 252 Z"
            fill="#FFFFFF"
            stroke={`url(#goldGradLight_${uid})`}
            strokeWidth="1.5"
          />

          {/* Center Spine Glow */}
          <polygon points="250,248 247,288 253,288" fill={`url(#goldGrad_${uid})`} />
        </g>

        {/* 13. "PRIME TECH" BLOCK TYPOGRAPHY IN CENTER DISC */}
        <g id="prime-tech-text">
          {/* Background Text Fill */}
          <text
            x="250"
            y="348"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="950"
            fontSize="46"
            letterSpacing="3"
            textAnchor="middle"
            fill={`url(#navyGradPT_${uid})`}
          >
            PRIME TECH
          </text>
          {/* Gold Accents on Text Edge */}
          <text
            x="250"
            y="348"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="950"
            fontSize="46"
            letterSpacing="3"
            textAnchor="middle"
            stroke={`url(#goldGradLight_${uid})`}
            strokeWidth="1"
            fill="none"
          >
            PRIME TECH
          </text>
        </g>

        {/* 14. Symmetrical Gold Divider Bars */}
        <line x1="110" y1="365" x2="190" y2="365" stroke={`url(#goldGrad_${uid})`} strokeWidth="3" strokeLinecap="round" />
        <line x1="110" y1="371" x2="190" y2="371" stroke={`url(#goldGrad_${uid})`} strokeWidth="1.5" strokeLinecap="round" />

        <line x1="310" y1="365" x2="390" y2="365" stroke={`url(#goldGrad_${uid})`} strokeWidth="3" strokeLinecap="round" />
        <line x1="310" y1="371" x2="390" y2="371" stroke={`url(#goldGrad_${uid})`} strokeWidth="1.5" strokeLinecap="round" />

        {/* 15. Tagline: INFORM • INNOVATE • INSPIRE */}
        <text
          x="250"
          y="392"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="16"
          letterSpacing="4"
          textAnchor="middle"
          fill="#0B2545"
        >
          INFORM <tspan fill={`url(#goldGrad_${uid})`}>•</tspan> INNOVATE <tspan fill={`url(#goldGrad_${uid})`}>•</tspan> INSPIRE
        </text>

        {/* 16. Lower Mini Book + Laurel Wreath in Gold */}
        <g id="lower-crest-emblem" transform="translate(0, 10)">
          {/* Center Mini Open Book */}
          <path
            d="M 250 422 C 242 418, 230 420, 224 425 L 224 440 C 230 435, 242 433, 250 437 C 258 433, 270 435, 276 440 L 276 425 C 270 420, 258 418, 250 422 Z"
            fill={`url(#navyGrad_${uid})`}
            stroke={`url(#goldGrad_${uid})`}
            strokeWidth="1.5"
          />
          <line x1="250" y1="422" x2="250" y2="437" stroke={`url(#goldGrad_${uid})`} strokeWidth="1.5" />

          {/* Left Laurel Leaves */}
          <path
            d="M 218 424 C 210 422, 202 426, 198 432 C 204 432, 212 430, 218 424 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 210 435 C 202 434, 194 440, 192 447 C 198 446, 205 442, 210 435 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 220 442 C 214 442, 206 448, 206 456 C 212 454, 218 448, 220 442 Z"
            fill={`url(#goldGrad_${uid})`}
          />

          {/* Right Laurel Leaves */}
          <path
            d="M 282 424 C 290 422, 298 426, 302 432 C 296 432, 288 430, 282 424 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 290 435 C 298 434, 306 440, 308 447 C 302 446, 295 442, 290 435 Z"
            fill={`url(#goldGrad_${uid})`}
          />
          <path
            d="M 280 442 C 286 442, 294 448, 294 456 C 288 454, 282 448, 280 442 Z"
            fill={`url(#goldGrad_${uid})`}
          />
        </g>
      </svg>

      {/* Optional Companion Text Label */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-black text-slate-900 dark:text-white tracking-tight leading-none text-base sm:text-lg">
            PRIME TECH GROUP
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 dark:text-amber-400 mt-0.5">
            Inform • Innovate • Inspire
          </span>
        </div>
      )}
    </div>
  );
};
