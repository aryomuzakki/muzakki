import fs from "fs";
import path from "path";

/** Reads a PDF from public/data and returns it as a data URL for the PDF viewer. */
export const readPdfAsDataURL = (filename: string) => {
  const filePath = path.join(process.cwd(), "public/data", filename);
  return `data:application/pdf;base64,${fs.readFileSync(filePath).toString("base64")}`;
};
