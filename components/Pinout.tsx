import { profile } from "@/lib/profile";

/* A DIP-8 package whose pins are the ways to reach me. */

type Pin = { n: number; name: string; href?: string; external?: boolean };

const left: Pin[] = [
  { n: 1, name: "EMAIL", href: `mailto:${profile.email}` },
  { n: 2, name: "LINKEDIN", href: profile.linkedin, external: true },
  { n: 3, name: "GITHUB", href: profile.github, external: true },
  { n: 4, name: "GND" },
];
const right: Pin[] = [
  { n: 8, name: "VCC" },
  { n: 7, name: "RÉSUMÉ", href: "/Harshvardhan-Patil-Resume.pdf", external: true },
  { n: 6, name: "APP NOTES", href: "/projects" },
  { n: 5, name: "NC" },
];

const BODY_X = 150;
const BODY_W = 140;
const PIN_Y0 = 44;
const PIN_GAP = 34;

export default function Pinout() {
  const renderPin = (pin: Pin, i: number, side: "left" | "right") => {
    const y = PIN_Y0 + i * PIN_GAP;
    const x = side === "left" ? BODY_X - 34 : BODY_X + BODY_W;
    const labelX = side === "left" ? x - 8 : x + 42;
    const content = (
      <g className={pin.href ? "pin pin-live" : "pin"}>
        <rect height="12" rx="1" width="34" x={x} y={y - 6} />
        <text className="pin-number" textAnchor="middle" x={side === "left" ? BODY_X + 14 : BODY_X + BODY_W - 14} y={y + 4}>
          {pin.n}
        </text>
        <text className="pin-name" textAnchor={side === "left" ? "end" : "start"} x={labelX} y={y + 4}>
          {pin.name}
        </text>
      </g>
    );
    return pin.href ? (
      <a
        aria-label={pin.name}
        href={pin.href}
        key={pin.n}
        rel={pin.external ? "noreferrer" : undefined}
        target={pin.external ? "_blank" : undefined}
      >
        {content}
      </a>
    ) : (
      <g key={pin.n}>{content}</g>
    );
  };

  return (
    <figure className="pinout">
      <svg aria-label="Pin diagram with contact links" className="pinout-svg" role="group" viewBox="30 12 390 168">
        <rect className="pinout-body" height="150" rx="6" width={BODY_W} x={BODY_X} y="20" />
        <path className="pinout-notch" d={`M${BODY_X + BODY_W / 2 - 12} 20 a12 12 0 0 0 24 0`} />
        <circle className="pinout-dot" cx={BODY_X + 30} cy="36" r="3" />
        <text className="pinout-part" textAnchor="middle" x={BODY_X + BODY_W / 2} y="100">
          HP-2028
        </text>
        <text className="pinout-pkg" textAnchor="middle" x={BODY_X + BODY_W / 2} y="116">
          PDIP-8 · TOP VIEW
        </text>
        {left.map((pin, i) => renderPin(pin, i, "left"))}
        {right.map((pin, i) => renderPin(pin, i, "right"))}
      </svg>
    </figure>
  );
}
