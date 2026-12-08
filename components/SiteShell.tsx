import type { ReactNode } from "react";
import CircuitCursor from "@/components/CircuitCursor";
import RevealObserver from "@/components/RevealObserver";
import SiteHeader from "@/components/SiteHeader";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="grain" />
      <CircuitCursor />
      <RevealObserver />
      <SiteHeader />
      {children}
    </>
  );
}
