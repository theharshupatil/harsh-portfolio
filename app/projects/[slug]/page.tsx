import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");

  return (
    <main id="top">
      <article className="case">
        <header className="case-hero">
          <div className="case-top">
            <Link className="case-back" href="/#work">
              All work
            </Link>
            <span>
              {number} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <p className="label">({project.category})</p>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
        </header>

        <dl className="case-meta" data-reveal>
          <div>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>
              {project.period}
              {project.status ? <em> · {project.status}</em> : null}
            </dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.technologies.join(" / ")}</dd>
          </div>
          {project.repository && (
            <div>
              <dt>Source</dt>
              <dd>
                <a href={project.repository} rel="noreferrer" target="_blank">
                  {project.repository.replace("https://github.com/", "github/")}
                </a>
              </dd>
            </div>
          )}
        </dl>

        <ul className="case-highlights" data-reveal>
          {project.highlights.map((highlight, i) => (
            <li key={highlight}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {highlight}
            </li>
          ))}
        </ul>

        <div className="case-body">
          {project.sections.map((section) => (
            <section className="case-section" data-reveal key={section.title}>
              <h2>{section.title}</h2>
              <div>
                {section.body && <p>{section.body}</p>}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <Link className="case-next" data-reveal href={`/projects/${next.slug}`}>
          <span className="label">(Next project)</span>
          <span className="case-next-title">{next.title}</span>
        </Link>
      </article>
      <Contact />
    </main>
  );
}
