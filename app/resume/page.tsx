import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import ResumeActions from "@/components/ResumeActions";
import { coursework, experience, profile, skillGroups } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Harshvardhan Patil — one-page engineering résumé.",
};

const resumePdfPath = "/Harshvardhan-Patil-Resume.pdf";
const cvPdfPath = "/Harshvardhan-Patil-CV.pdf";
const hasFile = (path: string) => existsSync(join(process.cwd(), "public", path.slice(1)));
const hasResumePdf = hasFile(resumePdfPath);
const hasCvPdf = hasFile(cvPdfPath);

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
    <main className="doc resume">
      <header className="resume-head">
        <div>
          <h1>Harshvardhan Patil</h1>
          <p>
            Electrical Engineering, IIT Bombay ·{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.linkedinLabel} ·{" "}
            {profile.githubLabel}
          </p>
        </div>
        <div className="resume-actions">
          {hasResumePdf && (
            <a className="btn btn-primary" download href={resumePdfPath}>
              Download résumé · 1 page
            </a>
          )}
          {hasCvPdf && (
            <a className="btn" download href={cvPdfPath}>
              Full CV · 2 pages
            </a>
          )}
          {!hasResumePdf && <ResumeActions />}
        </div>
      </header>

      <section className="resume-section">
        <h2>Education</h2>
        <div className="resume-entry">
          <h3>Indian Institute of Technology Bombay</h3>
          <span className="when">Jul 2024 – May 2028</span>
          <p>B.Tech. Electrical Engineering, Minor in Computer Science · CPI 8.26 / 10</p>
        </div>
      </section>

      <section className="resume-section">
        <h2>Experience</h2>
        {experience.map((item) => (
          <div className="resume-entry" key={item.role}>
            <h3>{item.role}</h3>
            <span className="when">{item.period}</span>
            <p>{item.organization}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h2>Selected projects</h2>
        {selected.map((project) => (
          <div className="resume-entry" key={project.slug}>
            <h3>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
            <span className="when">{project.period}</span>
            <p>{project.summary}</p>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h2>Achievements</h2>
        <div className="resume-entry">
          <ul>
            <li>Formula Student Portugal 2026 — 1st Overall, EV and Driverless Cup (IIT Bombay Racing)</li>
            <li>Formula Bharat 2026 — 3rd Overall, 1st Engineering Design (IIT Bombay Racing)</li>
            <li>STEMS 2024 Top 30 · INChO qualifier, top 531 of 40,000+ · NSEP 2023 Maharashtra State Topper</li>
            <li>Codewars 2025 — top 50 of 600+, team lead</li>
          </ul>
        </div>
      </section>

      <section className="resume-section">
        <h2>Skills</h2>
        {skillGroups.map((group) => (
          <div className="resume-skill" key={group.title}>
            <strong>{group.title}</strong>
            <span>{group.items.join(" · ")}</span>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h2>Coursework</h2>
        {coursework.map((group) => (
          <div className="resume-skill" key={group.area}>
            <strong>{group.area}</strong>
            <span>{group.items}</span>
          </div>
        ))}
      </section>

      <p className="resume-note">
        {hasResumePdf
          ? "Both PDFs are typeset in LaTeX from a single source. This page also prints cleanly."
          : "This page prints cleanly on A4 — use “Save as PDF”."}
      </p>
    </main>
  );
}
