import React from "react";
import { DivisionPatent } from "../components/DivisionPatent";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /patents */
const PatentsPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="patents" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <DivisionPatent
      darkMode={p.darkMode}
      onRequestPatentService={(title) => p.onRequestService(`Patent Service: ${title}`)}
      openEstimator={p.onOpenEstimator}
    />
  </PageShell>
);

export default PatentsPage;
