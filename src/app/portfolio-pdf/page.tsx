import MyPDFViewer from "@/components/PDFViewer/MyPDFViewer";
import { readPdfAsDataURL } from "@/lib/pdf";

const PortfolioPDF = () => (
  <MyPDFViewer pathOrFileData={readPdfAsDataURL("portfolio_muhammad_aryo_muzakki.pdf")} />
);

export default PortfolioPDF;
