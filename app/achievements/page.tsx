import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { achievements, extracurriculars } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Competition results, olympiads and recognitions.",
};

export default function AchievementsPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="04 / ACHIEVEMENTS" title="Along the way.">
        Team wins on the race track, and the maths, physics and chemistry
        olympiads that came before IIT Bombay.
      </PageIntro>

      <div className="stack-list">
        {achievements.map((item) => (
          <section className="achievement-row" key={item.title}>
            <span className="project-number">{item.year}</span>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
          </section>
        ))}
      </div>

      <section className="resume-section extra-block">
        <p className="eyebrow">Beyond engineering</p>
        <ul className="case-bullets">
          {extracurriculars.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
