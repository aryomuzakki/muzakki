import type { Metadata } from "next";
import { Suspense } from "react";

import { projectList } from "@/app/api/profile/projectList";
import {
  ProjectsExplorer,
  ProjectsExplorerFallback,
} from "@/components/Home/projects/ProjectsExplorer";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/Layout/PageShell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Websites, browser extensions, desktop apps and tools built by ${siteConfig.name}. Search by name, technology or year.`,
  alternates: { canonical: "/projects" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Projects",
  url: `${siteConfig.url}/projects`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projectList.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${siteConfig.url}/projects/${project.slug}`,
    })),
  },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <h1 className="tw-mb-8 tw-border-b-2 tw-border-b-primary-200 tw-pb-2 tw-text-3xl tw-font-extrabold tw-uppercase tw-tracking-widest tw-text-primary-100">
        Projects
      </h1>
      <div className="tw-flex tw-flex-col tw-items-center">
        <Suspense fallback={<ProjectsExplorerFallback />}>
          <ProjectsExplorer />
        </Suspense>
      </div>
    </PageShell>
  );
}
