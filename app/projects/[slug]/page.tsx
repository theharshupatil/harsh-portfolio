import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { noteNumber, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Application note not found" };
  }

  return {
    title: `${noteNumber(project.slug)} · ${project.title}`,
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
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const number = noteNumber(project.slug);

  return (
    <main className="doc">
      <div className="doc-bar">
        <Link className="doc-back" href="/projects">
          ← All application notes
        </Link>
        <span>
          {number} · {project.period}
        </span>
      </div>

      <header className="doc-head">
        <p className="doc-kicker">
          Application note {number} · {project.discipline}
        </p>
        <h1>{project.title}</h1>
        <p className="doc-abstract">{project.summary}</p>
      </header>

      <ul aria-label="Highlights" className="doc-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="doc-layout">
        <div className="doc-sections">
          {project.sections.map((section, i) => (
            <section key={section.title}>
              <h2>
                <span className="ds-num">{i + 1}</span>
                {section.title}
              </h2>
              {section.body && <p>{section.body}</p>}
              {section.bullets && (
                <ul className="ds-bullets">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="doc-aside">
          <dl>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </dl>
          <dl>
            <dt>Period</dt>
            <dd>{project.period}</dd>
          </dl>
          {project.status && (
            <dl>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </dl>
          )}
          <dl>
            <dt>Tools &amp; concepts</dt>
            <dd>
              <ul className="chip-list">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </dd>
          </dl>
          {project.repository && (
            <dl>
              <dt>Source</dt>
              <dd>
                <a className="ds-link" href={project.repository} rel="noreferrer" target="_blank">
                  GitHub repository ↗
                </a>
              </dd>
            </dl>
          )}
        </aside>
      </div>

      <nav aria-label="Application note navigation" className="doc-next">
        <Link href={`/projects/${previous.slug}`}>
          <span>← {noteNumber(previous.slug)}</span>
          <br />
          {previous.title}
        </Link>
        <Link href={`/projects/${next.slug}`} style={{ textAlign: "right" }}>
          <span>{noteNumber(next.slug)} →</span>
          <br />
          {next.title}
        </Link>
      </nav>
    </main>
  );
}
