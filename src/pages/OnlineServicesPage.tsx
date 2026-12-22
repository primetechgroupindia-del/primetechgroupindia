import React from "react";
import { DivisionOnlineServices } from "../components/DivisionOnlineServices";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /online-services */
const OnlineServicesPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="online-services" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <DivisionOnlineServices darkMode={p.darkMode} onRequestService={(srv) => p.onRequestService(`Online Service: ${srv}`)} />
  </PageShell>
);

export default OnlineServicesPage;
