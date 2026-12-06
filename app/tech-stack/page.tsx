import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { skillGroups } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Tech stack",
  description: "Languages, EDA tools, boards and environments I work with.",
};

export default function TechStackPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="05 / TOOLS & ENVIRONMENTS" title="Tools are a means.">
        Every tool here has been used on a project on this site, from RTL
        simulators to sign-off in Innovus.
      </PageIntro>

      <div className="stack-list">
        {skillGroups.map((group, i) => (
          <section className="stack-row" key={group.title}>
            <span className="project-number">{String(i + 1).padStart(2, "0")}</span>
            <div className="stack-main">
              <h2>{group.title}</h2>
              <ul className="stack-items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <p>{group.note}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
