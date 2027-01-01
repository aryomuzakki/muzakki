import { projectList } from "@/app/api/profile/projectList";
import type { ProjectData } from "@/components/Home/projects/types";

export const ALL = "all";

export const categoryLabels: Record<string, string> = {
  [ALL]: "All",
  website: "Websites",
  "browser-extension": "Extensions",
  "desktop-app": "Desktop Apps",
  tools: "Tools",
};

const unique = (values: string[]) => Array.from(new Set(values));

const inCategory = (project: ProjectData, category: string) =>
  category === ALL || project.categories.includes(category);

export const projectCategories = [ALL, ...unique(projectList.flatMap(p => p.categories))];

/** Tags used by the projects in a category, in alphabetical order. */
export const getTags = (category: string) =>
  unique(projectList.filter(p => inCategory(p, category)).flatMap(p => p.tags)).sort((a, b) =>
    a.localeCompare(b),
  );

const searchText = (project: ProjectData) =>
  [
    project.title,
    project.description,
    project.role,
    project.time,
    ...project.tags,
    ...project.categories.map(c => categoryLabels[c] ?? c),
  ]
    .join(" ")
    .toLowerCase();

interface ProjectFilter {
  category?: string;
  tag?: string;
  query?: string;
}

/** A project matches a search when it contains every word of it. */
export const filterProjects = ({ category = ALL, tag = ALL, query = "" }: ProjectFilter) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return projectList.filter(project => {
    if (!inCategory(project, category)) return false;
    if (tag !== ALL && !project.tags.includes(tag)) return false;
    const text = searchText(project);
    return words.every(word => text.includes(word));
  });
};

/** A project with the ones before and after it. */
export const getProject = (slug: string) => {
  const index = projectList.findIndex(p => p.slug === slug);
  if (index === -1) return null;
  return {
    project: projectList[index],
    previous: projectList[index - 1],
    next: projectList[index + 1],
  };
};
