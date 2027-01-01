import type { Metadata } from "next";

import MyPDFViewer from "@/components/PDFViewer/MyPDFViewer";
import { readPdfAsDataURL } from "@/lib/pdf";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Read and download the CV of Muhammad Aryo Muzakki, a full-stack Next.js web developer based in Medan, Indonesia.",
  alternates: { canonical: "/cv" },
};

const filename = "cv_muhammad_aryo_muzakki.pdf";

const CV = () => <MyPDFViewer pathOrFileData={readPdfAsDataURL(filename)} filename={filename} />;

export default CV;
