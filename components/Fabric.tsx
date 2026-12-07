"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

/*
 * A 4×4 island-style FPGA fabric, drawn after ogFPGA: logic tiles (LUT4 + FF),
 * switch boxes where routing channels cross, and 32 I/O pads around the edge.
 * On load a configuration chain shifts through every tile; afterwards nets are
 * routed between pads and tiles. Each tile is a project.
 */

export type FabricTile = {
  code: string;
  title: string;
  summary: string;
  href: string;
  note: string;
};

const SIZE = 520;
const MARGIN = 60; // first tile offset
const PITCH = 110; // tile-to-tile pitch
const TILE = 70; // tile edge length
const N = 4;

const channel = (k: number) => MARGIN - (PITCH - TILE) / 2 + k * PITCH; // 40, 150, 260, 370, 480
const tileX = (c: number) => MARGIN + c * PITCH;
const tileY = (r: number) => MARGIN + r * PITCH;
const tileMid = (r: number) => tileY(r) + TILE / 2;

type Side = "left" | "top" | "right" | "bottom";
type Pad = { side: Side; pos: number; index: number };

const pads: Pad[] = [];
(["top", "right", "bottom", "left"] as Side[]).forEach((side) => {
  for (let k = 0; k < N; k += 1) {
    for (const offset of [20, 50]) {
      pads.push({ side, pos: MARGIN + k * PITCH + offset, index: pads.length });
    }
  }
});

function padRect(pad: Pad) {
  const w = pad.side === "left" || pad.side === "right" ? 12 : 8;
  const h = pad.side === "left" || pad.side === "right" ? 8 : 12;
  switch (pad.side) {
    case "left":
      return { x: 4, y: pad.pos - h / 2, w, h };
    case "right":
      return { x: SIZE - 16, y: pad.pos - h / 2, w, h };
    case "top":
      return { x: pad.pos - w / 2, y: 4, w, h };
    default:
      return { x: pad.pos - w / 2, y: SIZE - 16, w, h };
  }
}

type Point = [number, number];

function routeFromPad(pad: Pad, r: number, c: number, o: number): Point[] {
  const first = channel(0);
  const last = channel(N);
  const mid = tileMid(r);
  switch (pad.side) {
    case "left":
      return [
        [16, pad.pos],
        [first + o, pad.pos],
        [first + o, channel(r) + o],
        [channel(c) + o, channel(r) + o],
        [channel(c) + o, mid],
        [tileX(c), mid],
      ];
    case "top":
      return [
        [pad.pos, 16],
        [pad.pos, first + o],
        [channel(c) + o, first + o],
        [channel(c) + o, mid],
        [tileX(c), mid],
      ];
    case "right":
      return [
        [SIZE - 16, pad.pos],
        [last + o, pad.pos],
        [last + o, channel(r) + o],
        [channel(c + 1) + o, channel(r) + o],
        [channel(c + 1) + o, mid],
        [tileX(c) + TILE, mid],
      ];
    default:
      return [
        [pad.pos, SIZE - 16],
        [pad.pos, last + o],
        [channel(c + 1) + o, last + o],
        [channel(c + 1) + o, mid],
        [tileX(c) + TILE, mid],
      ];
  }
}

function routeBetweenTiles(r1: number, c1: number, r2: number, c2: number, o: number): Point[] {
  return [
    [tileX(c1) + TILE, tileMid(r1)],
    [channel(c1 + 1) + o, tileMid(r1)],
    [channel(c1 + 1) + o, channel(r2) + o],
    [channel(c2) + o, channel(r2) + o],
    [channel(c2) + o, tileMid(r2)],
    [tileX(c2), tileMid(r2)],
  ];
}

function toPath(points: Point[]) {
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
}

function pathLength(points: Point[]) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.abs(points[i][0] - points[i - 1][0]) + Math.abs(points[i][1] - points[i - 1][1]);
  }
  return Math.max(total, 1);
}

// Serpentine configuration chain through all tiles, like a JTAG-loaded bitstream.
const chainOrder: Array<[number, number]> = [];
for (let r = 0; r < N; r += 1) {
  for (let k = 0; k < N; k += 1) {
    chainOrder.push([r, r % 2 === 0 ? k : N - 1 - k]);
  }
}
const chainPoints: Point[] = [[16, tileMid(0)]];
chainOrder.forEach(([r, c]) => chainPoints.push([tileX(c) + TILE / 2, tileMid(r)]));
const chainPath = toPath(chainPoints);
const chainLength = (() => {
  let total = 0;
  for (let i = 1; i < chainPoints.length; i += 1) {
    total += Math.hypot(chainPoints[i][0] - chainPoints[i - 1][0], chainPoints[i][1] - chainPoints[i - 1][1]);
  }
  return Math.ceil(total);
})();
const chainIndex = new Map(chainOrder.map(([r, c], i) => [`${r}-${c}`, i]));

