"use client";

import { parseAsString, useQueryStates } from "nuqs";

import { ALL, filterProjects, getTags } from "@/lib/projects";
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
  const tags = getTags(category);
  const isFiltered = category !== ALL || tag !== ALL || q !== "";

  return (
    <>
      <search className="tw-mb-5 tw-flex tw-w-full tw-flex-col tw-gap-3 sm:tw-flex-row">
        <input
          id="project-search"
          type="search"
          aria-label="Search projects"
          value={q}
          onChange={ev => onChange({ q: ev.target.value })}
          placeholder="Search by name, technology or year"
          autoComplete="off"
          className="tw-du-input tw-du-input-bordered tw-w-full !tw-bg-primary-800/50 tw-text-primary-100 !tw-placeholder-primary-300/70 sm:tw-flex-1"
        />
        <select
          id="project-tag"
          aria-label="Filter by tag"
          value={tag}
          onChange={ev => onChange({ tag: ev.target.value })}
          className="tw-du-select tw-du-select-bordered tw-w-full !tw-bg-primary-900 tw-text-base tw-font-normal tw-text-primary-100 sm:tw-w-56"
        >
          <option value={ALL}>All tags</option>
          {/* keep a tag from the URL visible even if nothing uses it */}
          {(tag === ALL || tags.includes(tag) ? tags : [tag, ...tags]).map(name => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </search>

      <div className="tw-mb-8 tw-flex tw-w-full tw-flex-wrap tw-items-center tw-justify-between tw-gap-x-8 tw-gap-y-5">
        <ProjectFilters
          activeCategory={category}
          onCategoryChange={newCategory => onChange({ category: newCategory, tag: ALL })}
        />
        <div className="tw-flex tw-items-center tw-gap-4 tw-text-primary-300">
          {isFiltered && (
            <button
              type="button"
              className="tw-underline hover:tw-text-primary-100"
              onClick={() => onChange(null)}
            >
              Clear filters
            </button>
          )}
          <p role="status">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </p>
        </div>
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
