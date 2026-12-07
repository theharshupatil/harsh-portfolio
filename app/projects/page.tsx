import type { Metadata } from "next";
import Link from "next/link";
import Sheet from "@/components/Sheet";
import { categories, noteNumber, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Application notes",
  description:
    "Every project as an application note: FPGA and digital design, VLSI, computer architecture, embedded systems, analog and ML.",
};

export default function ProjectsPage() {
  return (
    <main className="doc-stack">
      <Sheet docline="SLHP001A – DECEMBER 2026" page={1} part="HP-2028 Application Notes">
        <header className="an-head">
          <p className="an-kind">Application Notes Index</p>
          <h1 className="an-title">HP-2028 Application Notes</h1>
          <p className="an-author">
            {projects.length} notes. Each covers the problem, how the design works, and what it taught me.
          </p>
        </header>

        {categories.map((category) => {
          const items = projects.filter((project) => project.category === category);
          if (items.length === 0) return null;
          return (
            <div className="notes-group" key={category}>
              <h2 className="h4">{category}</h2>
              <table className="tbl tbl-notes">
                <tbody>
                  {items.map((project) => (
                    <tr key={project.slug}>
                      <td className="nowrap mono">
                        <Link href={`/projects/${project.slug}`}>{noteNumber(project.slug)}</Link>
                      </td>
                      <td>
                        <Link className="notes-title" href={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                        <span className="notes-summary">{project.summary}</span>
                      </td>
                      <td className="nowrap notes-date">
                        {project.period}
                        {project.status ? <em>{project.status}</em> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </Sheet>
    </main>
  );
}
