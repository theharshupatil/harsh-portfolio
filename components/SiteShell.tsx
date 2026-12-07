import type { ReactNode } from "react";
import CircuitCursor from "@/components/CircuitCursor";
import SiteHeader from "@/components/SiteHeader";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="viewer">
      <CircuitCursor />
      <SiteHeader />
      <div className="viewer-desk">{children}</div>
    </div>
  );
}
