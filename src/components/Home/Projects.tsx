"use client";

import { useState } from "react";
import Link from "next/link";
import { useQueryState, parseAsString } from "nuqs";

import { ALL, filterProjects, projectCategories } from "@/lib/projects";
import { ProjectFilters } from "./projects/ProjectFilters";
import { ProjectGrid } from "./projects/ProjectGrid";
import { useProjectGallery } from "./projects/useProjectGallery";
import type { ProjectData } from "./projects/types";

const PAGE_SIZE = 6;

interface ProjectsViewProps {
  category: string;
  limit: number;
  onCategoryChange: (category: string) => void;
  onShowMore: () => void;
  onOpenGallery: (project: ProjectData) => void;
  children?: React.ReactNode;
}

const ProjectsView = ({
  category,
  limit,
  onCategoryChange,
  onShowMore,
  onOpenGallery,
  children,
}: ProjectsViewProps) => {
  const projects = filterProjects({ category });
  const remaining = projects.length - limit;

  return (
    <section
      id="projects"
      className="tw-flex tw-w-full tw-scroll-mt-8 tw-flex-col tw-items-center tw-justify-evenly tw-bg-gradient-primary-2 tw-p-6 sm:tw-scroll-m-0 sm:tw-p-12 lg:tw-p-24"
    >
      <div
        className="tw-my-8 tw-w-full tw-border-b-2 tw-border-b-primary-200 tw-pb-2"
        data-aos="fade-up"
      >
        <h3 className="tw-text-2xl tw-font-extrabold tw-uppercase tw-tracking-widest tw-text-primary-100">
          Projects
        </h3>
      </div>

      <ProjectFilters
        activeCategory={category}
        availableCategories={projectCategories}
        onCategoryChange={onCategoryChange}
      />

      <ProjectGrid projects={projects.slice(0, limit)} onOpenGallery={onOpenGallery} />

      <div className="tw-mt-10 tw-flex tw-flex-wrap tw-justify-center tw-gap-4">
        {remaining > 0 && (
          <button type="button" className="btn-primary btn-outline" onClick={onShowMore}>
            Show {Math.min(remaining, PAGE_SIZE)} more
          </button>
        )}
        <Link href="/projects" className="btn-primary">
          Search all projects
        </Link>
      </div>

      {children}
    </section>
  );
};

const noop = () => {};

/**
 * The first projects, unfiltered. The page is static, so the URL filter is only known in the
 * browser. This is what goes into the HTML for search engines and the first paint.
 */
export const ProjectsFallback = () => (
  <ProjectsView
    category={ALL}
    limit={PAGE_SIZE}
    onCategoryChange={noop}
    onShowMore={noop}
    onOpenGallery={noop}
  />
);

const Projects = () => {
  const [category, setCategory] = useQueryState("category", parseAsString.withDefault(ALL));
  const [limit, setLimit] = useState(PAGE_SIZE);
  const { gallery, openGallery } = useProjectGallery();

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setLimit(PAGE_SIZE);
  };

  return (
    <ProjectsView
      category={category}
      limit={limit}
      onCategoryChange={handleCategoryChange}
      onShowMore={() => setLimit(limit + PAGE_SIZE)}
      onOpenGallery={openGallery}
    >
      {gallery}
    </ProjectsView>
  );
};

export default Projects;
