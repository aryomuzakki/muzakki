import { ProjectCard } from "./ProjectCard";
import type { ProjectData } from "./types";

interface ProjectGridProps {
  projects: ProjectData[];
  onOpenGallery: (project: ProjectData) => void;
  headingLevel?: "h2" | "h4";
  animated?: boolean;
}

export const ProjectGrid = ({ projects, ...cardProps }: ProjectGridProps) =>
  projects.length > 0 ? (
    <ul className="tw-grid tw-w-full tw-gap-8 md:tw-grid-cols-2 xl:tw-grid-cols-3">
      {projects.map((project, idx) => (
        <ProjectCard key={project.slug} projectData={project} idx={idx} {...cardProps} />
      ))}
    </ul>
  ) : (
    <p className="tw-text-primary-300">No projects match this filter.</p>
  );
