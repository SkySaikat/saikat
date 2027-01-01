"use client";

import { useState } from "react";
import { Code2, Workflow, Search, Users, Plus, Minus } from "lucide-react";
import { MARQUEE, STATS } from "@/lib/content";

export function Marquee() {
  return (
    <section
      id="intro"
      className="intro-section shell section-space"
      aria-labelledby="intro-title"
    >
      <div className="intro-heading">
        <p className="eyebrow">A creative mind. An engineering foundation.</p>
        <h2 id="intro-title" className="intro-title reveal">
          The big picture.
          <br />
          And every <span className="blue-text">little detail.</span>
        </h2>
        <p className="intro-description reveal">
          From the first interaction to the infrastructure behind it. I connect
          design, full-stack development, and practical AI to build digital
          experiences with purpose.
        </p>
      </div>
      <dl className="intro-stats">
        {STATS.map((stat, index) => (
          <div key={stat.label} className="reveal">
            <dt>{stat.label}</dt>
            <dd>
              {stat.value}
              {index === 0 && <span>+</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const expertise = [
  {
    title: "Web experiences & platforms",
    subtitle: "Built to feel right. Engineered to last.",
    body: "Thoughtful interfaces with serious engineering underneath. Fast Next.js websites, full-stack applications, custom WordPress plugins, and e-commerce experiences, from the database to the final interaction.",
    tags: [
      "Next.js / React",
      "TypeScript",
      "WordPress / PHP",
      "Laravel",
      "PostgreSQL",
    ],
    Icon: Code2,
    word: "Build",
    nodes: ["Interface", "Application", "Database", "Infrastructure"],
  },
  {
    title: "AI systems & automation",
    subtitle: "Less busywork. More possibility.",
    body: "AI that connects to the tools your business uses. Custom MCP servers, practical Gemini integrations, and publishing workflows with clear safeguards and human oversight.",
    tags: ["MCP servers", "Gemini API", "n8n", "REST APIs", "Google Cloud"],
    Icon: Workflow,
    word: "Connect",
    nodes: ["Intent", "Intelligence", "Tools", "Outcome"],
  },
  {
    title: "Technical SEO & performance",
    subtitle: "Make a faster, more findable foundation.",
    body: "Technical SEO woven into the build. Core Web Vitals, structured data, programmatic pages, and carefully mapped WordPress-to-Next.js migrations that respect existing content and URLs.",
    tags: [
      "Core Web Vitals",
      "Schema.org",
      "Search Console",
      "URL mapping",
      "Next.js",
    ],
    Icon: Search,
    word: "Grow",
    nodes: ["Discover", "Understand", "Experience", "Measure"],
  },
  {
    title: "Technical direction & leadership",
    subtitle: "The clarity to move a whole team forward.",
    body: "A hands-on development partner for agencies and product teams. Architecture, code reviews, launch coordination, infrastructure, and a practical plan to get complex work over the line.",
    tags: [
      "Team leadership",
      "Architecture",
      "Code review",
      "Delivery",
      "Cloudflare",
    ],
    Icon: Users,
    word: "Lead",
    nodes: ["Direction", "People", "Process", "Delivery"],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const item = expertise[active];
  return (
    <section
      id="services"
      className="expertise-section section-space"
      aria-labelledby="services-title"
    >
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What I bring to the table</p>
            <h2 id="services-title" className="section-title">
              Built with range.
              <br />
              Delivered with depth.
            </h2>
          </div>
          <p>
            One partner who understands
            <br />
            how the pieces fit together.
          </p>
        </div>
        <div className="expertise-layout">
          <div className="expertise-art" aria-hidden="true">
            <div className="expertise-orbit orbit-one" />
            <div className="expertise-orbit orbit-two" />
            <div className="expertise-center" key={item.word}>
              <item.Icon size={34} strokeWidth={1.1} />
              <span>
                {item.word}
                <i>.</i>
              </span>
            </div>
            <div className="expertise-node-list">
              {item.nodes.map((node, i) => (
                <span
                  key={node}
                  className={`expertise-node expertise-node-${i}`}
                >
                  {node}
                </span>
              ))}
            </div>
            <span className="expertise-art-caption">
              Every part serves the whole.
            </span>
          </div>
          <div className="expertise-list">
            {expertise.map((entry, i) => (
              <div
                key={entry.title}
                className={`expertise-item ${active === i ? "expertise-active" : ""}`}
              >
                <h3>
                  <button
                    id={`expertise-tab-${i}`}
                    aria-expanded={active === i}
                    aria-controls={`expertise-panel-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span>{entry.title}</span>
                    {active === i ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </h3>
                <div
                  id={`expertise-panel-${i}`}
                  role="region"
                  aria-labelledby={`expertise-tab-${i}`}
                  hidden={active !== i}
                >
                  <p className="expertise-subtitle">{entry.subtitle}</p>
                  <p className="expertise-body">{entry.body}</p>
                  <div className="expertise-tags">
                    {entry.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="expertise-ribbon" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE.slice(0, 5), ...MARQUEE.slice(0, 5)].map((word, i) => (
            <span key={i}>
              {word}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
