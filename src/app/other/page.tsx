import MyPDFViewer from "@/components/PDFViewer/MyPDFViewer";
import { readPdfAsDataURL } from "@/lib/pdf";

const filename = "sample.pdf";

const TestPDF = () => (
  <MyPDFViewer pathOrFileData={readPdfAsDataURL(filename)} filename={filename} />
);

export default TestPDF;
