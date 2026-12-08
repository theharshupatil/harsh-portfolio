import type { Metadata, Viewport } from "next";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/martian-mono";
import "@fontsource/instrument-serif/400";
import "@fontsource/instrument-serif/400-italic";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Harshvardhan Patil, digital hardware",
    template: "%s · Harshvardhan Patil",
  },
  description:
    "Harshvardhan Patil, Electrical Engineering at IIT Bombay. FPGA, VLSI, computer architecture and embedded systems.",
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
