import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description:
    "Harshvardhan Patil — Electrical Engineering at IIT Bombay, working on FPGAs, VLSI, computer architecture and embedded systems.",
};

const facts = [
  { label: "Studying", value: "B.Tech Electrical Engineering, minor in Computer Science, IIT Bombay (2024 – 2028)" },
  { label: "CPI", value: "8.26 / 10" },
  { label: "Research", value: "High-Speed ICs & Communication Systems Lab, Prof. Shalabh Gupta" },
  { label: "Team", value: "IIT Bombay Racing — Accumulator Management System" },
  { label: "From", value: "Nanded, Maharashtra" },
];

export default function AboutPage() {
  return (
    <main className="page-shell about-page">
      <PageIntro eyebrow="01 / ABOUT" title="Logic, made physical.">
        I&apos;m Harshvardhan Patil, a third-year Electrical Engineering student
        at IIT Bombay. I think of myself as a computer architecture, FPGA and
        digital design person who isn&apos;t afraid of a soldering iron.
      </PageIntro>

      <div className="about-body">
        <div>
          <p className="about-statement">
            I like the whole path from an idea to working silicon: write the
            RTL, close timing, route the layout — then put it on a board and
            watch it talk to the real world.
          </p>
          <dl className="fact-list">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-notes">
          <section>
            <p className="eyebrow">01 — Silicon and FPGAs</p>
            <p>
              I&apos;ve taken an FPGA fabric of my team&apos;s own design to a
              routed 65 nm layout, built a standard-cell library from
              transistors up, and I&apos;m now writing FPGA logic that reads
              optical diagnostics for a research lab.{" "}
              <Link className="inline-link" href="/projects">See the projects</Link>.
            </p>
          </section>
          <section>
            <p className="eyebrow">02 — Architecture</p>
            <p>
              I care about where performance actually comes from: prefetchers
              and replacement policies in ChampSim, cache-tiled kernels under
              perf, and a systolic array to see how much of an accelerator is
              just moving data around.
            </p>
          </section>
          <section>
            <p className="eyebrow">03 — Hardware that ships</p>
            <p>
              On IIT Bombay Racing I design the battery management system for a
              Formula Student electric car — boards, firmware and cell models —
              and in 2026 the team won Formula Student Portugal outright.{" "}
              <Link className="inline-link" href="/experience">More on that</Link>.
            </p>
          </section>
          <section>
            <p className="eyebrow">04 — How I work</p>
            <p>
              Make the system observable first, then let measurements settle
              the argument. The most interesting results are usually the ones
              where a good idea made things slower.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
