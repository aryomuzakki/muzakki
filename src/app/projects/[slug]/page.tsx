import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projectList } from "@/app/api/profile/projectList";
import { ProjectImages } from "@/components/Home/projects/ProjectImages";
import { getShareImage } from "@/components/Home/projects/thumbnail";
import type { ProjectLink } from "@/components/Home/projects/types";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/Layout/PageShell";
import { categoryLabels, getProject } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => projectList.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const result = getProject((await params).slug);
  if (!result) return {};

  const { slug, title, description, image } = result.project;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_US",
      title,
      description,
      url: `/projects/${slug}`,
      images: [image ? getShareImage(image) : "/opengraph-image"],
    },
  };
}

const getLinkLabel = (link: ProjectLink) => {
  if (link.icon === "github") return "Source code";
  if (link.title) return link.title;
  return link.url.startsWith("http") ? "Visit website" : "Open demo";
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const result = getProject((await params).slug);
  if (!result) notFound();

  const { project, previous, next } = result;
  const links = project.links.filter(link => link.url);
  const facts = [
    { label: "Year", value: project.time },
    { label: "Role", value: project.role },
    { label: "Type", value: project.categories.map(c => categoryLabels[c] ?? c).join(", ") },
  ];

  const url = `${siteConfig.url}/projects/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url,
        dateCreated: project.time,
        keywords: project.tags.join(", "),
        ...(project.image && { image: new URL(project.image, siteConfig.url).href }),
        contributor: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteConfig.url}/projects`,
          },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="tw-mb-6 tw-text-primary-300">
        <Link href="/projects" className="tw-transition hover:tw-text-primary-100">
          &larr; All projects
        </Link>
      </nav>

      <article className="tw-grid tw-gap-10 lg:tw-grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="tw-flex tw-flex-col tw-gap-8">
          <h1 className="tw-text-4xl tw-font-extrabold tw-text-primary-100">{project.title}</h1>
          <p className="tw-text-lg tw-leading-relaxed tw-text-primary-200">
            {project.description}
          </p>

          {links.length > 0 && (
            <ul className="tw-flex tw-flex-wrap tw-gap-4">
              {links.map(link => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-outline !tw-w-auto !tw-text-base !tw-normal-case"
                  >
                    {getLinkLabel(link)}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <dl className="tw-grid tw-grid-cols-[auto_minmax(0,1fr)] tw-gap-x-6 tw-gap-y-3 tw-border-t tw-border-primary-800 tw-pt-6">
            {facts.map(({ label, value }) => (
              <div key={label} className="tw-contents">
                <dt className="tw-text-primary-300">{label}</dt>
                <dd className="tw-font-semibold tw-text-primary-100">{value}</dd>
              </div>
            ))}
          </dl>

          <ul aria-label="Technologies and topics" className="tw-flex tw-flex-wrap tw-gap-2">
            {project.tags.map(tag => (
              <li key={tag}>
                <Link
                  href={`/projects?tag=${encodeURIComponent(tag)}`}
                  className="tw-block tw-rounded-full tw-border tw-border-primary-800 tw-bg-primary-900/30 tw-px-4 tw-py-1.5 tw-text-sm tw-text-primary-200 tw-transition hover:tw-border-primary-500"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {project.image ? (
          <ProjectImages project={project} />
        ) : (
          <p className="tw-flex tw-aspect-video tw-items-center tw-justify-center tw-rounded-md tw-bg-primary-800/50 tw-text-primary-300">
            No screenshots available
          </p>
        )}
      </article>

      <nav
        aria-label="Other projects"
        className="tw-mt-16 tw-flex tw-flex-wrap tw-justify-between tw-gap-6 tw-border-t tw-border-primary-800 tw-pt-6 tw-text-primary-200"
      >
        {previous && (
          <Link href={`/projects/${previous.slug}`} className="hover:tw-text-primary-50">
            &larr; {previous.title}
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="tw-ml-auto hover:tw-text-primary-50">
            {next.title} &rarr;
          </Link>
        )}
      </nav>
    </PageShell>
  );
}
