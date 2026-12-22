import React from "react";
import { HeroSection } from "../components/HeroSection";
import { DivisionsOverview } from "../components/DivisionsOverview";
import type { PageProps } from "./types";

/** Separate page file: / (landing) */
const HomePage: React.FC<PageProps> = (p) => (
  <div className="page-enter">
    <HeroSection darkMode={p.darkMode} onNavigate={p.onNavigate} onOpenEstimator={p.onOpenEstimator} />
    <DivisionsOverview darkMode={p.darkMode} onNavigate={p.onNavigate} />
  </div>
);

export default HomePage;
