export interface ProjectLink {
  icon: string;
  url: string;
  title?: string;
}

export interface ProjectData {
  slug: string;
  categories: string[];
  time: string;
  role: string;
  title: string;
  description: string;
  image: string;
  imageList: string[];
  links: ProjectLink[];
  tags: string[];
}
