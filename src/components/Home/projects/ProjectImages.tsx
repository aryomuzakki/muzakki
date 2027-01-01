"use client";

import { getLargeImage } from "./thumbnail";
import { useProjectGallery } from "./useProjectGallery";
import type { ProjectData } from "./types";

/** Images of one project. Clicking one opens it full screen. */
export const ProjectImages = ({ project }: { project: ProjectData }) => {
  const { gallery, openGallery } = useProjectGallery();

  return (
    <div className="tw-flex tw-flex-col tw-gap-6">
      {[project.image, ...project.imageList].map((src, index) => (
        <button
          key={src}
          type="button"
          aria-label={`Open image ${index + 1} of ${project.title} full screen`}
          onClick={() => openGallery(project, index)}
          className="tw-block tw-max-h-[80vh] tw-w-full tw-overflow-hidden tw-rounded-md tw-bg-primary-800/50"
        >
          <img
            src={getLargeImage(src)}
            alt={`${project.title} screenshot ${index + 1}`}
            className="tw-w-full"
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : undefined}
          />
        </button>
      ))}
      {gallery}
    </div>
  );
};
