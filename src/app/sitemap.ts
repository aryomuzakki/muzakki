import type { MetadataRoute } from "next";
import { projectList } from "@/app/api/profile/projectList";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", ...projectList.map(p => `/projects/${p.slug}`), "/cv"];
  return paths.map(path => ({ url: `${siteConfig.url}${path}` }));
}
