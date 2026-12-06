import Link from "next/link";
import Hero from "@/components/Hero";
import { featuredProjects } from "@/lib/projects";

const stats = [
  { value: "1st", label: "Overall at Formula Student Portugal 2026, EV and Driverless, with IIT Bombay Racing" },
  { value: "65 nm", label: "Routed layout of a 4×4 FPGA fabric meeting 100 MHz" },
  { value: "15+", label: "Projects across FPGA, VLSI, architecture, embedded and analog" },
  { value: "8.26", label: "CPI, B.Tech Electrical Engineering with a CS minor" },
];

const now = [
  {
    label: "Research",
    text: "FPGA closed-loop alignment controller for a free-space optical link, Prof. Shalabh Gupta's lab",
    href: "/projects/fso-alignment-controller",
  },
  {
    label: "Building",
    text: "sfp_snoop — reading SFP+ optical diagnostics straight from FPGA fabric",
    href: "/projects/sfp-snoop",
  },
  {
    label: "Leading",
    text: "Five juniors on the accumulator management system at IIT Bombay Racing",
    href: "/experience",
  },
  {
    label: "Mentoring",
    text: "“Compression Is Intelligence” at WiDS 6.0, Analytics Club",
    href: "/experience",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <div className="home-sections">
        <section aria-label="Highlights" className="stat-grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.value}>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="featured-title" className="home-block">
          <div className="home-block-head">
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-title">Four things I&apos;m proud of.</h2>
          </div>
          <div className="feature-grid">
            {featuredProjects.map((project) => (
              <Link className="feature-card" href={`/projects/${project.slug}`} key={project.slug}>
                <p className="eyebrow">{project.discipline}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="feature-meta">
                  {project.period}
                  {project.status ? ` · ${project.status}` : ""}
                </span>
                <span aria-hidden="true" className="feature-arrow">↗</span>
              </Link>
            ))}
          </div>
          <Link className="text-link home-all-link" href="/projects">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <section aria-labelledby="now-title" className="home-block">
          <div className="home-block-head">
            <p className="eyebrow">Now · Dec 2026</p>
            <h2 id="now-title">What I&apos;m working on.</h2>
          </div>
          <ul className="now-list">
            {now.map((item) => (
              <li key={item.label}>
                <span className="now-label">{item.label}</span>
                <Link href={item.href}>{item.text}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
