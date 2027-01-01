"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Download, Pause, Play, Code2 } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/content";

const Sculpture = dynamic(() => import("./Sculpture"), { ssr: false });

export default function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="studio-hero shell"
    >
      <div className="studio-hero-copy">
        <p className="hero-kicker">
          <span className="availability-dot" /> Saikat Chowdhury / Developer
          &amp; systems thinker
        </p>
        <h1 id="hero-title">
          <span className="hero-line">Good websites.</span>
          <span className="hero-line">Smart systems.</span>
          <em className="hero-line">Happy humans.</em>
        </h1>
        <p className="studio-hero-intro">
          A full-stack developer with a creative streak. I build thoughtful web
          experiences and AI systems that make the complicated feel simple.
        </p>
        <div className="hero-actions">
          <Link className="button button-light" href="/#work">
            Take a look around{" "}
            <span className="button-square" aria-hidden="true" />
          </Link>
          <a className="text-button" href={SITE.cv} download>
            <Download size={16} /> Get my CV
          </a>
        </div>
        <p className="hero-footnote">
          Based in Chattogram. A browser tab away, worldwide.
        </p>
      </div>
      <div className="studio-hero-art">
        <div className="studio-art-noise" aria-hidden="true" />
        <div className="studio-art-top">
          <span className="studio-status">
            <span /> Open for good projects
          </span>
          <Code2 size={22} strokeWidth={1.5} />
        </div>
        <p className="studio-art-title">
          A little logic.
          <br />
          <em>A lot of possibility.</em>
        </p>
        <div className="studio-sculpture" data-parallax>
          <div className="sculpture-fallback" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Sculpture paused={paused} />
        </div>
        <div className="studio-portrait">
          <Image
            src="/img/saikat-mask-violet.png"
            alt="Saikat wearing his custom violet mask with code-shaped eyes and a lime smile"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 430px"
            className="object-contain object-bottom"
          />
        </div>
        <div className="studio-art-sticker" aria-hidden="true">
          <span>Ideas in.</span>
          <span>Wonder out.</span>
          <i>✳</i>
        </div>
        <div className="studio-art-bottom">
          <span>
            Hi, I’m Saikat.<small>Your next development partner.</small>
          </span>
          <button
            className="motion-toggle"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play 3D animation" : "Pause 3D animation"}
            aria-pressed={paused}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>{paused ? "Play" : "Pause"} 3D</span>
          </button>
        </div>
      </div>
      <div className="studio-hero-bottom">
        <span>
          Web development <i /> AI &amp; automation <i /> Technical direction
        </span>
        <Link href="/#intro" className="scroll-cue">
          <span className="scroll-mouse" aria-hidden="true">
            <i />
          </span>{" "}
          A few scrolls, a lot of possibilities
        </Link>
      </div>
    </section>
  );
}
