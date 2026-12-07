import Link from "next/link";
import Fabric, { type FabricTile } from "@/components/Fabric";
import Pinout from "@/components/Pinout";
import TimingDiagram from "@/components/TimingDiagram";
import { achievements, experience, profile, skillGroups } from "@/lib/profile";
import { categories, noteNumber, projects } from "@/lib/projects";

const tiles: FabricTile[] = projects.map((project) => ({
  code: project.code,
  title: project.title,
  summary: project.summary,
  href: `/projects/${project.slug}`,
  note: noteNumber(project.slug),
}));

const features = [
  {
    lead: "RTL-to-layout FPGA fabric",
    text: "4×4 island-style FPGA taken to a routed TSMC 65 nm layout meeting 100 MHz",
    slug: "ogfpga",
  },
  {
    lead: "Optical power, read from fabric",
    text: "SFP+ diagnostics over I2C with no soft CPU and no vendor IP; testbenches mutation-tested against 7 bugs",
    slug: "sfp-snoop",
  },
  {
    lead: "Closed-loop laser alignment",
    text: "FPGA controller for a free-space optical link, in Prof. Shalabh Gupta's lab",
    slug: "fso-alignment-controller",
  },
  {
    lead: "Race-proven battery management",
    text: "AMS boards, firmware and SoC estimation for the IIT Bombay Racing EV that won FS Portugal 2026 outright",
    slug: "iitb-racing-ams",
  },
  {
    lead: "Silicon from the transistor up",
    text: "Sky130 standard cells sized, laid out and DRC/LVS-clean; 16-bit Brent-Kung adder to sign-off",
    slug: "standard-cell-library",
  },
  {
    lead: "Memory-system architecture",
    text: "Signature Path Prefetcher and instruction-aware RRIP in ChampSim",
    slug: "cache-prefetching-replacement",
  },
];

const applications = [
  "FPGA design, including low-latency systems",
  "Digital and ASIC design, RTL to GDS",
  "Computer architecture and accelerators",
  "Embedded systems and board bring-up",
  "High-speed communication hardware research",
];

const deviceInfo = [
  ["Part number", "HP-2028"],
  ["Package", "B.Tech Electrical Engineering, minor in CS · IIT Bombay"],
  ["Lifecycle", "Jul 2024 – May 2028 (3rd year)"],
  ["CPI", "8.26 / 10"],
  ["Origin", "Nanded, Maharashtra · operating in Mumbai"],
];

const ratings = [
  ["Bugs deliberately injected into own testbenches", "7", "all caught"],
  ["Projects running concurrently", "8", "see §5, §6"],
  ["Operating temperature", "Mumbai monsoon", "Nanded summer"],
];

const toc = [
  ["features", "1", "Features"],
  ["applications", "2", "Applications"],
  ["description", "3", "Description"],
  ["timing", "4", "Timing diagram"],
  ["functional", "5", "Functional description"],
  ["notes", "6", "Application notes"],
  ["characteristics", "7", "Electrical characteristics"],
  ["conditions", "8", "Recommended operating conditions"],
  ["ratings", "9", "Absolute maximum ratings"],
  ["pinout", "10", "Pin configuration"],
  ["revisions", "11", "Revision history"],
];

