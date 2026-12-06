import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { experience, teamResults } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Research in Prof. Shalabh Gupta's lab, the accumulator management system at IIT Bombay Racing, and mentoring.",
};

export default function ExperiencePage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="02 / EXPERIENCE" title="Where the work happens.">
        A research lab, a Formula Student team and a few people I get to teach.
      </PageIntro>

      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-row" key={item.role}>
            <div className="experience-meta">
              <p className="eyebrow">{item.period}</p>
            </div>
            <div className="experience-main">
              <h2>{item.role}</h2>
              <p className="experience-org">{item.organization}</p>
              <p>{item.summary}</p>
              <ul className="case-bullets">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {item.projectSlug && (
                <Link className="text-link" href={`/projects/${item.projectSlug}`}>
                  Read the case study <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      <section aria-labelledby="results-title" className="results-block">
        <p className="eyebrow">IIT Bombay Racing · 2026 season</p>
        <h2 id="results-title">Team results</h2>
        <div className="results-grid">
          {teamResults.map((result) => (
            <div className="result-card" key={result.event}>
              <p className="eyebrow">{result.date}</p>
              <h3>{result.event}</h3>
              <p>{result.result}</p>
              {result.note && <p className="result-note">{result.note}</p>}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
