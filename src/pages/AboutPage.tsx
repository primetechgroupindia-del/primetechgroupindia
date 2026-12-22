import React from "react";
import { AboutSection } from "../components/AboutSection";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /about */
const AboutPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="about" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <AboutSection darkMode={p.darkMode} onNavigate={p.onNavigate} />
  </PageShell>
);

export default AboutPage;
