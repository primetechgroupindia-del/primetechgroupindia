import React from "react";
import { AlertCircle } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

/** Shown when a form could not be saved; the visitor's text stays in the form. */
export const FormError: React.FC<{ message: string }> = ({ message }) =>
  message ? (
    <div role="alert" className="flex items-start gap-2 p-3 rounded-xl border text-sm bg-red-50 border-red-200 text-red-800 dark:bg-red-950/50 dark:border-red-900 dark:text-red-200">
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
      <span>
        {message}{" "}
        <a className="font-bold underline" href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer">
          WhatsApp us
        </a>
      </span>
    </div>
  ) : null;
