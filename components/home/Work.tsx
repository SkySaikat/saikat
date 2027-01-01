"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Workflow,
  Sparkles,
  Database,
  Globe,
  Bot,
  Code2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ARCHIVE, PROJECTS } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const featured = [
  {
    slug: "marketing-mcp-servers",
    title: "AI with real-world reach.",
    kind: "AI engineering / MCP",
    description:
      "Connecting AI assistants to Google Ads, analytics, and CallRail. Real tools, live data, and deliberate safeguards.",
    theme: "mcp",
    outcome: "From a conversation to a connected marketing stack.",
    tags: ["TypeScript", "MCP", "OAuth 2.1"],
  },
  {
    slug: "dococlock-healthcare-platform",
    title: "Less waiting. More care.",
    kind: "Full-stack product / Healthcare",
    description:
      "A multi-role healthcare platform that brings appointments, doctor dashboards, and live queues into one clear experience.",
    theme: "health",
    outcome: "One connected journey for patients and doctors.",
    tags: ["React", "Supabase", "Capacitor"],
    image: "/img/cases/dococlock-doctor-dashboard.jpg",
  },
  {
    slug: "programmatic-seo-lead-generation",
    title: "A stronger web foundation.",
    kind: "Web development / Technical SEO",
    description:
      "Legacy websites rebuilt in Next.js, with an architecture designed for speed, search visibility, and growth.",
    theme: "web",
    outcome: "646 static routes. One carefully mapped migration.",
    tags: ["Next.js", "TypeScript", "Technical SEO"],
    image: "/img/cases/itz-digital.jpg",
  },
  {
    slug: "ai-blog-content-engine",
    title: "Good systems do the heavy lifting.",
    kind: "AI automation / Custom WordPress",
    description:
      "An end-to-end publishing engine connecting n8n, Gemini, and custom WordPress plugins across multiple websites.",
    theme: "automation",
    outcome: "From a scheduled idea to a published story.",
    tags: ["n8n", "Gemini", "WordPress"],
  },
];

