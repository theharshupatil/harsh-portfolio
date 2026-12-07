import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/lib/profile";

/*
 * One printed page of a TI-style document: running header, body, footer.
 * Like a real datasheet, odd and even pages mirror the header/footer layout.
 */
export default function Sheet({
  page,
  part = "HP-2028",
  docline = "SLHP001 – DECEMBER 2026",
  folder = "/projects",
  children,
  className = "",
  id,
}: {
  page: number;
  part?: string;
  docline?: string;
  folder?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const even = page % 2 === 0;

  return (
    <article className={`sheet ${even ? "sheet-even" : "sheet-odd"} ${className}`} data-page={page} id={id}>
      <header className="sheet-head">
        <span className="sheet-part">{part}</span>
        <span className="sheet-docline">{docline}</span>
      </header>

      <div className="sheet-body">{children}</div>

      <footer className="sheet-foot">
        <div className="sheet-foot-row">
          <span>Copyright © 2026, Harshvardhan Patil</span>
          <a href={`mailto:${profile.email}?subject=HP-2028%20documentation%20feedback`}>
            Submit Documentation Feedback
          </a>
          <span className="sheet-pageno">{page}</span>
        </div>
        <div className="sheet-foot-links">
          Product Folder Links: <Link href={folder}>{part}</Link>
        </div>
      </footer>
    </article>
  );
}
