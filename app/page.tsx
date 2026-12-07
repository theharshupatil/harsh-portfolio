import Link from "next/link";
import type { ReactNode } from "react";
import Fabric, { type FabricTile } from "@/components/Fabric";
import Pinout from "@/components/Pinout";
import Sheet from "@/components/Sheet";
import TimingDiagram from "@/components/TimingDiagram";
import { experience, profile, skillGroups } from "@/lib/profile";
import { categories, noteNumber, projects } from "@/lib/projects";

const tiles: FabricTile[] = projects.map((project) => ({
  code: project.code,
  title: project.title,
  summary: project.summary,
  href: `/projects/${project.slug}`,
  note: noteNumber(project.slug),
}));

/* ───────── page 1 content ───────── */

const features: Array<{ text: string; slug?: string; sub?: string[] }> = [
  {
    text: "4×4 island-style FPGA fabric taken from RTL to a routed TSMC 65 nm layout at 100 MHz",
    slug: "ogfpga",
  },
  {
    text: "SFP+ optical power read straight from FPGA fabric",
    slug: "sfp-snoop",
    sub: ["No soft CPU, no vendor IP", "Testbenches mutation-tested against 7 injected bugs"],
  },
  {
    text: "Closed-loop laser alignment for a free-space optical link, Prof. Shalabh Gupta's lab",
    slug: "fso-alignment-controller",
  },
  {
    text: "Battery management for a Formula Student EV",
    slug: "iitb-racing-ams",
    sub: ["KiCad boards, STM32 + FreeRTOS firmware", "Kalman-filter state-of-charge estimation"],
  },
  {
    text: "Sky130 standard cells, DRC/LVS-clean, and a 16-bit adder to sign-off",
    slug: "standard-cell-library",
  },
  {
    text: "Signature-path prefetching and instruction-aware RRIP in ChampSim",
    slug: "cache-prefetching-replacement",
  },
];

const applications = [
  "FPGA design, including low-latency trading systems",
  "Digital and ASIC design, RTL to GDS",
  "Computer architecture and accelerators",
  "Embedded systems and board bring-up",
  "High-speed communication hardware research",
];

/* ───────── specifications ───────── */

const absMax: Array<[string, string, string, string]> = [
  ["Bugs deliberately injected into own testbenches", "", "7", "bugs"],
  ["Projects running concurrently", "", "8", "projects"],
  ["Operating temperature", "Mumbai monsoon", "Nanded summer", ""],
];

// PARAMETER, TEST CONDITIONS, MIN, TYP, MAX, UNIT
const electrical: Array<[string, string, string, string, string, string]> = [
  ["Formula Student Portugal, overall", "EV and Driverless Cup, team, Jul 2026", "", "1", "", "place"],
  ["Formula Student Portugal, engineering design", "Team, Jul 2026", "", "1", "", "place"],
  ["Formula Bharat, overall", "Team, 2026", "", "3", "", "place"],
  ["Formula Bharat, engineering design", "Team, 2026", "", "1", "", "place"],
  ["NSEP", "Maharashtra, 2023", "", "1", "", "state rank"],
  ["NSEC", "All India, 2023", "", "", "1", "% (top)"],
  ["INChO qualification", "40,000+ candidates, 2024", "", "", "531", "rank"],
  ["STEMS", "2024", "", "", "30", "rank"],
  ["Codewars", "600+ competitors, team lead, 2025", "", "", "50", "rank"],
  ["CPI", "136 credits, Nov 2026", "", "8.26", "10", ""],
];

const tocLeft: Array<[string, string, number, boolean?]> = [
  ["features", "1 Features", 1],
  ["applications", "2 Applications", 1],
  ["description", "3 Description", 1],
  ["revisions", "4 Revision History", 2],
  ["pins", "5 Pin Configuration and Functions", 3],
  ["specifications", "6 Specifications", 4],
  ["abs-max", "6.1 Absolute Maximum Ratings", 4, true],
  ["recommended", "6.2 Recommended Operating Conditions", 4, true],
  ["electrical", "6.3 Electrical Characteristics", 4, true],
  ["timing", "6.4 Timing Diagram", 4, true],
];
const tocRight: Array<[string, string, number, boolean?]> = [
  ["detailed", "7 Detailed Description", 5],
  ["overview", "7.1 Overview", 5, true],
  ["feature-description", "7.2 Feature Description", 5, true],
  ["application", "8 Application and Implementation", 6],
  ["notes", "8.1 Application Notes", 6, true],
  ["support", "9 Device and Documentation Support", 7],
  ["ordering", "10 Mechanical, Packaging, and Orderable Information", 7],
];

