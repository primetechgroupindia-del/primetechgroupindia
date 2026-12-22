import React from "react";
import { DivisionPublication } from "../components/DivisionPublication";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /publication */
const PublicationPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="publication" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <DivisionPublication
      darkMode={p.darkMode}
      onRequestPublicationService={(service) => p.onRequestService(service)}
      onOpenSubmitModal={p.onOpenSubmitModal}
      onOpenAuthorPortal={p.onOpenAuthorPortal}
    />
  </PageShell>
);

export default PublicationPage;
