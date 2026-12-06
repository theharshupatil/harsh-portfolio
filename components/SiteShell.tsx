import Link from "next/link";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import { profile } from "@/lib/profile";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      {children}
      <footer className="site-footer">
        <Link className="footer-signature" href="/">
          Harshvardhan Patil
        </Link>
        <span>Electrical Engineering · IIT Bombay</span>
        <span className="footer-links">
          <a href={profile.github} rel="noreferrer" target="_blank">GitHub</a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </span>
      </footer>
    </div>
  );
}
