/*
 * Career as a digital timing diagram.
 * Time runs Jan 2023 → Jun 2027. "Z" (high impedance) means "not yet connected".
 */

const START_YEAR = 2023;
const MONTHS = 54;
const LABEL_W = 150;
const X0 = 170;
const X1 = 985;
const ROW_H = 54;
const TOP = 46;
const HI = 12; // offset from row middle to high/low rail

const t = (year: number, month: number) =>
  X0 + (((year - START_YEAR) * 12 + (month - 1)) / MONTHS) * (X1 - X0);

type Segment = { from: number; to: number; label?: string; z?: boolean };
type Pulse = { at: number; title: string; label?: string };

type Dimension = { from: number; to: number; label: string };

type Row =
  | { kind: "clock"; name: string }
  | { kind: "bus"; name: string; segments: Segment[]; dimension?: Dimension }
  | { kind: "pulses"; name: string; pulses: Pulse[] };

const NOW = t(2026, 12);

const rows: Row[] = [
  { kind: "clock", name: "CLK" },
  {
    kind: "bus",
    name: "EDU[ ]",
    segments: [
      { from: t(2023, 1), to: t(2024, 7), label: "CLASS XII · NANDED" },
      { from: t(2024, 7), to: X1, label: "B.TECH EE + CS MINOR · IIT BOMBAY" },
    ],
  },
  {
    kind: "bus",
    name: "IITB_RACING",
    segments: [
      { from: t(2023, 1), to: t(2025, 3), z: true },
      { from: t(2025, 3), to: t(2026, 12), label: "AMS DESIGN ENGINEER" },
      { from: t(2026, 12), to: X1, label: "SENIOR" },
    ],
    dimension: { from: t(2025, 3), to: t(2026, 12), label: "t(JR→SR) = 21 mo" },
  },
  {
    kind: "bus",
    name: "RESEARCH",
    segments: [
      { from: t(2023, 1), to: t(2026, 10), z: true },
      { from: t(2026, 10), to: X1, label: "S. GUPTA LAB" },
    ],
  },
  {
    kind: "pulses",
    name: "SHIP",
    pulses: [
      { at: t(2024, 4), title: "Apr 2024: Quadcopter UAV and wireless joystick" },
      { at: t(2025, 7), title: "Jul 2025: Codewars decision engine" },
      { at: t(2025, 10), title: "Oct 2025: AI for Quantum Key Distribution" },
      { at: t(2025, 11), title: "Nov 2025: 8-bit RISC processor; Digital Circuits Lab" },
      { at: t(2026, 4), title: "Apr 2026: Bare-metal I2C driver stack (8051)" },
      { at: t(2026, 10), title: "Oct 2026: Rotary inverted pendulum, LQR balance" },
      {
        at: t(2026, 11),
        label: "×5",
        title:
          "Nov 2026: ogFPGA (65 nm), standard-cell library + Brent-Kung adder, cache prefetching + replacement, 10 Gbps CDR, ECG front-end",
      },
    ],
  },
  {
    kind: "pulses",
    name: "WIN",
    pulses: [
      { at: t(2023, 6), label: "NSEP · NSEC", title: "2023: NSEP Maharashtra State Topper; NSEC National Top 1%" },
      { at: t(2024, 3), label: "STEMS · INChO", title: "2024: STEMS Top 30; INChO qualifier, top 531 of 40,000+" },
      { at: t(2025, 7), label: "CODEWARS", title: "2025: Codewars, top 50 of 600+, team lead" },
      {
        at: t(2026, 7),
        label: "FS PORTUGAL",
        title: "Jul 2026: Formula Student Portugal: 1st Overall, EV and Driverless Cup (IIT Bombay Racing)",
      },
    ],
  },
];

const HEIGHT = TOP + rows.length * ROW_H + 34;

function busPath(segment: Segment, mid: number) {
  const s = 5; // transition slope
  const { from, to } = segment;
  const top = mid - HI;
  const bottom = mid + HI;
  return `M${from} ${mid} L${from + s} ${top} L${to - s} ${top} L${to} ${mid} L${to - s} ${bottom} L${from + s} ${bottom} Z`;
}

