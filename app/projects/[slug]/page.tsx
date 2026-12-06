import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="page-shell case-study">
      <Link className="back-link" href="/projects">
        <span aria-hidden="true">←</span> All projects
      </Link>
      <header className="case-heading">
        <p className="eyebrow">{project.discipline}</p>
        <h1 className="page-title">{project.title}</h1>
        <p className="page-lead">{project.summary}</p>
      </header>

      <ul aria-label="Highlights" className="case-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="case-layout">
        <div className="case-sections">
          {project.sections.map((section, i) => (
            <section key={section.title}>
              <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
              <h2>{section.title}</h2>
              {section.body && <p>{section.body}</p>}
              {section.bullets && (
                <ul className="case-bullets">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="case-aside">
          <div>
            <p className="eyebrow">When</p>
            <p className="muted-copy">{project.period}</p>
          </div>
          <div>
            <p className="eyebrow">Context</p>
            <p className="muted-copy">{project.context}</p>
          </div>
          {project.status && (
            <div>
              <p className="eyebrow">Status</p>
              <p className="muted-copy">{project.status}</p>
            </div>
          )}
          <div>
            <p className="eyebrow">Tools &amp; concepts</p>
            <ul className="case-tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
          {project.repository && (
            <div>
              <p className="eyebrow">Source</p>
              <a
                className="text-link"
                href={project.repository}
                rel="noreferrer"
                target="_blank"
              >
                GitHub repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </aside>
      </div>

      <nav aria-label="Project navigation" className="case-bottom-nav">
        <Link className="text-link" href="/projects">
          ← All projects
        </Link>
        <Link className="text-link" href={`/projects/${next.slug}`}>
          Next: {next.title} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  );
}
