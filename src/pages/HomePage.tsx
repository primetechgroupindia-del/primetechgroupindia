import React from "react";
import { HeroSection } from "../components/HeroSection";
import { DivisionsOverview } from "../components/DivisionsOverview";
import type { PageProps } from "./types";

/** Separate page file: / (landing) */
const HomePage: React.FC<PageProps> = (p) => (
  <div className="page-enter">
    <HeroSection onNavigate={p.onNavigate} onOpenEstimator={p.onOpenEstimator} onOpenAppointment={p.onOpenAppointment} />
    <DivisionsOverview onNavigate={p.onNavigate} />
  </div>
);

export default HomePage;
