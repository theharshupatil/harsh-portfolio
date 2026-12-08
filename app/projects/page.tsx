import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { type FabricTile } from "@/components/Fabric";
import WorkIndex, { type WorkItem } from "@/components/WorkIndex";
import { noteNumber, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Every project: FPGA and digital design, VLSI, computer architecture, embedded systems, analog and ML.",
};

const tiles: FabricTile[] = projects.map((project) => ({
  code: project.code,
  title: project.title,
  summary: project.summary,
  href: `/projects/${project.slug}`,
  note: noteNumber(project.slug),
}));

const work: WorkItem[] = projects.map((project) => {
  const years = project.period.match(/20\d\d/g);
  return {
    slug: project.slug,
    title: project.title,
    discipline: project.category,
    year: years ? years[years.length - 1] : project.period,
    status: project.status?.split(" ·")[0],
  };
});

export default function ProjectsPage() {
  return (
    <main id="top">
      <section className="section section-first">
        <div className="section-head">
          <p className="label">(All work · {projects.length})</p>
          <h1 className="section-title">
            Things I&apos;ve <em>built</em>
          </h1>
        </div>
        <WorkIndex items={work} tiles={tiles} />
      </section>
      <Contact />
    </main>
  );
}
