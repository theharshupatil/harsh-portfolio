import Clock from "@/components/Clock";
import Contact from "@/components/Contact";
import Fabric, { type FabricTile } from "@/components/Fabric";
import TimingDiagram from "@/components/TimingDiagram";
import WordReveal from "@/components/WordReveal";
import WorkIndex, { type WorkItem } from "@/components/WorkIndex";
import { experience, skillGroups } from "@/lib/profile";
import { noteNumber, projects } from "@/lib/projects";

const tiles: FabricTile[] = projects.map((project) => ({
  code: project.code,
  title: project.title,
  summary: project.summary,
  href: `/projects/${project.slug}`,
  note: noteNumber(project.slug),
}));

const yearOf = (period: string) => {
  const years = period.match(/20\d\d/g);
  return years ? years[years.length - 1] : period;
};

const work: WorkItem[] = projects.map((project) => ({
  slug: project.slug,
  title: project.title,
  discipline: project.category,
  year: yearOf(project.period),
  status: project.status?.split(" ·")[0],
}));

const wins = [
  { figure: "1st", what: "Overall, Formula Student Portugal 2026", detail: "EV and Driverless Cup, with IIT Bombay Racing" },
  { figure: "3rd", what: "Overall, Formula Bharat 2026", detail: "and 1st in Engineering Design" },
  { figure: "Top 30", what: "STEMS 2024", detail: "Scholastic Test of Excellence in Mathematical Sciences" },
  { figure: "#1", what: "NSEP 2023, Maharashtra", detail: "State topper, National Standard Exam in Physics" },
  { figure: "Top 50", what: "Codewars 2025", detail: "of 600+ teams, as team lead" },
];

export default function Home() {
  return (
    <main id="top">
      {/* ───────── Hero ───────── */}
      <section className="hero">
        <div aria-hidden="true" className="hero-die">
          <Fabric interactive={false} label="" tiles={tiles} />
        </div>
        <div aria-hidden="true" className="hero-vignette" />

        <div className="hero-top">
          <span>Electrical Engineering, IIT Bombay</span>
          <span>
            Mumbai <Clock /> IST
          </span>
        </div>

        <h1 className="hero-name">
          <span className="hero-line-1">Harshvardhan</span>
          <span className="hero-line-2">
            Patil<em>,</em>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-pitch">
            I design <em>digital hardware</em>, from RTL to routed silicon, and the boards that put it to work.
          </p>
          <ul className="hero-tags">
            <li>FPGA</li>
            <li>VLSI</li>
            <li>Computer architecture</li>
            <li>Embedded</li>
          </ul>
          <a className="hero-scroll" href="#about">
            Scroll
          </a>
        </div>
      </section>

      {/* ───────── Statement ───────── */}
      <section className="statement" id="about">
        <p className="label">(About)</p>
        <WordReveal text="I'm twenty, in my third year at IIT Bombay. I write Verilog, close timing, route layouts, then go *solder* the board the thing runs on. This year our car won Formula Student Portugal. My part of it was the *battery* system." />
      </section>

      {/* ───────── Now ───────── */}
      <section className="now">
        <p className="label" data-reveal>
          (Right now)
        </p>
        <div className="now-grid">
          <p data-reveal>
            Building an <em>FPGA controller</em> that keeps two lasers locked onto each other across a
            free-space optical link, in Prof. Shalabh Gupta&apos;s lab.
          </p>
          <p data-reveal>
            Leading the junior design engineers on the battery management system for IIT Bombay Racing&apos;s next car.
          </p>
        </div>
      </section>

      {/* ───────── Work ───────── */}
      <section className="section" id="work">
        <div className="section-head" data-reveal>
          <p className="label">(Selected work · {projects.length})</p>
          <h2 className="section-title">
            Things I&apos;ve <em>built</em>
          </h2>
        </div>
        <WorkIndex items={work} tiles={tiles} />
      </section>

      {/* ───────── Experience ───────── */}
      <section className="section" id="experience">
        <div className="section-head" data-reveal>
          <p className="label">(Experience)</p>
          <h2 className="section-title">
            Where the <em>hours</em> go
          </h2>
        </div>
        <div className="roles">
          {experience.map((item) => (
            <article className="role" data-reveal key={item.role}>
              <div className="role-side">
                <p className="role-when">{item.period}</p>
                <p className="role-org">{item.organization}</p>
              </div>
              <div className="role-main">
                <h3>{item.role}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── Timeline ───────── */}
      <section className="section" id="timeline">
        <div className="section-head" data-reveal>
          <p className="label">(Timeline)</p>
          <h2 className="section-title">
            Four years, as a <em>waveform</em>
          </h2>
        </div>
        <div data-reveal>
          <TimingDiagram />
        </div>
      </section>

      {/* ───────── Wins ───────── */}
      <section className="section" id="wins">
        <div className="section-head" data-reveal>
          <p className="label">(Results)</p>
          <h2 className="section-title">
            On the <em>scoreboard</em>
          </h2>
        </div>
        <ol className="wins">
          {wins.map((win) => (
            <li data-reveal key={win.what}>
              <span className="win-figure">{win.figure}</span>
              <span className="win-what">{win.what}</span>
              <span className="win-detail">{win.detail}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Toolbox ───────── */}
      <section className="section" id="toolbox">
        <div className="section-head" data-reveal>
          <p className="label">(Toolbox)</p>
          <h2 className="section-title">
            What I <em>reach</em> for
          </h2>
        </div>
        <dl className="tools">
          {skillGroups.map((group) => (
            <div data-reveal key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items.join(" / ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Contact />
    </main>
  );
}
