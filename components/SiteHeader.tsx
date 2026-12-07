"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { noteNumber, projects } from "@/lib/projects";

/* A PDF-viewer toolbar standing in for a website navbar. */

function fileName(pathname: string) {
  if (pathname === "/") return "hp2028-datasheet.pdf";
  if (pathname === "/projects") return "hp2028-application-notes.pdf";
  if (pathname === "/resume") return "harshvardhan-patil-resume.pdf";
  const slug = pathname.split("/projects/")[1];
  if (slug && projects.some((project) => project.slug === slug)) {
    return `${noteNumber(slug).toLowerCase()}_${slug}.pdf`;
  }
  return "hp2028.pdf";
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [page, setPage] = useState({ current: 1, total: 1 });

  useEffect(() => {
    const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-page]"));
    const total = sheets.length || 1;
    const visible = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const n = Number((entry.target as HTMLElement).dataset.page);
          visible.set(n, entry.intersectionRatio);
        });
        let best = 1;
        let ratio = -1;
        visible.forEach((r, n) => {
          if (r > ratio) {
            ratio = r;
            best = n;
          }
        });
        setPage({ current: best, total });
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1], rootMargin: "-56px 0px -35% 0px" },
    );
    sheets.forEach((sheet) => observer.observe(sheet));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="viewer-bar">
      <Link aria-label="Harshvardhan Patil, home" className="viewer-file" href="/">
        <svg aria-hidden="true" className="viewer-file-icon" viewBox="0 0 16 20">
          <path d="M1 1h9l5 5v13H1z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M10 1v5h5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        <span>{fileName(pathname)}</span>
      </Link>

      <span aria-live="polite" className="viewer-page">
        <span className="viewer-page-box">{page.current}</span> / {page.total}
      </span>

      <nav aria-label="Main navigation" className="viewer-nav">
        <Link className={pathname === "/" ? "is-current" : ""} href="/">
          Datasheet
        </Link>
        <Link className={pathname.startsWith("/projects") ? "is-current" : ""} href="/projects">
          App notes
        </Link>
        <Link className={pathname === "/resume" ? "is-current" : ""} href="/resume">
          Résumé
        </Link>
        <a
          aria-label="Download résumé PDF"
          className="viewer-download"
          href="/Harshvardhan-Patil-Resume.pdf"
          rel="noreferrer"
          target="_blank"
          title="Download résumé (PDF)"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16">
            <path d="M8 1v9M4 6.5 8 10.5 12 6.5M2 14h12" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
