import type { Metadata } from "next";
import Link from "next/link";
import { categories, noteNumber, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Application notes",
  description:
    "Every project as an application note: FPGA and digital design, VLSI, computer architecture, embedded systems, analog and ML.",
};

export default function ProjectsPage() {
  return (
    <main className="doc">
      <div className="doc-bar">
        <Link className="doc-back" href="/">
          ← HP-2028 datasheet
        </Link>
        <span>{projects.length} application notes</span>
      </div>
      <header className="doc-head">
        <p className="doc-kicker">Application notes</p>
        <h1>Everything I&apos;ve built.</h1>
        <p className="doc-abstract">
          From an FPGA fabric routed in 65 nm to the battery management system on a race car. Each note
          covers the problem, how it works and what it taught me.
        </p>
      </header>
      {categories.map((category) => {
        const items = projects.filter((project) => project.category === category);
        if (items.length === 0) return null;
        return (
          <section className="ds-notes-group" key={category}>
            <h2 className="ds-h3">{category}</h2>
            <ul className="ds-notes">
              {items.map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`}>
                    <span className="note-no">{noteNumber(project.slug)}</span>
                    <span className="note-title">
                      <strong>{project.title}</strong>
                      <span>{project.summary}</span>
                    </span>
                    <span className="note-date">
                      {project.period}
                      {project.status ? <em>{project.status}</em> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
