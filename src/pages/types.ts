import { EngineeringProject } from "../types";

/** Everything a page needs from App (state + handlers stay in App.tsx). */
export interface PageProps {
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
  onRequestService: (serviceName: string) => void;
  onRequestProject: (project: EngineeringProject) => void;
  onOpenEstimator: () => void;
  onOpenSubmitModal: () => void;
  onOpenAppointment: () => void;
  /** Opens Prime AI with this question */
  onAsk: (question: string) => void;
  contactPrefillService: string;
  contactPrefillMessage: string;
}
