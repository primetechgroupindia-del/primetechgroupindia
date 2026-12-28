import React from "react";
import { COMPANY_INFO } from "../data/companyData";
import type { PageProps } from "./types";

/** /privacy – describes only what this website really does. */
const PrivacyPage: React.FC<PageProps> = () => (
  <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0B1E3B] dark:[&_h2]:text-white">
    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1E3B] dark:text-white">Privacy</h1>
    <p>This page explains what information the Prime Tech Group website collects and how it is used.</p>
    <h2>What we collect</h2>
    <p>
      When you send an inquiry, book a consultation, propose a book, submit a manuscript, apply as a reviewer or join the
      newsletter, we save the details you enter and any file you attach. We use them to reply to you and to handle your request.
    </p>
    <h2>Where it is stored</h2>
    <p>Form details and manuscripts are stored in a private database and are visible only to the website administrators.</p>
    <h2>Prime AI assistant</h2>
    <p>Messages you type in the chat are sent to Google Gemini to prepare an answer. Please do not share confidential inventions or personal documents in the chat.</p>
    <h2>Your browser</h2>
    <p>The website remembers your light or dark theme in your browser. The Contact page shows a map from Google Maps, and some project images load from Unsplash.</p>
    <h2>Correct or delete your information</h2>
    <p>
      Write to <a className="underline" href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> with your reference number.
    </p>
  </article>
);

export default PrivacyPage;
