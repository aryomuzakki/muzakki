import type { Metadata } from "next";
import { Suspense } from "react";
import { stackList } from "@/app/api/profile/stackList";
import { siteConfig } from "@/lib/site";
import Header from "@/components/Layout/Header";
import Hero from "@/components/Home/Hero";
import Stacks from "@/components/Home/Stacks";
import Experiences from "@/components/Home/Experiences";
import Projects, { ProjectsFallback } from "@/components/Home/Projects";
import Contact from "@/components/Home/Contact";
import Footer from "@/components/Layout/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: siteConfig.jobTitle,
  address: { "@type": "PostalAddress", addressLocality: "Medan", addressCountry: "ID" },
  sameAs: siteConfig.socials,
  knowsAbout: stackList.map(stack => stack.stackName),
};

export default function Home() {
  return (
    <main className="tw-min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <Hero />
      <div className="tw-relative tw-z-0">
        <Stacks />
        <Experiences />
        <Suspense fallback={<ProjectsFallback />}>
          <Projects />
        </Suspense>
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
