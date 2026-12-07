import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sheet from "@/components/Sheet";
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
    title: `${noteNumber(project.slug)} ${project.title}`,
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
    <main className="doc-stack">
      <Sheet docline={`${number} – ${project.period.toUpperCase()}`} page={1} part="Application Note">
        <header className="an-head">
          <p className="an-kind">Application Note · {number}</p>
          <h1 className="an-title">{project.title}</h1>
          <p className="an-author">Harshvardhan Patil</p>
        </header>

        <div className="an-abstract">
          <strong>ABSTRACT</strong>
          <p>{project.summary}</p>
        </div>

        <table className="tbl">
          <tbody>
            <tr>
              <th scope="row">Context</th>
              <td>{project.context}</td>
            </tr>
            <tr>
              <th scope="row">Period</th>
              <td>
                {project.period}
                {project.status ? `. ${project.status}.` : ""}
              </td>
            </tr>
            <tr>
              <th scope="row">Domain</th>
              <td>{project.category}</td>
            </tr>
            <tr>
              <th scope="row">Tools</th>
              <td>{project.technologies.join(", ")}</td>
            </tr>
            {project.repository && (
              <tr>
                <th scope="row">Source</th>
                <td>
                  <a href={project.repository} rel="noreferrer" target="_blank">
                    {project.repository.replace("https://", "")}
                  </a>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <h2 className="h2">1 Highlights</h2>
        <ul className="features">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {project.sections.map((section, i) => (
          <section key={section.title}>
            <h2 className="h2">
              {i + 2} {section.title}
            </h2>
            {section.body && <p>{section.body}</p>}
            {section.bullets && (
              <ul className="features">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <h2 className="h2">Trademarks</h2>
        <p className="note">All trademarks are the property of their respective owners.</p>

        <nav aria-label="Application note navigation" className="an-nav">
          <Link href={`/projects/${previous.slug}`}>
            <span>{noteNumber(previous.slug)}</span>
            {previous.title}
          </Link>
          <Link href="/projects">All application notes</Link>
          <Link href={`/projects/${next.slug}`} style={{ textAlign: "right" }}>
            <span>{noteNumber(next.slug)}</span>
            {next.title}
          </Link>
        </nav>
      </Sheet>
    </main>
  );
}
