"use client";

import { parseAsString, useQueryStates } from "nuqs";

import { ALL, filterProjects, getTags, projectCategories } from "@/lib/projects";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectGrid } from "./ProjectGrid";
import { useProjectGallery } from "./useProjectGallery";
import type { ProjectData } from "./types";

interface ExplorerFilters {
  category: string;
  tag: string;
  q: string;
}

const noFilters: ExplorerFilters = { category: ALL, tag: ALL, q: "" };

interface ExplorerViewProps {
  filters: ExplorerFilters;
  onChange: (filters: Partial<ExplorerFilters> | null) => void;
  onOpenGallery: (project: ProjectData) => void;
}

const ExplorerView = ({ filters, onChange, onOpenGallery }: ExplorerViewProps) => {
  const { category, tag, q } = filters;
  const projects = filterProjects({ category, tag, query: q });
  const isFiltered = category !== ALL || tag !== ALL || q !== "";

  return (
    <>
      <search className="tw-mb-8 tw-block tw-w-full tw-max-w-xl">
        <label htmlFor="project-search" className="tw-sr-only">
          Search projects
        </label>
        <input
          id="project-search"
          type="search"
          value={q}
          onChange={ev => onChange({ q: ev.target.value })}
          placeholder="Search by name, technology or year"
          autoComplete="off"
          className="tw-du-input tw-du-input-bordered tw-w-full !tw-bg-primary-800/50 tw-text-primary-100 !tw-placeholder-primary-300/70"
        />
      </search>

      <ProjectFilters
        activeCategory={category}
        activeTag={tag}
        availableCategories={projectCategories}
        availableTags={getTags(category)}
        onCategoryChange={newCategory => onChange({ category: newCategory, tag: ALL })}
        onTagChange={newTag => onChange({ tag: newTag })}
      />

      <div className="tw-mb-6 tw-flex tw-w-full tw-items-center tw-justify-between tw-gap-4 tw-text-primary-300">
        <p role="status">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
        {isFiltered && (
          <button
            type="button"
            className="tw-underline hover:tw-text-primary-100"
            onClick={() => onChange(null)}
          >
            Clear filters
          </button>
        )}
      </div>

      <ProjectGrid
        projects={projects}
        onOpenGallery={onOpenGallery}
        headingLevel="h2"
        animated={false}
      />
    </>
  );
};

const noop = () => {};

/** Every project, unfiltered: the static HTML for search engines and the first paint. */
export const ProjectsExplorerFallback = () => (
  <ExplorerView filters={noFilters} onChange={noop} onOpenGallery={noop} />
);

export const ProjectsExplorer = () => {
  const [filters, setFilters] = useQueryStates(
    {
      category: parseAsString.withDefault(ALL),
      tag: parseAsString.withDefault(ALL),
      q: parseAsString.withDefault(""),
    },
    { throttleMs: 300 },
  );
  const { gallery, openGallery } = useProjectGallery();

  return (
    <>
      <ExplorerView filters={filters} onChange={setFilters} onOpenGallery={openGallery} />
      {gallery}
    </>
  );
};