function H2({ id, children }: { id: string; children: string }) {
  return (
    <h2 className="h2" id={id}>
      {children}
    </h2>
  );
}

function H3({ id, children }: { id?: string; children: string }) {
  return (
    <h3 className="h3" id={id}>
      {children}
    </h3>
  );
}

function Toc({ items }: { items: Array<[string, string, number, boolean?]> }) {
  return (
    <ol className="toc">
      {items.map(([id, label, page, sub]) => (
        <li className={sub ? "toc-sub" : ""} key={id}>
          <a href={`#${id}`}>
            <span className="toc-label">{label}</span>
            <span aria-hidden="true" className="toc-dots" />
            <span className="toc-page">{page}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

const icon = {
  folder: <path d="M1.5 4.5h5l1.5 2h6.5v7.5h-13z" />,
  buy: (
    <>
      <path d="M1 2h2.2l1.8 8.5h8L15 4.5H4.1" />
      <circle cx="6" cy="13.5" r="1.1" />
      <circle cx="12" cy="13.5" r="1.1" />
    </>
  ),
  doc: (
    <>
      <path d="M3 1.5h7l3 3v10H3z" />
      <path d="M5.5 7.5h5M5.5 10h5M5.5 12.5h3" />
    </>
  ),
  tools: <path d="M10.5 1.8a3.4 3.4 0 0 0-3 4.6L2 11.9 4.1 14l5.5-5.5a3.4 3.4 0 0 0 4.6-3L12.3 7.4 10.6 5.7 12.6 3.6a3.4 3.4 0 0 0-2.1-1.8z" />,
  people: (
    <>
      <circle cx="5.5" cy="5" r="2.2" />
      <circle cx="11.5" cy="5.8" r="1.8" />
      <path d="M1.5 14c.3-3 1.8-4.6 4-4.6s3.7 1.6 4 4.6M10 9.6c2.4-.4 4.2 1 4.5 4.4" />
    </>
  ),
};

function FolderButton({
  href,
  glyph,
  children,
  external,
}: {
  href: string;
  glyph: keyof typeof icon;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className="folder-btn"
      href={href}
      rel={external ? "noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16">
        {icon[glyph]}
      </svg>
      <span>{children}</span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="doc-stack">
      {/* ════════════ PAGE 1 ════════════ */}
      <Sheet className="sheet-first" page={1}>
        <div className="p1-band">
          <p className="p1-maker">
            Harshvardhan
            <br />
            Patil
          </p>
          <nav aria-label="Quick links" className="folder-row">
            <FolderButton glyph="folder" href="/projects">
              Product
              <br />
              Folder
            </FolderButton>
            <FolderButton glyph="buy" href="#ordering">
              Sample &amp;
              <br />
              Buy
            </FolderButton>
            <FolderButton external glyph="doc" href="/Harshvardhan-Patil-Resume.pdf">
              Technical
              <br />
              Documents
            </FolderButton>
            <FolderButton external glyph="tools" href={profile.github}>
              Tools &amp;
              <br />
              Software
            </FolderButton>
            <FolderButton glyph="people" href={`mailto:${profile.email}`}>
              Support &amp;
              <br />
              Community
            </FolderButton>
          </nav>
        </div>

        <div className="p1-meta">
          <span>
            <strong>HP-2028</strong>
          </span>
          <span>SLHP001 – DECEMBER 2026</span>
        </div>

        <h1 className="p1-title">
          <span className="p1-part">HP-2028</span> RTL-to-Layout Digital Designer With Integrated FPGA,
          Computer-Architecture and Embedded-Systems Peripherals
        </h1>

        <div className="p1-cols">
          <div>
            <H2 id="features">1 Features</H2>
            <ul className="features">
              {features.map((feature) => (
                <li key={feature.text}>
                  {feature.slug ? <Link href={`/projects/${feature.slug}`}>{feature.text}</Link> : feature.text}
                  {feature.sub && (
                    <ul>
                      {feature.sub.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <H2 id="applications">2 Applications</H2>
            <ul className="features">
              {applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <H2 id="description">3 Description</H2>
            <p>
              The HP-2028 is a third-year Electrical Engineering undergraduate at IIT Bombay with a minor in
              Computer Science. It covers the digital stack from Verilog and VHDL down to standard cells and
              routed layout, with embedded firmware and PCBs on the side.
            </p>
            <p>
              The device has been field-tested on the IIT Bombay Racing car, which won Formula Student Portugal
              outright in 2026, and is currently deployed in a high-speed communication systems lab, building
              FPGA control for a free-space optical link.
            </p>
            <p>
              In plainer words: I like knowing how a thing works all the way down, and then building it.
            </p>

            <table className="tbl tbl-info">
              <caption>
                Device Information<sup>(1)</sup>
              </caption>
              <thead>
                <tr>
                  <th>Part number</th>
                  <th>Package</th>
                  <th>Body size (nom)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>HP-2028</td>
                  <td>B.Tech EE + CS minor, IIT Bombay</td>
                  <td>2024 – 2028</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              (1) For all available packages, see the orderable addendum at the end of the datasheet.
            </p>
          </div>
        </div>

        <figure className="figure figure-fabric">
          <Fabric tiles={tiles} />
        </figure>

        <p className="production">
          An IMPORTANT NOTICE at the end of this data sheet addresses availability, warranty, changes, and sleep
          schedule. PRODUCTION DATA.
        </p>
      </Sheet>

      {/* ════════════ PAGE 2 ════════════ */}
      <Sheet page={2}>
        <h2 className="h2 h2-plain">Table of Contents</h2>
        <div className="toc-cols">
          <Toc items={tocLeft} />
          <Toc items={tocRight} />
        </div>

        <H2 id="revisions">4 Revision History</H2>
        <p className="note">NOTE: Page numbers for previous revisions may differ from page numbers in the current version.</p>
        <table className="tbl">
          <thead>
            <tr>
              <th>Date</th>
              <th>Revision</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>December 2026</td>
              <td className="c">*</td>
              <td>
                Initial release. Added AN-001 (sfp_snoop). Senior role in IIT Bombay Racing AMS. Research
                position in Prof. Shalabh Gupta&apos;s lab.
              </td>
            </tr>
            <tr>
              <td>July 2026</td>
              <td className="c">–</td>
              <td>Preliminary. Formula Student Portugal 1st overall (team). Summer of Science completed.</td>
            </tr>
          </tbody>
        </table>
      </Sheet>

      {/* ════════════ PAGE 3 ════════════ */}
      <Sheet page={3}>
        <H2 id="pins">5 Pin Configuration and Functions</H2>
        <figure className="figure figure-pinout">
          <Pinout />
          <figcaption>Figure 5-1. P Package, 8-Pin PDIP (Top View)</figcaption>
        </figure>

        <table className="tbl">
          <caption>Table 5-1. Pin Functions</caption>
          <thead>
            <tr>
              <th className="c">No.</th>
              <th>Name</th>
              <th className="c">
                I/O<sup>(1)</sup>
              </th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="c">1</td>
              <td className="mono">EMAIL</td>
              <td className="c">I/O</td>
              <td>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>. Fastest path; usually answered within a
                day or two.
              </td>
            </tr>
            <tr>
              <td className="c">2</td>
              <td className="mono">LINKEDIN</td>
              <td className="c">I/O</td>
              <td>
                <a href={profile.linkedin} rel="noreferrer" target="_blank">
                  {profile.linkedinLabel}
                </a>
              </td>
            </tr>
            <tr>
              <td className="c">3</td>
              <td className="mono">GITHUB</td>
              <td className="c">O</td>
              <td>
                <a href={profile.github} rel="noreferrer" target="_blank">
                  {profile.githubLabel}
                </a>
                . RTL, testbenches and tools.
              </td>
            </tr>
            <tr>
              <td className="c">4</td>
              <td className="mono">GND</td>
              <td className="c">G</td>
              <td>Ground. Nanded, Maharashtra.</td>
            </tr>
            <tr>
              <td className="c">5</td>
              <td className="mono">NC</td>
              <td className="c">–</td>
              <td>No internal connection. Reserved for a future pin.</td>
            </tr>
            <tr>
              <td className="c">6</td>
              <td className="mono">APP NOTES</td>
              <td className="c">O</td>
              <td>
                <Link href="/projects">Application notes</Link>, one per project.
              </td>
            </tr>
            <tr>
              <td className="c">7</td>
              <td className="mono">RÉSUMÉ</td>
              <td className="c">O</td>
              <td>
                <a href="/Harshvardhan-Patil-Resume.pdf" rel="noreferrer" target="_blank">
                  1-page résumé (PDF)
                </a>
                ;{" "}
                <a href="/Harshvardhan-Patil-CV.pdf" rel="noreferrer" target="_blank">
                  2-page CV (PDF)
                </a>
                .
              </td>
            </tr>
            <tr>
              <td className="c">8</td>
              <td className="mono">VCC</td>
              <td className="c">P</td>
              <td>Supply. Curiosity; do not disconnect.</td>
            </tr>
          </tbody>
        </table>
        <p className="note">(1) I = input, O = output, I/O = input or output, G = ground, P = power.</p>
      </Sheet>

      {/* ════════════ PAGE 4 ════════════ */}
      <Sheet page={4}>
        <H2 id="specifications">6 Specifications</H2>

        <H3 id="abs-max">6.1 Absolute Maximum Ratings</H3>
        <p className="note">over operating free-air temperature range (unless otherwise noted)<sup>(1)</sup></p>
        <table className="tbl">
          <thead>
            <tr>
              <th>Parameter</th>
              <th className="c">Min</th>
              <th className="c">Max</th>
              <th className="c">Unit</th>
            </tr>
          </thead>
          <tbody>
            {absMax.map(([parameter, min, max, unit]) => (
              <tr key={parameter}>
                <td>{parameter}</td>
                <td className="c">{min}</td>
                <td className="c">{max}</td>
                <td className="c">{unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          (1) Stresses beyond those listed under Absolute Maximum Ratings may cause the device to start another
          side project.
        </p>

        <H3 id="recommended">6.2 Recommended Operating Conditions</H3>
        <table className="tbl">
          <thead>
            <tr>
              <th>Domain</th>
              <th>Toolchain</th>
            </tr>
          </thead>
          <tbody>
            {skillGroups.map((group) => (
              <tr key={group.title}>
                <td className="nowrap">{group.title}</td>
                <td>{group.items.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <H3 id="electrical">6.3 Electrical Characteristics</H3>
        <p className="note">over recommended operating conditions (unless otherwise noted)</p>
        <div className="tbl-scroll">
          <table className="tbl">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Test conditions</th>
                <th className="c">Min</th>
                <th className="c">Typ</th>
                <th className="c">Max</th>
                <th className="c">Unit</th>
              </tr>
            </thead>
            <tbody>
              {electrical.map(([parameter, conditions, min, typ, max, unit]) => (
                <tr key={parameter}>
                  <td>{parameter}</td>
                  <td>{conditions}</td>
                  <td className="c">{min}</td>
                  <td className="c">{typ}</td>
                  <td className="c">{max}</td>
                  <td className="c">{unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H3 id="timing">6.4 Timing Diagram</H3>
        <TimingDiagram />
      </Sheet>

      {/* ════════════ PAGE 5 ════════════ */}
      <Sheet page={5}>
        <H2 id="detailed">7 Detailed Description</H2>
        <H3 id="overview">7.1 Overview</H3>
        <p>
          The HP-2028 runs four functional blocks in parallel: a research post, a Formula Student
          electrical team, a mentoring role and a self-study track. Each block is described below. Where a block
          has its own application note, the note number is given.
        </p>

        <H3 id="feature-description">7.2 Feature Description</H3>
        {experience.map((item, i) => (
          <section className="block" key={item.role}>
            <h4 className="h4">
              7.2.{i + 1} {item.role}
            </h4>
            <p className="block-meta">
              {item.organization}. {item.period}.
            </p>
            <p>{item.summary}</p>
            <ul className="features">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {item.projectSlug && (
              <p className="block-ref">
                See <Link href={`/projects/${item.projectSlug}`}>{noteNumber(item.projectSlug)}</Link>.
              </p>
            )}
          </section>
        ))}
      </Sheet>

      {/* ════════════ PAGE 6 ════════════ */}
      <Sheet page={6}>
        <H2 id="application">8 Application and Implementation</H2>
        <aside className="ti-note">
          <strong>NOTE</strong>
          <p>
            Information in the following applications sections is part of the HP-2028 component specification,
            and the author does warrant its accuracy or completeness. Each note links to the full write-up.
          </p>
        </aside>

        <H3 id="notes">8.1 Application Notes</H3>
        {categories.map((category) => {
          const items = projects.filter((project) => project.category === category);
          if (items.length === 0) return null;
          return (
            <div className="notes-group" key={category}>
              <h4 className="h4">{category}</h4>
              <table className="tbl tbl-notes">
                <tbody>
                  {items.map((project) => (
                    <tr key={project.slug}>
                      <td className="nowrap mono">
                        <Link href={`/projects/${project.slug}`}>{noteNumber(project.slug)}</Link>
                      </td>
                      <td>
                        <Link className="notes-title" href={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                        <span className="notes-summary">{project.summary}</span>
                      </td>
                      <td className="nowrap notes-date">
                        {project.period}
                        {project.status ? <em>{project.status}</em> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </Sheet>

      {/* ════════════ PAGE 7 ════════════ */}
      <Sheet page={7}>
        <H2 id="support">9 Device and Documentation Support</H2>
        <H3>9.1 Documentation Support</H3>
        <p>For related documentation, see the following:</p>
        <ul className="features">
          <li>
            <a href="/Harshvardhan-Patil-Resume.pdf" rel="noreferrer" target="_blank">
              Harshvardhan Patil, 1-page résumé
            </a>{" "}
            (PDF)
          </li>
          <li>
            <a href="/Harshvardhan-Patil-CV.pdf" rel="noreferrer" target="_blank">
              Harshvardhan Patil, full curriculum vitae
            </a>{" "}
            (PDF, 2 pages)
          </li>
          <li>
            <Link href="/projects">HP-2028 application notes</Link>, AN-001 to AN-{String(projects.length).padStart(3, "0")}
          </li>
        </ul>

        <H3>9.2 Receiving Notification of Documentation Updates</H3>
        <p>
          To receive notification of documentation updates, follow{" "}
          <a href={profile.github} rel="noreferrer" target="_blank">
            {profile.githubLabel}
          </a>{" "}
          and click <em>Watch</em> on a repository.
        </p>

        <H3>9.3 Support Resources</H3>
        <p>
          Questions about internships, research or FPGA and silicon work go to{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a> or{" "}
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          .
        </p>

        <H3>9.4 Trademarks</H3>
        <p>All trademarks are the property of their respective owners.</p>

        <H2 id="ordering">10 Mechanical, Packaging, and Orderable Information</H2>
        <p>
          The following page includes mechanical, packaging, and orderable information. This information is the
          most current data available for the designated device.
        </p>

        <p className="addendum-head">
          <strong>PACKAGE OPTION ADDENDUM</strong>
          <span>7-Dec-2026</span>
        </p>
        <div className="tbl-scroll">
          <table className="tbl tbl-addendum">
            <caption>Packaging Information</caption>
            <thead>
              <tr>
                <th>Orderable device</th>
                <th>
                  Status<sup>(1)</sup>
                </th>
                <th>Package type</th>
                <th className="c">Pins</th>
                <th className="c">Package qty</th>
                <th>
                  Eco plan<sup>(2)</sup>
                </th>
                <th>Op temp (°C)</th>
                <th>Device marking</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono">
                  <a href={`mailto:${profile.email}?subject=HP-2028-S27%20sample%20request`}>HP-2028-S27</a>
                </td>
                <td>ACTIVE</td>
                <td>Summer 2027 internship</td>
                <td className="c">8</td>
                <td className="c">1</td>
                <td>RoHS &amp; Green</td>
                <td>0 to 45</td>
                <td className="mono">HP2028</td>
              </tr>
              <tr>
                <td className="mono">HP-2028-FT</td>
                <td>PREVIEW</td>
                <td>Full-time, from 2028</td>
                <td className="c">8</td>
                <td className="c">1</td>
                <td>RoHS &amp; Green</td>
                <td>0 to 45</td>
                <td className="mono">HP2028</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="note">
          (1) The marketing status values are defined as follows: ACTIVE: product device recommended for new
          designs. PREVIEW: device has been announced but is not in production.
          <br />
          (2) RoHS &amp; Green: runs on chai, contains no lead.
        </p>
        <p className="order-cta">
          To request samples, write to <a href={`mailto:${profile.email}?subject=HP-2028-S27%20sample%20request`}>{profile.email}</a>.
        </p>

        <aside className="important">
          <strong>IMPORTANT NOTICE AND DISCLAIMER</strong>
          <p>
            This datasheet describes a person, not a product. Specifications are typical, measured at room
            temperature, and subject to change as more projects ship. The author provides this information as
            is and warrants that every number in it is real. No warranty is made as to sleep schedule.
          </p>
        </aside>
      </Sheet>
    </main>
  );
}
