/** Normal delivery times. Edit the numbers here; `days` are working days (Monday to Friday). */
export const ESTIMATES = {
  iot: {
    label: "IoT system",
    service: "IoT Development & Prototype",
    scopes: [
      { label: "Basic", days: 7 },
      { label: "Intermediate", days: 14 },
      { label: "Advanced", days: 25 },
    ],
    addOns: ["Custom PCB enclosure, 3D printed", "Mobile app dashboard (Android / iOS)", "Firebase cloud database sync"],
  },
  book: {
    label: "Book and ISBN",
    service: "Prime Tech Book Publication",
    scopes: [
      { label: "ISBN and proofing", days: 5 },
      { label: "Typesetting and print batch", days: 10 },
      { label: "Print and distribution", days: 20 },
    ],
    addOns: ["13-digit ISBN", "LaTeX equations and circuit typesetting", "Amazon KDP and Google Books listing", "Printed author copies (10 to 50)"],
  },
  patent: {
    label: "Patent",
    service: "Patent & IP Services",
    scopes: [
      { label: "Prior-art search report", days: 5 },
      { label: "Specification drafting", days: 7 },
      { label: "Full filing and examination", days: null, note: "The Patent Office decides the examination dates, so we plan this one with you." },
    ],
    addOns: ["Hearing representation", "DPIIT startup registration", "International (PCT) search"],
  },
  paper: {
    label: "Research paper",
    service: "Research & PhD Consultancy",
    scopes: [
      { label: "Literature review", days: 3 },
      { label: "IEEE paper draft", days: 7 },
      { label: "Journal submission", days: null, note: "The journal decides the review time, so we plan this one with you." },
    ],
    addOns: ["Choosing a suitable journal", "LaTeX formatting", "Similarity check"],
  },
  thesis: {
    label: "Thesis",
    service: "Research & PhD Consultancy",
    scopes: [
      { label: "Similarity scan", days: 1 },
      { label: "IEEE formatting", days: 5 },
      { label: "Complete thesis guidance", days: 15 },
    ],
    addOns: ["Similarity certificate", "Vector schematic redraw", "LaTeX source and presentation slides"],
  },
} satisfies Record<string, { label: string; service: string; scopes: { label: string; days: number | null; note?: string }[]; addOns: string[] }>;

export type EstimateKey = keyof typeof ESTIMATES;

const isWorkday = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;

export const addWorkdays = (from: Date, days: number) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (days > 0) {
    d.setDate(d.getDate() + 1);
    if (isWorkday(d)) days -= 1;
  }
  return d;
};

export const workdaysBetween = (from: Date, to: Date) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let n = 0;
  while (d < to) {
    d.setDate(d.getDate() + 1);
    if (d <= to && isWorkday(d)) n += 1;
  }
  return n;
};
export const parseDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const toDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const showDay = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
