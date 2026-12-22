import React from "react";
import { JournalSection } from "../components/JournalSection";
import { PublicationShelf } from "../components/PublicationShelf";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /journal */
const JournalPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="pjsei-journal" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <PublicationShelf section="journals" darkMode={p.darkMode} />
    <PublicationShelf section="research-papers" darkMode={p.darkMode} />
    <JournalSection darkMode={p.darkMode} onRequestAssistance={(service) => p.onRequestService(service)} />
  </PageShell>
);

export default JournalPage;
