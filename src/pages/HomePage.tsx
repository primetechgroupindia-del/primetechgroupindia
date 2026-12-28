import React from "react";
import { HeroSection } from "../components/HeroSection";
import { BookShelf3D } from "../components/BookShelf3D";
import { DivisionsOverview } from "../components/DivisionsOverview";
import type { PageProps } from "./types";

/** Separate page file: / (landing) */
const HomePage: React.FC<PageProps> = (p) => (
  <div className="page-enter">
    <HeroSection onNavigate={p.onNavigate} onOpenAppointment={p.onOpenAppointment} onAsk={p.onAsk} />
    <DivisionsOverview onNavigate={p.onNavigate} onOpenEstimator={p.onOpenEstimator} />
    <BookShelf3D onNavigate={p.onNavigate} />
  </div>
);

export default HomePage;
