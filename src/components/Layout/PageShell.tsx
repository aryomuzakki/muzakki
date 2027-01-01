import Footer from "./Footer";
import Header from "./Header";

/** Header, footer and spacing for pages other than the home page. */
const PageShell = ({ children }: { children: React.ReactNode }) => (
  <div className="tw-flex tw-min-h-screen tw-flex-col">
    <Header />
    <main className="tw-mx-auto tw-w-full tw-max-w-screen-2xl tw-flex-grow tw-px-6 tw-pb-16 tw-pt-28 sm:tw-px-12 lg:tw-px-24">
      {children}
    </main>
    <Footer />
  </div>
);

export default PageShell;
