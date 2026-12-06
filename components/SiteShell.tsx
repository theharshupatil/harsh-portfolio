import type { ReactNode } from "react";
import CircuitCursor from "@/components/CircuitCursor";
import SiteHeader from "@/components/SiteHeader";
import { profile } from "@/lib/profile";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <CircuitCursor />
      <SiteHeader />
      {children}
      <footer className="site-footer">
        <span>© 2026 Harshvardhan Patil · HP-2028 datasheet, rev. *</span>
        <span className="footer-links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href={profile.github} rel="noreferrer" target="_blank">
            GitHub
          </a>
        </span>
      </footer>
    </div>
  );
}
