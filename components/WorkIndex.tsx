"use client";

import Link from "next/link";
import { useState } from "react";
import Fabric, { type FabricTile } from "@/components/Fabric";

export type WorkItem = {
  slug: string;
  title: string;
  discipline: string;
  year: string;
  status?: string;
};

/*
 * The project index. Each row is a tile on the die: hovering a row (or a tile)
 * routes a net to it.
 */
export default function WorkIndex({ items, tiles }: { items: WorkItem[]; tiles: FabricTile[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="work">
      <ol className="work-list">
        {items.map((item, i) => (
          <li data-reveal key={item.slug} style={{ transitionDelay: `${Math.min(i, 6) * 40}ms` }}>
            <Link
              className={active === i ? "is-active" : ""}
              href={`/projects/${item.slug}`}
              onBlur={() => setActive(null)}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <span className="work-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="work-title">{item.title}</span>
              <span className="work-meta">
                <span>{item.discipline}</span>
                <span>
                  {item.year}
                  {item.status ? <em> · {item.status}</em> : null}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-die">
        <Fabric active={active} onActive={setActive} tiles={tiles} />
        <p className="work-die-caption">
          {active !== null && items[active]
            ? `X${active % 4}Y${Math.floor(active / 4)} · ${items[active].title}`
            : "Every project is a tile on this die. Point at one."}
        </p>
      </div>
    </div>
  );
}
