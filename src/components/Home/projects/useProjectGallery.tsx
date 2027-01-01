"use client";

import { useCallback, useRef } from "react";
import type { LightGallery as LightGalleryInstance } from "lightgallery/lightgallery";
import type { InitDetail } from "lightgallery/lg-events";
import LightGallery from "lightgallery/react";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";

import type { ProjectData } from "./types";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

const plugins = [lgZoom, lgThumbnail];

/** Full-screen image viewer. Render `gallery` once, then call `openGallery`. */
export const useProjectGallery = () => {
  const instance = useRef<LightGalleryInstance | null>(null);

  const onInit = useCallback((detail: InitDetail) => {
    if (detail) instance.current = detail.instance;
  }, []);

  const openGallery = useCallback((project: ProjectData, index = 0) => {
    if (!instance.current) return;
    instance.current.refresh(
      [project.image, ...project.imageList].map(src => ({
        src,
        thumb: src,
        alt: project.title,
        subHtml: `<div class="lightGallery-captions"><p>${project.title}</p></div>`,
      })),
    );
    instance.current.openGallery(index);
  }, []);

  const gallery = (
    <LightGallery onInit={onInit} elementClassNames="projects" dynamic plugins={plugins} />
  );

  return { gallery, openGallery };
};
