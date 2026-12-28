const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38";

/** Reads page count, ISBN and year from the PDF on the admin's own computer, so they need not be typed. */
export async function readPdf(file: File): Promise<Record<string, string>> {
  const lib: any = await import(/* @vite-ignore */ `${PDFJS}/pdf.min.mjs`);
  lib.GlobalWorkerOptions.workerSrc = `${PDFJS}/pdf.worker.min.mjs`;
  const task = lib.getDocument({ data: await file.arrayBuffer() });
  try {
    const doc = await task.promise;
    let text = "";
    for (let i = 1; i <= Math.min(6, doc.numPages); i++) {
      const content = await (await doc.getPage(i)).getTextContent();
      text += ` ${content.items.map((x: any) => x.str).join(" ")}`;
    }
    const out: Record<string, string> = { Pages: String(doc.numPages) };
    const isbn = text.match(/97[89][\s-]*(?:\d[\s-]*){10}/)?.[0].trim().replace(/[\s-]+/g, "-").replace(/-$/, "");
    if (isbn) out.ISBN = isbn;
    const year = text.match(/(?:©|copyright|edition|published|year)\D{0,25}(20[1-3]\d)/i)?.[1];
    if (year) out.Year = year;
    return out;
  } finally {
    task.destroy();
  }
}
