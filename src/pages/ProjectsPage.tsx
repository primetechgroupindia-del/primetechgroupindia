import React from "react";
import { DivisionProjects } from "../components/DivisionProjects";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /projects */
const ProjectsPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="projects" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <DivisionProjects darkMode={p.darkMode} onRequestProject={p.onRequestProject} />
  </PageShell>
);

export default ProjectsPage;
