"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";

const ParticleScene = dynamic(() => import("@/components/ParticleScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section aria-labelledby="home-title" className="home-main">
      <CustomCursor />
      <div aria-hidden="true" className="home-particles">
        <ParticleScene />
      </div>
      <div aria-hidden="true" className="home-shade" />

      <div className="home-intro">
        <p className="eyebrow home-eyebrow">
          Electrical Engineering <span aria-hidden="true">/</span> IIT Bombay
        </p>
        <h1 id="home-title">
          Harshvardhan
          <br />
          <span>Patil.</span>
        </h1>
        <p className="home-description">
          I design digital hardware — FPGAs, processors and the silicon under
          them — and the embedded systems that put it to work. Currently
          building an FPGA alignment controller for a free-space optical link.
        </p>
        <div className="home-actions">
          <Link className="home-primary-link" href="/projects">
            Explore the work <span aria-hidden="true">↗</span>
          </Link>
          <Link className="home-secondary-link" href="/resume">
            Résumé
          </Link>
          <Link className="home-secondary-link" href="/contact">
            Get in touch
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="home-coordinate">
        <span>FPGA · VLSI · DIGITAL DESIGN</span>
        <span>COMPUTER ARCHITECTURE · EMBEDDED</span>
      </div>
      <p className="home-index">A practice in understanding how things work.</p>
    </section>
  );
}