function SystemArt({ automation = false }: { automation?: boolean }) {
  const nodes = automation
    ? [
        { text: "n8n", Icon: Workflow },
        { text: "Gemini", Icon: Sparkles },
        { text: "WordPress", Icon: Globe },
        { text: "Content", Icon: Database },
      ]
    : [
        { text: "Google Ads", Icon: Globe },
        { text: "CallRail", Icon: Workflow },
        { text: "Analytics", Icon: Database },
        { text: "AI assistants", Icon: Bot },
      ];
  return (
    <div className={`system-art ${automation ? "system-automation" : ""}`}>
      <span className="system-caption">
        {automation ? "The publishing engine" : "Connected intelligence"}
      </span>
      <svg
        className="system-lines"
        viewBox="0 0 600 440"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M130 100L300 220L470 100M130 340L300 220L470 340"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="220"
          r="120"
          stroke="currentColor"
          strokeDasharray="3 9"
        />
        <circle cx="300" cy="220" r="165" stroke="currentColor" opacity=".3" />
      </svg>
      <div className="system-core">
        {automation ? (
          <Workflow size={44} strokeWidth={1.2} />
        ) : (
          <span>
            mcp<span className="core-dot">.</span>
          </span>
        )}
        <small>{automation ? "Orchestrate" : "Connect"}</small>
      </div>
      {nodes.map(({ text, Icon }, i) => (
        <div key={text} className={`system-node system-node-${i}`}>
          <Icon size={20} strokeWidth={1.5} />
          <span>{text}</span>
        </div>
      ))}
      <div className="system-status">
        <span />{" "}
        {automation
          ? "Schedule. Generate. Publish."
          : "Tools + data + human intent"}
      </div>
    </div>
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () =>
          Math.max(
            0,
            track.scrollWidth -
              window.innerWidth +
              Math.max(28, window.innerWidth * 0.04),
          );
        const resize = () => {
          section.style.height = `${distance() + window.innerHeight}px`;
        };
        resize();
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onRefreshInit: resize,
            onUpdate: (self) => {
              setCurrent(Math.min(3, Math.round(self.progress * 3)));
              if (progressRef.current)
                progressRef.current.style.transform = `scaleX(${0.25 + self.progress * 0.75})`;
            },
          },
        });
        triggerRef.current = tween.scrollTrigger ?? null;
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
          section.style.height = "";
          triggerRef.current = null;
        };
      },
    );
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return () => mm.revert();
  }, []);
  const go = (index: number, behavior: ScrollBehavior = "smooth") => {
    const trigger = triggerRef.current;
    if (trigger)
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * (index / 3),
        behavior,
      });
    else
      trackRef.current?.children[index]?.scrollIntoView({
        behavior,
        block: "center",
      });
  };
  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="work-journey"
        aria-labelledby="work-title"
      >
        <div className="work-sticky">
          <div className="work-heading shell">
            <div>
              <p className="eyebrow">Selected work / Ideas made real</p>
              <h2 id="work-title" className="section-title">
                A little <em>proof.</em>
              </h2>
            </div>
            <div className="journey-controls">
              <span className="eyebrow journey-hint">
                Keep scrolling to explore
              </span>
              <button
                onClick={() => go(Math.max(0, current - 1))}
                disabled={current === 0}
                aria-label="Previous project"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                onClick={() => go(Math.min(3, current + 1))}
                disabled={current === 3}
                aria-label="Next project"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
          <div ref={trackRef} className="project-track">
            {featured.map((project, index) => (
              <article
                key={project.slug}
                className={`feature-card feature-${project.theme}`}
              >
                <div className="feature-visual">
                  {project.image ? (
                    <div className="project-browser">
                      <div className="browser-bar">
                        <span />
                        <span />
                        <span />
                        <p>
                          {project.theme === "health"
                            ? "DocOclock / Doctor workspace"
                            : "ITZ Digital / A new foundation"}
                        </p>
                      </div>
                      <div className="browser-image">
                        <Image
                          src={project.image}
                          alt={
                            project.theme === "health"
                              ? "DocOclock doctor dashboard showing appointment management"
                              : "ITZ Digital corporate website rebuilt in Next.js"
                          }
                          fill
                          sizes="(max-width: 999px) 90vw, 50vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <SystemArt automation={project.theme === "automation"} />
                  )}
                </div>
                <div className="feature-copy">
                  <p className="eyebrow">{project.kind}</p>
                  <div>
                    <h3>{project.title}</h3>
                    <p className="feature-description">{project.description}</p>
                  </div>
                  <div>
                    <p className="feature-outcome">{project.outcome}</p>
                    <div className="feature-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <Link
                      href={`/work/${project.slug}`}
                      className="case-link"
                      onFocus={() => go(index, "instant")}
                    >
                      Explore the case study <Plus size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="journey-footer shell" aria-hidden="true">
            <span>Ideas. Architecture. Execution.</span>
            <div className="journey-progress">
              <span ref={progressRef} />
            </div>
            <span>{String(current + 1).padStart(2, "0")} / 04</span>
          </div>
        </div>
      </section>
      <section
        className="project-index shell section-space"
        aria-labelledby="index-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Beyond the highlights</p>
            <h2 id="index-title" className="section-title">
              A few more moving parts.
            </h2>
          </div>
          <p>
            Different challenges.
            <br />
            The same attention to detail.
          </p>
        </div>
        <div className="index-list">
          {PROJECTS.filter(
            (project) => !featured.some((f) => f.slug === project.slug),
          ).map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="index-row reveal"
            >
              <Code2 size={20} strokeWidth={1.3} />
              <h3>{project.title}</h3>
              <span>{project.category.split(" · ")[0]}</span>
              <Plus size={20} />
            </Link>
          ))}
        </div>
        <div className="client-work">
          <p className="eyebrow">
            Across brands, businesses &amp; ambitious teams
          </p>
          <div className="client-grid">
            {ARCHIVE.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="client-project reveal"
              >
                <div className="client-image">
                  <div className="client-shot">
                    <Image
                      src={item.img}
                      alt={`${item.name}, selected website work`}
                      fill
                      sizes="(max-width: 700px) 44vw, (max-width: 1200px) 45vw, 540px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div>
                  <h3>{item.name}</h3>
                  <Plus size={16} />
                </div>
                <p>{item.type}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
