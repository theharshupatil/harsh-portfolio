import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import ResumeActions from "@/components/ResumeActions";
import { coursework, experience, profile, skillGroups } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé",
  description: "A concise, printable engineering résumé.",
};

const resumePdfPath = "/Harshvardhan-Patil-Resume.pdf";
const hasResumePdf = existsSync(
  join(process.cwd(), "public", resumePdfPath.slice(1))
);

const resumeProjects = [
  "sfp-snoop",
  "ogfpga",
  "standard-cell-library",
  "cache-prefetching-replacement",
  "clock-data-recovery",
  "systolic-array-tpu",
  "ai-for-qkd",
];

export default function ResumePage() {
  const selected = resumeProjects
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <main className="page-shell resume-page">
      <div className="resume-topline">
        <PageIntro eyebrow="06 / RÉSUMÉ" title="Harshvardhan Patil">
          {`Electrical Engineering · IIT Bombay · ${profile.email}`}
        </PageIntro>
        <div className="resume-actions">
          <ResumeActions />
          {hasResumePdf && (
            <a className="text-link" download href={resumePdfPath}>
              Download PDF <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <section className="resume-section">
        <p className="eyebrow">Education</p>
        <div className="resume-entry">
          <div>
            <h2>Indian Institute of Technology Bombay</h2>
            <p>B.Tech. Electrical Engineering, Minor in Computer Science · CPI 8.26 / 10</p>
          </div>
          <span>Jul 2024 – May 2028</span>
        </div>
      </section>

      <section className="resume-section">
        <p className="eyebrow">Experience</p>
        {experience.map((item) => (
          <div className="resume-entry" key={item.role}>
            <div>
              <h2>{item.role}</h2>
              <p>{item.organization}</p>
              <ul className="resume-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <span>{item.period}</span>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <p className="eyebrow">Selected projects</p>
        {selected.map((project) => (
          <div className="resume-entry" key={project.slug}>
            <div>
              <h2>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p>{project.summary}</p>
            </div>
            <span>
              {project.period}
              <br />
              {project.context.split("·")[0]}
            </span>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <p className="eyebrow">Achievements</p>
        <ul className="resume-points resume-focus-list">
          <li>Formula Student Portugal 2026 — 1st Overall, EV and Driverless Cup (IIT Bombay Racing)</li>
          <li>Formula Bharat 2026 — 3rd Overall, 1st Engineering Design (IIT Bombay Racing)</li>
          <li>Top 30, STEMS 2024 · INChO qualifier, top 531 of 40,000+ · NSEP Maharashtra State Topper 2023</li>
          <li>Codewars 2025 — top 50 of 600+, team lead</li>
        </ul>
      </section>

      <section className="resume-section">
        <p className="eyebrow">Skills</p>
        {skillGroups.map((group) => (
          <div className="resume-entry resume-skill" key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.items.join(" · ")}</p>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <p className="eyebrow">Coursework</p>
        {coursework.map((group) => (
          <div className="resume-entry resume-skill" key={group.area}>
            <h2>{group.area}</h2>
            <p>{group.items}</p>
          </div>
        ))}
      </section>

      <p className="resume-note">
        {hasResumePdf
          ? "A PDF copy is available above. This page is also formatted for printing."
          : "This page is formatted for printing — use “Print this page” to save a PDF."}
      </p>
    </main>
  );
}
