import React from "react";
import { ContactSection } from "../components/ContactSection";
import { PageShell } from "./PageShell";
import type { PageProps } from "./types";

/** Separate page file: /contact */
const ContactPage: React.FC<PageProps> = (p) => (
  <PageShell pageId="contact" darkMode={p.darkMode} onNavigate={p.onNavigate}>
    <ContactSection key={p.contactPrefillService} darkMode={p.darkMode} prefillService={p.contactPrefillService} />
  </PageShell>
);

export default ContactPage;