function SectionHeading({ id, n, children }: { id: string; n: string; children: string }) {
  return (
    <h2 className="ds-h2" id={id}>
      <span className="ds-num">{n}</span>
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <main className="ds">
      {/* ───────── Page 1 ───────── */}
      <section aria-labelledby="name" className="ds-page1">
        <div className="ds-docbar">
          <span>HP-2028</span>
          <span>SLHP001 · DECEMBER 2026</span>
          <span className="ds-status">
            <span aria-hidden="true" className="status-led" /> ACTIVE · Open to Summer 2027 internships
          </span>
        </div>

        <div className="ds-hero">
          <div className="ds-hero-copy">
            <p className="ds-kicker">Electrical Engineering · IIT Bombay</p>
            <h1 id="name">Harshvardhan Patil</h1>
            <p className="ds-partline">
              <span className="ds-partno">HP-2028</span> RTL-to-Layout Digital Designer with Integrated FPGA,
              Computer-Architecture and Embedded-Systems Peripherals
            </p>
            <p className="ds-lede">
              I design digital hardware — FPGAs, processors and the silicon under them — and the embedded
              systems that put it to work. Right now I&apos;m building an FPGA controller that keeps two
              lasers aligned across a free-space optical link.
            </p>
            <div className="ds-actions">
              <a className="btn btn-primary" href="#pinout">
                Request samples
              </a>
              <a className="btn" href="/Harshvardhan-Patil-Resume.pdf" rel="noreferrer" target="_blank">
                Résumé PDF
              </a>
              <a className="btn" href={profile.github} rel="noreferrer" target="_blank">
                GitHub ↗
              </a>
            </div>
            <dl className="ds-quick">
              <div>
                <dt>Racing</dt>
                <dd>FS Portugal 2026 · 1st overall</dd>
              </div>
              <div>
                <dt>Silicon</dt>
                <dd>65 nm FPGA fabric · 100 MHz</dd>
              </div>
              <div>
                <dt>Research</dt>
                <dd>Free-space optics · FPGA</dd>
              </div>
            </dl>
          </div>
          <Fabric tiles={tiles} />
        </div>
      </section>

      <div className="ds-body">
        <nav aria-label="Datasheet contents" className="ds-toc">
          <p className="ds-toc-title">Table of contents</p>
          <ol>
            {toc.map(([id, n, label]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{n}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="ds-content">
          {/* 1–3: the classic page-one trio */}
          <div className="ds-trio">
            <section>
              <SectionHeading id="features" n="1">
                Features
              </SectionHeading>
              <ul className="ds-features">
                {features.map((feature) => (
                  <li key={feature.lead}>
                    <Link href={`/projects/${feature.slug}`}>
                      <strong>{feature.lead}</strong>
                      <span>{feature.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <div>
              <section>
                <SectionHeading id="applications" n="2">
                  Applications
                </SectionHeading>
                <ul className="ds-apps">
                  {applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section>
                <SectionHeading id="description" n="3">
                  Description
                </SectionHeading>
                <p className="ds-p">
                  The HP-2028 is a third-year Electrical Engineering undergraduate at IIT Bombay with a minor
                  in Computer Science. It operates across the full digital stack: Verilog and VHDL at the
                  top, standard cells and routed layouts at the bottom, with embedded firmware and PCBs on the
                  side. It has been field-tested on a Formula Student race car and in a research lab.
                </p>
                <p className="ds-p ds-human">
                  In plainer words: I like knowing how a thing works all the way down, and then building it.
                </p>
                <table className="ds-table ds-table-compact">
                  <caption>Device information</caption>
                  <tbody>
                    {deviceInfo.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          </div>

          <section>
            <SectionHeading id="timing" n="4">
              Timing diagram
            </SectionHeading>
            <TimingDiagram />
          </section>

          <section>
            <SectionHeading id="functional" n="5">
              Functional description
            </SectionHeading>
            <div className="ds-blocks">
              {experience.map((item, i) => (
                <article className="ds-block" key={item.role}>
                  <h3>
                    <span className="ds-num-sub">5.{i + 1}</span>
                    {item.role}
                  </h3>
                  <p className="ds-block-meta">
                    {item.organization} · {item.period}
                  </p>
                  <p className="ds-p">{item.summary}</p>
                  <ul className="ds-bullets">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {item.projectSlug && (
                    <Link className="ds-link" href={`/projects/${item.projectSlug}`}>
                      See {noteNumber(item.projectSlug)} →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="notes" n="6">
              Application notes
            </SectionHeading>
            <p className="ds-p">
              Every project, written up like an app note: what problem it solves, how it works, and what it
              taught me. Grouped by domain.
            </p>
            {categories.map((category) => {
              const items = projects.filter((project) => project.category === category);
              if (items.length === 0) return null;
              return (
                <div className="ds-notes-group" key={category}>
                  <h3 className="ds-h3">{category}</h3>
                  <ul className="ds-notes">
                    {items.map((project) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}`}>
                          <span className="note-no">{noteNumber(project.slug)}</span>
                          <span className="note-title">
                            <strong>{project.title}</strong>
                            <span>{project.summary}</span>
                          </span>
                          <span className="note-date">
                            {project.period}
                            {project.status ? <em>{project.status}</em> : null}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>

          <section>
            <SectionHeading id="characteristics" n="7">
              Electrical characteristics
            </SectionHeading>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <caption>Over operating conditions, unless otherwise noted</caption>
                <thead>
                  <tr>
                    <th scope="col">Parameter</th>
                    <th scope="col">Test conditions</th>
                    <th scope="col">Year</th>
                  </tr>
                </thead>
                <tbody>
                  {achievements.map((item) => (
                    <tr key={item.title}>
                      <th scope="row">{item.title}</th>
                      <td>{item.detail}</td>
                      <td className="mono">{item.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <SectionHeading id="conditions" n="8">
              Recommended operating conditions
            </SectionHeading>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th scope="col">Domain</th>
                    <th scope="col">Toolchain</th>
                  </tr>
                </thead>
                <tbody>
                  {skillGroups.map((group) => (
                    <tr key={group.title}>
                      <th scope="row">{group.title}</th>
                      <td>
                        <ul className="chip-list">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <SectionHeading id="ratings" n="9">
              Absolute maximum ratings
            </SectionHeading>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th scope="col">Parameter</th>
                    <th scope="col">Min</th>
                    <th scope="col">Max</th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.map(([parameter, min, max]) => (
                    <tr key={parameter}>
                      <th scope="row">{parameter}</th>
                      <td className="mono">{min}</td>
                      <td className="mono">{max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ds-footnote">
              (1) Stresses beyond those listed under Absolute Maximum Ratings may cause the device to start
              another side project.
            </p>
          </section>

          <section>
            <SectionHeading id="pinout" n="10">
              Pin configuration and functions
            </SectionHeading>
            <div className="ds-pinout">
              <Pinout />
              <div className="ds-table-wrap">
                <table className="ds-table">
                  <thead>
                    <tr>
                      <th scope="col">Pin</th>
                      <th scope="col">Name</th>
                      <th scope="col">I/O</th>
                      <th scope="col">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1</td>
                      <td className="mono">EMAIL</td>
                      <td className="mono">I/O</td>
                      <td>
                        <a className="ds-link" href={`mailto:${profile.email}`}>
                          {profile.email}
                        </a>{" "}
                        — fastest path, usually answered within a day or two
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">2</td>
                      <td className="mono">LINKEDIN</td>
                      <td className="mono">I/O</td>
                      <td>
                        <a className="ds-link" href={profile.linkedin} rel="noreferrer" target="_blank">
                          {profile.linkedinLabel}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">3</td>
                      <td className="mono">GITHUB</td>
                      <td className="mono">O</td>
                      <td>
                        <a className="ds-link" href={profile.github} rel="noreferrer" target="_blank">
                          {profile.githubLabel}
                        </a>{" "}
                        — RTL, testbenches and tools
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">7</td>
                      <td className="mono">RÉSUMÉ</td>
                      <td className="mono">O</td>
                      <td>
                        <a className="ds-link" href="/Harshvardhan-Patil-Resume.pdf" rel="noreferrer" target="_blank">
                          Résumé, 1 page (PDF)
                        </a>{" "}
                        ·{" "}
                        <a className="ds-link" href="/Harshvardhan-Patil-CV.pdf" rel="noreferrer" target="_blank">
                          full CV, 2 pages
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">8</td>
                      <td className="mono">VCC</td>
                      <td className="mono">P</td>
                      <td>Curiosity. Do not disconnect.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading id="revisions" n="11">
              Revision history
            </SectionHeading>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Revision</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">Dec 2026</td>
                    <td className="mono">*</td>
                    <td>Initial public release. Added AN-001 sfp_snoop. Configuration chain verified.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <aside className="ds-notice">
            <strong>IMPORTANT NOTICE</strong> This datasheet describes a person, not a product. Specifications
            are typical, tested at room temperature, and subject to change as more projects ship. No warranty
            is made as to sleep schedule.
          </aside>
        </div>
      </div>
    </main>
  );
}
