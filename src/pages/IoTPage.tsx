import React from "react";
import { DivisionIoT } from "../components/DivisionIoT";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /iot */
const IoTPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="iot" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <DivisionIoT darkMode={p.darkMode} onRequestQuote={(title) => p.onRequestService(`Prime IoT: ${title}`)} />
  </PageShell>
);

export default IoTPage;