type Net = { id: number; d: string; len: number; target: number };

const NARROW = "(max-width: 700px)";
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

// Die-photo style callouts: [label, label anchor x, label y, target x, target y]
const notesLeft: Array<[string, number, number, number]> = [
  ["CONFIG CHAIN IN", 95, 16, 95],
  ["ROUTING CHANNEL", 205, 28, 205],
  ["I/O PAD ×32", 410, 10, 410],
];
const notesRight: Array<[string, number, number, number]> = [
  ["SWITCH BOX", 150, 495, 150],
  ["LOGIC TILE", 315, 460, 315],
  ["LUT4 → FF", 476, 438, 447],
];

const TRACKS = [-12, -6, 0, 6, 12];

export default function Fabric({ tiles }: { tiles: FabricTile[] }) {
  const [active, setActive] = useState<number | null>(null);
  const narrow = useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
  const annotate = !narrow;
  const [nets, setNets] = useState<Net[]>([]);
  const [hits, setHits] = useState<Record<number, number>>({});
  const figureRef = useRef<HTMLElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (figureRef.current) observer.observe(figureRef.current);

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    const spawn = () => {
      if (motion.matches || !visible || document.hidden) return;
      const target = Math.floor(Math.random() * Math.min(tiles.length, N * N));
      const r = Math.floor(target / N);
      const c = target % N;
      const o = TRACKS[Math.floor(Math.random() * TRACKS.length)];
      let points: Point[];
      if (Math.random() < 0.7) {
        points = routeFromPad(pads[Math.floor(Math.random() * pads.length)], r, c, o);
      } else {
        const source = Math.floor(Math.random() * N * N);
        const r1 = Math.floor(source / N);
        const c1 = source % N;
        if (c1 >= N - 1 || source === target) return;
        points = routeBetweenTiles(r1, c1, r, c, o);
      }
      const id = nextId.current++;
      setNets((current) => [...current.slice(-4), { id, d: toPath(points), len: pathLength(points), target }]);
      later(() => setHits((h) => ({ ...h, [target]: id })), 650);
      later(() => setNets((current) => current.filter((net) => net.id !== id)), 2900);
    };

    const start = setTimeout(() => {
      spawn();
      const interval = setInterval(spawn, 1100);
      timers.add(interval as unknown as ReturnType<typeof setTimeout>);
    }, 2200);

    return () => {
      clearTimeout(start);
      timers.forEach((t) => {
        clearTimeout(t);
        clearInterval(t as unknown as ReturnType<typeof setInterval>);
      });
      observer.disconnect();
    };
  }, [tiles.length]);

  const activeTile = active === null ? null : tiles[active];
  const activeRoute =
    active === null
      ? null
      : routeFromPad(pads[(N * 2 * 3) + Math.floor(active / N) * 2], Math.floor(active / N), active % N, 0);

  return (
    <figure className="fabric" ref={figureRef}>
      <svg
        aria-label="Interactive diagram of a 4 by 4 FPGA fabric. Each logic tile links to a project."
        className="fabric-svg"
        role="group"
        viewBox={annotate ? `-150 0 ${SIZE + 300} ${SIZE}` : `0 0 ${SIZE} ${SIZE}`}
      >
        <defs>
          <pattern height="10" id="fabric-grid" patternUnits="userSpaceOnUse" width="10">
            <path className="fabric-grid-line" d="M10 0H0V10" fill="none" />
          </pattern>
        </defs>
        <rect className="fabric-die" height={SIZE} width={SIZE} x="0" y="0" />
        <rect fill="url(#fabric-grid)" height={SIZE} width={SIZE} x="0" y="0" />

        {/* Routing channels: five tracks per channel */}
        <g className="fabric-tracks">
          {Array.from({ length: N + 1 }, (_, k) =>
            TRACKS.map((o) => (
              <g key={`${k}${o}`}>
                <line x1={channel(k) + o} x2={channel(k) + o} y1={channel(0) - 14} y2={channel(N) + 14} />
                <line x1={channel(0) - 14} x2={channel(N) + 14} y1={channel(k) + o} y2={channel(k) + o} />
              </g>
            )),
          )}
        </g>

        {/* Switch boxes */}
        <g className="fabric-sb">
          {Array.from({ length: N + 1 }, (_, i) =>
            Array.from({ length: N + 1 }, (_, j) => (
              <rect height="30" key={`${i}-${j}`} rx="2" width="30" x={channel(i) - 15} y={channel(j) - 15} />
            )),
          )}
        </g>

        {/* I/O pads */}
        <g className="fabric-pads">
          {pads.map((pad) => {
            const rect = padRect(pad);
            return <rect height={rect.h} key={pad.index} width={rect.w} x={rect.x} y={rect.y} />;
          })}
        </g>

        {/* Configuration chain */}
        <path
          className="fabric-chain"
          d={chainPath}
          style={{ ["--chain-len" as string]: chainLength } as CSSProperties}
        />

        {/* Live nets */}
        <g className="fabric-nets">
          {nets.map((net) => (
            <g key={net.id} style={{ ["--len" as string]: net.len } as CSSProperties}>
              <path className="net-trace" d={net.d} />
              <path className="net-pulse" d={net.d} />
            </g>
          ))}
          {activeRoute && (
            <g key={`active-${active}`} style={{ ["--len" as string]: pathLength(activeRoute) } as CSSProperties}>
              <path className="net-trace net-active" d={toPath(activeRoute)} />
              <path className="net-pulse net-active-pulse" d={toPath(activeRoute)} />
            </g>
          )}
        </g>

        {/* Logic tiles */}
        {Array.from({ length: N * N }, (_, i) => {
          const r = Math.floor(i / N);
          const c = i % N;
          const tile = tiles[i];
          const x = tileX(c);
          const y = tileY(r);
          const order = chainIndex.get(`${r}-${c}`) ?? 0;
          const className = [
            "fabric-tile",
            active === i ? "is-active" : "",
            tile ? "" : "is-empty",
          ].join(" ");

          const body = (
            <g className={className} style={{ animationDelay: `${300 + order * 85}ms` }}>
              <rect className="tile-box" height={TILE} rx="3" width={TILE} x={x} y={y} />
              {hits[i] !== undefined && (
                <rect className="tile-flash" height={TILE} key={hits[i]} rx="3" width={TILE} x={x} y={y} />
              )}
              <text className="tile-site" x={x + 5} y={y + 11}>
                X{c}Y{r}
              </text>
              <text className="tile-code" textAnchor="middle" x={x + TILE / 2} y={y + 40}>
                {tile?.code ?? "YOU?"}
              </text>
              <rect className="tile-cell" height="9" width="20" x={x + 10} y={y + 52} />
              <rect className="tile-cell" height="9" width="12" x={x + 36} y={y + 52} />
              <line className="tile-wire" x1={x + 30} x2={x + 36} y1={y + 56.5} y2={y + 56.5} />
              <text className="tile-cell-label" x={x + 12} y={y + 59}>
                LUT4
              </text>
              <text className="tile-cell-label" x={x + 38} y={y + 59}>
                FF
              </text>
            </g>
          );

          const href = tile?.href ?? "#ordering";
          return (
            <Link
              aria-label={tile ? `${tile.title}: ${tile.summary}` : "Empty tile: reserved for your team"}
              href={href}
              key={i}
              onBlur={() => setActive(null)}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {body}
            </Link>
          );
        })}

        <text className="fabric-label" x="26" y={SIZE - 24}>
          HP-2028 · 4×4 CLB · 32 I/O
        </text>

        {annotate && (
          <g aria-hidden="true" className="fabric-notes">
            {notesLeft.map(([label, y, tx, ty]) => (
              <g key={label}>
                <text textAnchor="end" x={-14} y={y + 3.5}>
                  {label}
                </text>
                <line x1={-10} x2={0} y1={y} y2={y} />
                <polyline className="on-die" points={`0,${y} ${Math.max(4, tx - 24)},${y} ${tx},${ty}`} />
                <circle cx={tx} cy={ty} r="2.6" />
              </g>
            ))}
            {notesRight.map(([label, y, tx, ty]) => (
              <g key={label}>
                <text x={SIZE + 14} y={y + 3.5}>
                  {label}
                </text>
                <line x1={SIZE + 10} x2={SIZE} y1={y} y2={y} />
                <polyline className="on-die" points={`${SIZE},${y} ${Math.min(SIZE - 4, tx + 24)},${y} ${tx},${ty}`} />
                <circle cx={tx} cy={ty} r="2.6" />
              </g>
            ))}
          </g>
        )}
      </svg>

      <figcaption className="fabric-caption">
        <p className="fabric-title">Simplified Block Diagram</p>
        <div className="fabric-readout" aria-live="polite">
          {activeTile ? (
            <>
              <span className="readout-site">
                X{(active ?? 0) % N}Y{Math.floor((active ?? 0) / N)} · {activeTile.note}
              </span>
              <span>
                <strong>{activeTile.title}.</strong> {activeTile.summary}
              </span>
            </>
          ) : active !== null ? (
            <>
              <span className="readout-site">
                X{active % N}Y{Math.floor(active / N)} · unprogrammed
              </span>
              <span>
                <strong>Reserved.</strong> This tile is waiting for whatever your team is building. See
                Ordering Information.
              </span>
            </>
          ) : (
            <>
              <span className="readout-site">16 sites · 15 programmed</span>
              <span>Each logic tile is a project. Point at one to route a net to it; click to open its application note.</span>
            </>
          )}
          <span className="fabric-status">
            <span aria-hidden="true" className="status-led" />
            DONE
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
