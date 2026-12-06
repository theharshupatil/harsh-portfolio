import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects across FPGA and digital design, VLSI, computer architecture, embedded systems, analog and ML.",
};

export default function ProjectsPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="03 / SELECTED WORK" title="Built to understand.">
        From an FPGA fabric routed in 65 nm to a battery management system on a
        race car. Grouped by field, newest first within each.
      </PageIntro>
      <Projects />
    </main>
  );
}
