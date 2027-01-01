"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useResizeObserver } from "@wojtekmaj/react-hooks";
import { pdfjs, Document, Outline } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import debounce from "lodash.debounce";
import PDFPageWrapper from "./PDFPageWrapper";
import { prefersReducedMotion } from "@/lib/motion";

// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   'pdfjs-dist/build/pdf.worker.min.js',
//   import.meta.url,
// ).toString();

pdfjs.GlobalWorkerOptions.workerSrc = "/dist/js/pdf.worker.min.js";

const options = {
  cMapUrl: "/cmaps/",
  standardFontDataUrl: "/standard_fonts/",
};

const resizeObserverOptions = {};

const maxWidth = 800;

const defaultPDF = "/get-raw?filename=data/cv_muhammad_aryo_muzakki&format=dataurl";

const escapeHTML = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const isValidDataURL = (string: string) => {
  const validDataURLRegex =
    /^data:([a-z]+\/[a-z0-9-+.]+(;[a-z0-9-.!#$%*+.{}|~`]+=[a-z0-9-.!#$%*+.{}()_|~`]+)*)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s<>]*?)$/i;
  return validDataURLRegex.test(string);
};

// the result is written to innerHTML, so escape everything except <mark>
const highlightPattern = (text: string, pattern: string) =>
  text.split(pattern).map(escapeHTML).join(`<mark>${escapeHTML(pattern)}</mark>`);

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(min, value), max);

const getField = (form: HTMLFormElement, name: string) =>
  form.elements.namedItem(name) as HTMLInputElement;

interface MyPDFViewerProps {
  /** a PDF data URL, or an address that returns one as JSON */
  pathOrFileData?: string;
  filename?: string;
}

const MyPDFViewer = ({ pathOrFileData = "", filename = "file.pdf" }: MyPDFViewerProps) => {
  const isPDFDataURL = useMemo(() => isValidDataURL(pathOrFileData), [pathOrFileData]);

  const [file, setFile] = useState(isPDFDataURL ? pathOrFileData : "");
  const [numPages, setNumPages] = useState(0);
  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>();
  // the two number inputs can be empty while typing
  const [zoomPercentVal, setZoomPercentVal] = useState<number | "">(100);
  const [scale, setScale] = useState(1);

  const [currentPageNum, setCurrentPageNum] = useState<number | "">(0);
  const [pagesInViewState, setPagesInViewState] = useState<boolean[]>([]);

  const searchQueryBox = useRef<HTMLInputElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);
  const [isOutlineOpen, setIsOutlineOpen] = useState(false);

  const firstPageInView = pagesInViewState.findIndex(val => val) + 1;

  const onResize = useMemo(
    () =>
      debounce((entries: ResizeObserverEntry[]) => {
        const [entry] = entries;
        if (entry) {
          setContainerWidth(entry.contentRect.width);
        }
      }, 100),
    [],
  );

  useResizeObserver(containerRef, resizeObserverOptions, onResize);

  const onSearchChange = useMemo(
    () =>
      debounce((ev: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(ev.target.value);
      }, 500),
    [],
  );

  useEffect(() => {
    setCurrentPageNum(firstPageInView);
  }, [firstPageInView]);

  const changeScale = useCallback((scaling: number) => {
    setZoomPercentVal(prevZoom => clamp(Number(prevZoom) + scaling, 20, 200));
    setScale(prevScale => clamp(prevScale + scaling / 100, 0.2, 2));
  }, []);

  const textRenderer = useCallback(
    ({ str }: { str: string }) =>
      searchQuery.length === 0 ? escapeHTML(str) : highlightPattern(str, searchQuery),
    [searchQuery],
  );

  const toggleOutline = () => {
    setIsOutlineOpen(!isOutlineOpen);
  };

  const toggleSearchBar = () => {
    if (isSearchBarOpen) {
      searchQueryBox.current?.blur();
    } else {
      searchQueryBox.current?.focus();
    }
    setIsSearchBarOpen(!isSearchBarOpen);
  };

  const downloadPDF = () => {
    const anchorEl = document.createElement("a");
    anchorEl.href = file;
    anchorEl.download = filename;
    anchorEl.target = "_blank";
    document.body.appendChild(anchorEl);
    anchorEl.click();
    document.body.removeChild(anchorEl);
  };

  useEffect(() => {
    if (isPDFDataURL) {
      setFile(pathOrFileData);
      return;
    }

    let isCurrent = true;
    (async () => {
      const response = await fetch(pathOrFileData || defaultPDF);
      const { data } = await response.json();
      if (isCurrent) setFile(data);
    })();

    return () => {
      isCurrent = false;
    };
  }, [isPDFDataURL, pathOrFileData]);

  useEffect(() => {
    if (!containerRef) return;

    const zoomShortcut = (ev: KeyboardEvent) => {
      if (!document.activeElement?.classList.contains("document-container") || !ev.ctrlKey) return;

      if (ev.code === "Equal" || ev.key === "=") {
        ev.preventDefault();
        changeScale(10);
      } else if (ev.code === "Minus" || ev.key === "-") {
        ev.preventDefault();
        changeScale(-10);
      }
    };

    const zoomWheel = (ev: WheelEvent) => {
      if (ev.ctrlKey && Number.isInteger(ev.deltaY)) {
        ev.preventDefault();
        changeScale(Math.trunc(Math.abs(ev.deltaY) > 50 ? -ev.deltaY / 10 : -ev.deltaY));
      }
    };

    containerRef.addEventListener("keydown", zoomShortcut);
    containerRef.addEventListener("wheel", zoomWheel, { passive: false });

    return () => {
      containerRef.removeEventListener("keydown", zoomShortcut);
      containerRef.removeEventListener("wheel", zoomWheel);
    };
  }, [containerRef, changeScale]);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  }, []);

  const loadError = (error: Error) => {
    console.log("Error load: ", error.message);
  };
  const sourceError = (error: Error) => {
    console.log("Error source: ", error.message);
  };

  return (
    <div className="pdf-viewer-container tw-min-h-screen tw-bg-zinc-600">
      <header className="tw-fixed tw-z-50 tw-w-full">
        <div className="glass-bg-dark"></div>
        <div className="tw-z-50 tw-flex tw-h-14 tw-w-full tw-items-center tw-justify-between tw-overflow-x-scroll tw-p-2 tw-shadow-[0_1px_4px_rgba(0,0,0,0.3)] sm:tw-overflow-x-auto">
          <div className="tw-mr-4 tw-flex tw-w-full tw-items-center tw-space-x-4 tw-pl-4">
            {isOutlineOpen && (
              <button
                type="button"
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-10 tw-w-10"
                onClick={toggleOutline}
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
                  <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={2}><path d="M5 5L19 5"><animate fill="freeze" attributeName="d" begin="0.2s" dur="0.4s" values="M5 5L19 5;M5 5L19 19"></animate></path><path d="M5 12H19"><animate fill="freeze" attributeName="d" dur="0.4s" values="M5 12H19;M12 12H12"></animate><set attributeName="opacity" begin="0.4s" to={0}></set></path><path d="M5 19L19 19"><animate fill="freeze" attributeName="d" begin="0.2s" dur="0.4s" values="M5 19L19 19;M5 19L19 5"></animate></path></g>
                </svg>
              </button>
            )}
            {!isOutlineOpen && (
              <button
                type="button"
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-10 tw-w-10"
                onClick={toggleOutline}
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
                  <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={2}><path d="M5 5L19 19"><animate fill="freeze" attributeName="d" dur="0.4s" values="M5 5L19 19;M5 5L19 5"></animate></path><path d="M12 12H12" opacity={0}><animate fill="freeze" attributeName="d" begin="0.2s" dur="0.4s" values="M12 12H12;M5 12H19"></animate><set attributeName="opacity" begin="0.2s" to={1}></set></path><path d="M5 19L19 5"><animate fill="freeze" attributeName="d" dur="0.4s" values="M5 19L19 5;M5 19L19 19"></animate></path></g>
                </svg>
              </button>
            )}
            <h1>{filename}</h1>
          </div>
          <div className="tw-flex tw-flex-shrink-0 tw-items-center tw-justify-between tw-gap-8 tw-pr-4">
            <form
              className="tw-flex"
              onSubmit={(ev) => {
                ev.preventDefault();
                const pageNumField = getField(ev.currentTarget, "pageNum");
                const targetPageNum = Number(pageNumField.value);
                if (targetPageNum < 1) {
                  pageNumField.value = String(firstPageInView);
                } else {
                  const targetEl = document.querySelector(
                    `div[data-page-number="${targetPageNum}"]`,
                  );
                  targetEl?.scrollIntoView({
                    behavior: prefersReducedMotion() ? "auto" : "smooth",
                  });
                }
              }}
              onBlur={() => setCurrentPageNum(firstPageInView)}
            >
              <span>
                page
                <input
                  type="text"
                  name="pageNum"
                  className="tw-du-input tw-du-input-sm tw-mx-2 tw-w-12 tw-rounded tw-bg-[#48484dbf] tw-text-center tw-backdrop-blur-[16px] tw-backdrop-saturate-[180%]"
                  value={currentPageNum}
                  onChange={(ev) => {
                    let val: number | "" =
                      (ev.target.value && parseInt(ev.target.value)) || -1;
                    if (val > numPages) {
                      val = numPages;
                    } else if (val < 0) {
                      val = "";
                    }
                    setCurrentPageNum(val);
                  }}
                />
                of {numPages || 0}
              </span>
            </form>
            <form
              className="tw-flex tw-items-center tw-space-x-2"
              onSubmit={(ev) => {
                ev.preventDefault();
                let val = parseInt(getField(ev.currentTarget, "zoomPercent").value) || 100;
                if (val < 20) {
                  val = 20;
                }
                setScale(val / 100);
                setZoomPercentVal(val);
              }}
              onBlur={() => setZoomPercentVal(Math.round(scale * 100))}
            >
              <button
                type="button"
                onClick={(ev) => {
                  ev.preventDefault();
                  changeScale(-10);
                }}
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-7 tw-min-h-0 tw-w-7"
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M7 12c0 .55.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1H8c-.55 0-1 .45-1 1m5-10C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8"></path>
                </svg>
              </button>
              <label className="tw-du-input tw-du-input-sm  tw-flex tw-items-center tw-gap-2 tw-rounded tw-bg-[#48484dbf] tw-backdrop-blur-[16px] tw-backdrop-saturate-[180%]">
                <input
                  type="text"
                  name="zoomPercent"
                  className="grow tw-w-[28px] tw-text-center"
                  value={zoomPercentVal}
                  onChange={(ev) => {
                    let val: number | "" =
                      (ev.target.value && parseInt(ev.target.value)) || -1;
                    if (val > 200) {
                      val = 200;
                    } else if (val < 0) {
                      val = "";
                    }
                    setZoomPercentVal(val);
                  }}
                />
                <span className="tw-select-none">%</span>
              </label>
              <button
                type="button"
                onClick={(ev) => {
                  ev.preventDefault();
                  changeScale(10);
                }}
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-7 tw-min-h-0 tw-w-7"
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12 7c-.55 0-1 .45-1 1v3H8c-.55 0-1 .45-1 1s.45 1 1 1h3v3c0 .55.45 1 1 1s1-.45 1-1v-3h3c.55 0 1-.45 1-1s-.45-1-1-1h-3V8c0-.55-.45-1-1-1m0-5C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8"></path>
                </svg>
              </button>
            </form>
          </div>
          <div className="tw-w-full tw-pr-4">
            <div className="tw-flex tw-justify-end tw-gap-4">
              <button
                type="button"
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-10 tw-w-10"
                onClick={toggleSearchBar}
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 32 32">
                  <path fill="currentColor" d="M12 15H5a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h5V5a1 1 0 0 0-1-1H3V2h6a3 3 0 0 1 3 3zM5 9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h5V9zm15 14v2a1 1 0 0 0 1 1h5v-4h-5a1 1 0 0 0-1 1"></path><path fill="currentColor" d="M2 30h28V2Zm26-2h-7a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h5v-2a1 1 0 0 0-1-1h-6v-2h6a3 3 0 0 1 3 3Z"></path>
                </svg>
              </button>
              <button
                type="button"
                className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-10 tw-w-10"
                onClick={downloadPDF}
              >
                {/* prettier-ignore */}
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
                  <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}><path strokeDasharray={14} strokeDashoffset={14} d="M6 19h12"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.4s" values="14;0" /></path><path strokeDasharray={18} strokeDashoffset={18} d="M12 4 h2 v6 h2.5 L12 14.5M12 4 h-2 v6 h-2.5 L12 14.5"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="18;0" /></path></g>
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/*  */}
        <div
          className={`tw-absolute tw-right-16 tw-z-[3] tw-transition-all ${isSearchBarOpen ? "tw-top-16" : "-tw-top-20"}`}
        >
          <input
            type="text"
            name="searchQuery"
            id="searchQuery"
            onChange={onSearchChange}
            ref={searchQueryBox}
            className="tw-du-input tw-du-input-sm tw-bg-[#1a1a1bbf] tw-shadow-[0_0_4px_0_#00000080] tw-backdrop-blur-[16px] tw-backdrop-saturate-[180%] focus:tw-outline-[#27272a4d]"
          />
        </div>
      </header>

      <div
        className="document-container tw-pt-14 focus:tw-outline-none"
        tabIndex={-1}
        ref={setContainerRef}
      >
        <Document
          file={file}
          onLoadError={loadError}
          onSourceError={sourceError}
          onLoadSuccess={onDocumentLoadSuccess}
          options={options}
        >
          <div
            className={`outline-wrapper glass-bg-dark ${isOutlineOpen ? "tw-left-0" : "-tw-left-96"}`}
          >
            <div className="scrollable-wrapper">
              <h3 className="tw-mb-3 tw-text-lg tw-font-semibold">
                Document Outline
              </h3>
              <Outline />
            </div>
          </div>
          {Array.from({ length: numPages }, (_, index) => (
            <PDFPageWrapper
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={
                containerWidth ? Math.min(containerWidth, maxWidth) : maxWidth
              }
              customTextRenderer={textRenderer}
              scale={scale}
              setPagesInViewState={setPagesInViewState}
            />
          ))}
        </Document>
      </div>
    </div>
  );
};

export default MyPDFViewer;
