import type { Metadata } from "next";
import Link from "next/link";
import ResumeActions from "@/components/ResumeActions";
import Sheet from "@/components/Sheet";
import { coursework, experience, profile, skillGroups } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Harshvardhan Patil, one-page engineering résumé, with PDF downloads.",
};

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
    <main className="doc-stack">
      <Sheet className="resume-sheet" docline="RÉSUMÉ – DECEMBER 2026" page={1} part="Harshvardhan Patil">
        <h1 className="cv-name">Harshvardhan Patil</h1>
        <p className="cv-contact">
          Electrical Engineering, IIT Bombay · <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{" "}
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            {profile.linkedinLabel}
          </a>{" "}
          ·{" "}
          <a href={profile.github} rel="noreferrer" target="_blank">
            {profile.githubLabel}
          </a>
        </p>
        <div className="cv-downloads">
          <a download href="/Harshvardhan-Patil-Resume.pdf">
            Download résumé, 1 page (PDF)
          </a>
          <a download href="/Harshvardhan-Patil-CV.pdf">
            Download full CV, 2 pages (PDF)
          </a>
          <ResumeActions />
        </div>

        <h2 className="cv-section">Education</h2>
        <div className="cv-entry">
          <div className="cv-row">
            <strong>Indian Institute of Technology Bombay</strong>
            <span className="cv-when">Jul 2024 – May 2028</span>
          </div>
          <div className="cv-sub">B.Tech. Electrical Engineering, Minor in Computer Science · CPI 8.26 / 10</div>
        </div>

        <h2 className="cv-section">Experience</h2>
        {experience.map((item) => (
          <div className="cv-entry" key={item.role}>
            <div className="cv-row">
              <strong>{item.role}</strong>
              <span className="cv-when">{item.period}</span>
            </div>
            <div className="cv-sub">{item.organization}</div>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2 className="cv-section">Selected projects</h2>
        {selected.map((project) => (
          <div className="cv-entry" key={project.slug}>
            <div className="cv-row">
              <strong>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </strong>
              <span className="cv-when">{project.period}</span>
            </div>
            <div>{project.summary}</div>
          </div>
        ))}

        <h2 className="cv-section">Achievements</h2>
        <div className="cv-entry">
          <ul>
            <li>Formula Student Portugal 2026: 1st Overall, EV and Driverless Cup (IIT Bombay Racing)</li>
            <li>Formula Bharat 2026: 3rd Overall, 1st Engineering Design (IIT Bombay Racing)</li>
            <li>STEMS 2024 Top 30 · INChO qualifier, top 531 of 40,000+ · NSEP 2023 Maharashtra State Topper</li>
            <li>Codewars 2025: top 50 of 600+, team lead</li>
          </ul>
        </div>

        <h2 className="cv-section">Skills</h2>
        {skillGroups.map((group) => (
          <div className="cv-skill" key={group.title}>
            <strong>{group.title}:</strong> {group.items.join(", ")}
          </div>
        ))}

        <h2 className="cv-section">Coursework</h2>
        {coursework.map((group) => (
          <div className="cv-skill" key={group.area}>
            <strong>{group.area}:</strong> {group.items}
          </div>
        ))}
      </Sheet>
    </main>
  );
}
