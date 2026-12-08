import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import { coursework, experience, profile, skillGroups } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Harshvardhan Patil, engineering résumé, with PDF downloads.",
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
    <main id="top">
      <section className="section section-first cv">
        <div className="section-head">
          <p className="label">(Résumé)</p>
          <h1 className="section-title">
            The <em>paper</em> version
          </h1>
        </div>
        <div className="cv-actions">
          <a className="pill-link" download href="/Harshvardhan-Patil-Resume.pdf">
            Download résumé <span>1 page, PDF</span>
          </a>
          <a className="pill-link" download href="/Harshvardhan-Patil-CV.pdf">
            Download full CV <span>2 pages, PDF</span>
          </a>
        </div>

        <div className="cv-block">
          <h2>Education</h2>
          <div>
            <div className="cv-row">
              <strong>Indian Institute of Technology Bombay</strong>
              <span>Jul 2024 – May 2028</span>
            </div>
            <p>B.Tech. Electrical Engineering, Minor in Computer Science. CPI 8.26 / 10.</p>
          </div>
        </div>

        <div className="cv-block">
          <h2>Experience</h2>
          <div>
            {experience.map((item) => (
              <div className="cv-item" key={item.role}>
                <div className="cv-row">
                  <strong>{item.role}</strong>
                  <span>{item.period}</span>
                </div>
                <p className="cv-org">{item.organization}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-block">
          <h2>Projects</h2>
          <div>
            {selected.map((project) => (
              <div className="cv-item" key={project.slug}>
                <div className="cv-row">
                  <strong>
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </strong>
                  <span>{project.period}</span>
                </div>
                <p>{project.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-block">
          <h2>Results</h2>
          <ul>
            <li>Formula Student Portugal 2026: 1st Overall, EV and Driverless Cup (IIT Bombay Racing)</li>
            <li>Formula Bharat 2026: 3rd Overall, 1st Engineering Design (IIT Bombay Racing)</li>
            <li>STEMS 2024 Top 30. INChO qualifier, top 531 of 40,000+. NSEP 2023 Maharashtra State Topper.</li>
            <li>Codewars 2025: top 50 of 600+, team lead</li>
          </ul>
        </div>

        <div className="cv-block">
          <h2>Skills</h2>
          <div>
            {skillGroups.map((group) => (
              <p className="cv-skill" key={group.title}>
                <strong>{group.title}.</strong> {group.items.join(", ")}
              </p>
            ))}
          </div>
        </div>

        <div className="cv-block">
          <h2>Coursework</h2>
          <div>
            {coursework.map((group) => (
              <p className="cv-skill" key={group.area}>
                <strong>{group.area}.</strong> {group.items}
              </p>
            ))}
          </div>
        </div>

        <p className="cv-contact">
          {profile.email} · {profile.linkedinLabel} · {profile.githubLabel}
        </p>
      </section>
      <Contact />
    </main>
  );
}