export default function TimingDiagram() {
  const years = [2023, 2024, 2025, 2026, 2027];

  return (
    <figure className="timing">
      <div className="timing-scroll">
        <svg
          aria-label="Career timing diagram from 2023 to mid 2027"
          className="timing-svg"
          role="img"
          viewBox={`0 0 1000 ${HEIGHT}`}
        >
          <defs>
            <marker id="dim-arrow" markerHeight="6" markerWidth="6" orient="auto-start-reverse" refX="5" refY="3" viewBox="0 0 6 6">
              <path d="M0 0 L6 3 L0 6 z" fill="currentColor" />
            </marker>
          </defs>

          {/* Time axis */}
          {years.map((year) => {
            const x = t(year, 1);
            return (
              <g className="timing-axis" key={year}>
                <line x1={x} x2={x} y1={TOP - 14} y2={HEIGHT - 24} />
                <text x={x + 4} y={TOP - 20}>
                  {year}
                </text>
              </g>
            );
          })}

          {/* NOW cursor */}
          <g className="timing-now">
            <line x1={NOW} x2={NOW} y1={TOP - 14} y2={HEIGHT - 22} />
            <rect height="16" rx="2" width="38" x={NOW - 19} y={HEIGHT - 22} />
            <text textAnchor="middle" x={NOW} y={HEIGHT - 10}>
              NOW
            </text>
          </g>

          {rows.map((row, index) => {
            const mid = TOP + index * ROW_H + ROW_H / 2;
            return (
              <g key={row.name}>
                <text className="timing-name" x="10" y={mid + 4}>
                  {row.name}
                </text>
                <line className="timing-row-rule" x1={LABEL_W} x2={X1} y1={mid + ROW_H / 2} y2={mid + ROW_H / 2} />

                {row.kind === "clock" && (
                  <path
                    className="timing-wave"
                    d={(() => {
                      let d = `M${X0} ${mid + HI}`;
                      for (let q = 0; q < MONTHS / 3; q += 1) {
                        const a = X0 + ((q * 3) / MONTHS) * (X1 - X0);
                        const b = X0 + ((q * 3 + 1.5) / MONTHS) * (X1 - X0);
                        const c = X0 + (((q + 1) * 3) / MONTHS) * (X1 - X0);
                        d += ` L${a} ${mid + HI} L${a} ${mid - HI} L${b} ${mid - HI} L${b} ${mid + HI} L${c} ${mid + HI}`;
                      }
                      return d;
                    })()}
                  />
                )}

                {row.kind === "bus" &&
                  row.segments.map((segment) =>
                    segment.z ? (
                      <g key={segment.from}>
                        <line className="timing-z" x1={segment.from} x2={segment.to} y1={mid} y2={mid} />
                        <text className="timing-z-label" x={segment.from + 6} y={mid - 5}>
                          Z
                        </text>
                      </g>
                    ) : (
                      <g key={segment.from}>
                        <path className="timing-bus" d={busPath(segment, mid)} />
                        {segment.label && (
                          <text className="timing-bus-label" x={segment.from + 10} y={mid + 4}>
                            {segment.label}
                          </text>
                        )}
                      </g>
                    ),
                  )}

                {row.kind === "bus" && row.dimension && (
                  <g className="timing-dim">
                    <line x1={row.dimension.from} x2={row.dimension.from} y1={mid + 13} y2={mid + 24} />
                    <line x1={row.dimension.to} x2={row.dimension.to} y1={mid + 13} y2={mid + 24} />
                    <line
                      markerEnd="url(#dim-arrow)"
                      markerStart="url(#dim-arrow)"
                      x1={row.dimension.from + 1}
                      x2={row.dimension.to - 1}
                      y1={mid + 19}
                      y2={mid + 19}
                    />
                    <rect
                      className="timing-dim-bg"
                      height="12"
                      width={row.dimension.label.length * 5.9 + 10}
                      x={(row.dimension.from + row.dimension.to) / 2 - (row.dimension.label.length * 5.9 + 10) / 2}
                      y={mid + 13}
                    />
                    <text textAnchor="middle" x={(row.dimension.from + row.dimension.to) / 2} y={mid + 22.5}>
                      {row.dimension.label}
                    </text>
                  </g>
                )}

                {row.kind === "pulses" && (
                  <>
                    <line className="timing-wave" x1={X0} x2={X1} y1={mid + HI} y2={mid + HI} />
                    {row.pulses.map((pulse) => (
                      <g className="timing-pulse" key={pulse.at}>
                        <title>{pulse.title}</title>
                        <path
                          className="timing-wave timing-pulse-edge"
                          d={`M${pulse.at - 3} ${mid + HI} L${pulse.at - 3} ${mid - HI} L${pulse.at + 3} ${mid - HI} L${pulse.at + 3} ${mid + HI}`}
                        />
                        <rect fill="transparent" height={HI * 2 + 8} width="18" x={pulse.at - 9} y={mid - HI - 4} />
                        {pulse.label && (
                          <text className="timing-pulse-label" x={pulse.at + 7} y={mid - 3}>
                            {pulse.label}
                          </text>
                        )}
                      </g>
                    ))}
                  </>
                )}
              </g>
            );
          })}


        </svg>
      </div>
      <figcaption className="figure-caption">
        Figure 6-1. Career Timing, Jan 2023 to Jun 2027. One CLK cycle = one quarter; Z = not yet connected. Hover a pulse for details.
      </figcaption>
    </figure>
  );
}
