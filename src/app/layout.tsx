import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./components.css";
import MouseLight from "@/components/MouseLight";
import AOSWrapper from "@/components/Layout/AOSWrapper";
import { GoogleAnalytics } from "@next/third-parties/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/lib/site";

const nunitoSans = localFont({
  src: [
    {
      path: "../font/Nunito_Sans/nunito sans-latin.woff2",
      style: "normal",
    },
    {
      path: "../font/Nunito_Sans/nunito sans-italic-latin.woff2",
      style: "italic",
    },
  ],
});

const siteTitle = `${siteConfig.name} | ${siteConfig.jobTitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteTitle, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

const gaId =
  process.env.NEXT_PUBLIC_SITE_ENV === "production"
    ? process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID
    : undefined;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="dark tw-text-[14px] xsm:tw-text-[16px]"
      style={{ colorScheme: "dark" }}
    >
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon-48x48.png"
          sizes="48x48"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Aryo" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        // className={`${nunitoSans.className} tw-bg-gradient-to-br tw-from-primary-950 tw-from-50% tw-to-primary-900`}
        className={`${nunitoSans.className} tw-bg-gradient-primary`}
        // className={`tw-bg-gradient-primary`}
      >
        <MouseLight />
        <AOSWrapper />
        <TooltipProvider delayDuration={0}>
          <NuqsAdapter>{children}</NuqsAdapter>
        </TooltipProvider>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
