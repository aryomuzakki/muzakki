"use client";

import { useCallback, useRef } from "react";
import type { LightGallery as LightGalleryInstance } from "lightgallery/lightgallery";
import type { InitDetail } from "lightgallery/lg-events";
import LightGallery from "lightgallery/react";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import { useQueryState, parseAsString } from "nuqs";

import { projectList } from "@/app/api/profile/projectList";
import { ProjectFilters } from "./projects/ProjectFilters";
import { ProjectCard } from "./projects/ProjectCard";
import { ProjectData } from "./projects/types";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

interface ProjectsViewProps {
  activeCategory: string;
  activeTag: string;
  onCategoryChange: (category: string) => void;
  onTagChange: (tag: string) => void;
  onOpenGallery: (project: ProjectData) => void;
  children?: React.ReactNode;
}

const ProjectsView = ({
  activeCategory,
  activeTag,
  onCategoryChange,
  onTagChange,
  onOpenGallery,
  children,
}: ProjectsViewProps) => {
  // Dynamically extract categories available in the actual list
  const availableCategories = [
    "all",
    ...Array.from(new Set(projectList.flatMap(p => p.categories))),
  ];

  // Dynamically extract tags for the currently active category
  const availableTags = [
    "all",
    ...Array.from(
      new Set(
        projectList
          .filter(p => activeCategory === "all" || p.categories.includes(activeCategory))
          .flatMap(p => p.tags),
      ),
    ),
  ];

  const filteredProjects = projectList.filter(project => {
    const matchesCategory = activeCategory === "all" || project.categories.includes(activeCategory);
    const matchesTag = activeTag === "all" || project.tags.includes(activeTag);
    return matchesCategory && matchesTag;
  });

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
        activeCategory={activeCategory}
        activeTag={activeTag}
        availableCategories={availableCategories}
        availableTags={availableTags}
        onCategoryChange={onCategoryChange}
        onTagChange={onTagChange}
      />

      {filteredProjects.length > 0 ? (
        <ul className="tw-grid tw-gap-8 md:tw-grid-cols-2 xl:tw-grid-cols-3">
          {filteredProjects.map((projectData, idx) => (
            <ProjectCard
              key={`${projectData.title}-${idx}`}
              projectData={projectData}
              idx={idx}
              onOpenGallery={onOpenGallery}
            />
          ))}
        </ul>
      ) : (
        <p className="tw-text-primary-300">No projects match this filter.</p>
      )}

      {children}
    </section>
  );
};

const noop = () => {};

/**
 * All projects, unfiltered. The page is static, so the URL filters are only known in the
 * browser. This is what goes into the HTML for search engines and the first paint.
 */
export const ProjectsFallback = () => (
  <ProjectsView
    activeCategory="all"
    activeTag="all"
    onCategoryChange={noop}
    onTagChange={noop}
    onOpenGallery={noop}
  />
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useQueryState(
    "category",
    parseAsString.withDefault("all"),
  );
  const [activeTag, setActiveTag] = useQueryState("tag", parseAsString.withDefault("all"));

  const lightGallery = useRef<LightGalleryInstance | null>(null);

  const onInit = useCallback((detail: InitDetail) => {
    if (detail) {
      lightGallery.current = detail.instance;
    }
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    setActiveCategory(newCategory);
    setActiveTag("all");
  };

  const handleOpenGallery = (projectData: ProjectData) => {
    if (lightGallery.current) {
      lightGallery.current.refresh([
        {
          src: projectData.image,
          thumb: projectData.image,
          alt: projectData.title,
          subHtml: `<div class="lightGallery-captions"><p>${projectData.title}</p></div>`,
        },
        ...projectData.imageList.map(img => ({
          src: img,
          thumb: img,
          alt: projectData.title,
          subHtml: `<div class="lightGallery-captions"><p>${projectData.title}</p></div>`,
        })),
      ]);
      lightGallery.current.openGallery(0);
    }
  };

  return (
    <ProjectsView
      activeCategory={activeCategory}
      activeTag={activeTag}
      onCategoryChange={handleCategoryChange}
      onTagChange={setActiveTag}
      onOpenGallery={handleOpenGallery}
    >
      <LightGallery
        onInit={onInit}
        elementClassNames="projects"
        dynamic={true}
        plugins={[lgZoom, lgThumbnail]}
      />
    </ProjectsView>
  );
};

export default Projects;
