import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Page, type PageProps } from "react-pdf";

interface PDFPageWrapperProps
  extends Pick<PageProps, "width" | "customTextRenderer" | "scale"> {
  pageNumber: number;
  setPagesInViewState: React.Dispatch<React.SetStateAction<boolean[]>>;
}

const PDFPageWrapper = ({
  pageNumber,
  width,
  customTextRenderer,
  scale,
  setPagesInViewState,
}: PDFPageWrapperProps) => {
  const [ref, inView] = useInView({
    rootMargin: "-56px 0px 0px 0px",
  });

  useEffect(() => {
    setPagesInViewState(prevVal => {
      const newVal = [...prevVal];
      newVal[pageNumber - 1] = inView;
      return newVal;
    });
  }, [inView, pageNumber, setPagesInViewState]);

  return (
    <div>
      <Page
        pageNumber={pageNumber}
        width={width}
        customTextRenderer={customTextRenderer}
        scale={scale}
        inputRef={ref}
      />
    </div>
  );
};

export default PDFPageWrapper;
