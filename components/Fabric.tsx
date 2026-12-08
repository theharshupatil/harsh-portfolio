"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * A 4×4 island-style FPGA fabric, drawn after ogFPGA: logic tiles (LUT4 + FF),
 * switch boxes where routing channels cross, and 32 I/O pads around the edge.
 * A configuration chain shifts through every tile on load; afterwards nets are
 * routed between pads and tiles. Each tile is a project.
 *
 * ambient     – route random nets in the background
 * interactive – tiles are links; hovering one routes a net to it
 * active      – externally selected tile (e.g. from the work index)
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

const TRACKS = [-12, -6, 0, 6, 12];

export default function Fabric({
  tiles,
  ambient = true,
  interactive = true,
  active = null,
  onActive,
  className = "",
  label = "Interactive FPGA fabric. Each logic tile links to a project.",
}: {
  tiles: FabricTile[];
  ambient?: boolean;
  interactive?: boolean;
  active?: number | null;
  onActive?: (index: number | null) => void;
  className?: string;
  label?: string;
}) {
  const [nets, setNets] = useState<Net[]>([]);
  const [hits, setHits] = useState<Record<number, number>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    if (!ambient) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (rootRef.current) observer.observe(rootRef.current);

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

    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      spawn();
      interval = setInterval(spawn, 1150);
    }, 2200);

    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
      timers.forEach((t) => clearTimeout(t));
      observer.disconnect();
    };
  }, [ambient, tiles.length]);

  const activeRoute =
    active === null
      ? null
      : routeFromPad(pads[N * 2 * 3 + Math.floor(active / N) * 2], Math.floor(active / N), active % N, 0);

  return (
    <div className={`fabric ${className}`} ref={rootRef}>
      <svg aria-label={label} className="fabric-svg" role="group" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <defs>
          <pattern height="10" id="fabric-grid" patternUnits="userSpaceOnUse" width="10">
            <path className="fabric-grid-line" d="M10 0H0V10" fill="none" />
          </pattern>
        </defs>
        <rect className="fabric-die" height={SIZE} width={SIZE} x="0" y="0" />
        <rect fill="url(#fabric-grid)" height={SIZE} width={SIZE} x="0" y="0" />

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

        <g className="fabric-sb">
          {Array.from({ length: N + 1 }, (_, i) =>
            Array.from({ length: N + 1 }, (_, j) => (
              <rect height="30" key={`${i}-${j}`} width="30" x={channel(i) - 15} y={channel(j) - 15} />
            )),
          )}
        </g>

        <g className="fabric-pads">
          {pads.map((pad) => {
            const rect = padRect(pad);
            return <rect height={rect.h} key={pad.index} width={rect.w} x={rect.x} y={rect.y} />;
          })}
        </g>

        <path
          className="fabric-chain"
          d={chainPath}
          style={{ ["--chain-len" as string]: chainLength } as CSSProperties}
        />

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

        {Array.from({ length: N * N }, (_, i) => {
          const r = Math.floor(i / N);
          const c = i % N;
          const tile = tiles[i];
          const x = tileX(c);
          const y = tileY(r);
          const order = chainIndex.get(`${r}-${c}`) ?? 0;
          const className = ["fabric-tile", active === i ? "is-active" : "", tile ? "" : "is-empty"].join(" ");

          const body = (
            <g className={className} style={{ animationDelay: `${300 + order * 85}ms` }}>
              <rect className="tile-box" height={TILE} width={TILE} x={x} y={y} />
              {hits[i] !== undefined && (
                <rect className="tile-flash" height={TILE} key={hits[i]} width={TILE} x={x} y={y} />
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
            </g>
          );

          if (!interactive) return <g key={i}>{body}</g>;

          return (
            <Link
              aria-label={tile ? `${tile.title}: ${tile.summary}` : "Empty tile, reserved for your team"}
              href={tile?.href ?? "#contact"}
              key={i}
              onBlur={() => onActive?.(null)}
              onFocus={() => onActive?.(i)}
              onMouseEnter={() => onActive?.(i)}
              onMouseLeave={() => onActive?.(null)}
            >
              {body}
            </Link>
          );
        })}
      </svg>
    </div>
  );
}
