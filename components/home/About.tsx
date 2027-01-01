import Portrait from "./Portrait";
import { Download } from "lucide-react";
import { SITE, STACK } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="about-section shell section-space"
      aria-labelledby="about-title"
    >
      <div className="about-portrait reveal">
        <Portrait />
        <div className="portrait-caption">
          <span>Saikat Chowdhury</span>
          <span>Developer. Founder. Builder.</span>
        </div>
        <div className="portrait-stamp" aria-hidden="true">
          Always
          <br />
          building<span>✳</span>
        </div>
      </div>
      <div className="about-copy">
        <p className="eyebrow reveal">The person behind the pixels</p>
        <h2 id="about-title" className="section-title reveal">
          Curiosity starts it.
          <br />
          <span className="blue-text">Craft finishes it.</span>
        </h2>
        <p className="about-lead reveal">
          Hi, I’m Saikat. I like making complex things feel simple.
        </p>
        <p className="reveal">
          I’m a full-stack developer, web team lead, and founder of Wonder Web
          Studio, based in Chattogram, Bangladesh. For over six years, I’ve
          helped international teams turn ambitious ideas into useful digital
          products.
        </p>
        <p className="reveal">
          My work moves between interfaces, infrastructure, and intelligent
          automation. I’m as interested in how a system holds together as how it
          feels to the person using it.
        </p>
        <div className="about-details reveal">
          <div>
            <span className="eyebrow">The foundation</span>
            <p>
              {SITE.degree}
              <br />
              <span>{SITE.university}</span>
            </p>
          </div>
          <div>
            <span className="eyebrow">The perspective</span>
            <p>
              Based in Chattogram
              <br />
              <span>Working across time zones</span>
            </p>
          </div>
        </div>
        <div className="about-links reveal">
          <a href={SITE.cv} download className="text-button">
            <Download size={16} /> A closer look at my experience
          </a>
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-button"
          >
            Find me on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section
      className="stack-section shell section-space"
      aria-labelledby="stack-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">The tools behind the thinking</p>
          <h2 id="stack-title" className="section-title">
            A versatile toolkit.
            <br />A considered approach.
          </h2>
        </div>
        <p>
          The right tool for the challenge.
          <br />
          Always room to learn something new.
        </p>
      </div>
      <div className="stack-grid">
        {STACK.map((group) => (
          <div key={group.label} className="stack-group reveal">
            <h3>{group.label}</h3>
            <p>{group.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section className="statement section-space" aria-label="My approach">
      <div className="shell">
        <p className="eyebrow">The way I see it</p>
        <p className="statement-text">
          <span className="statement-wash">
            The best digital experiences make the complicated feel effortless.
          </span>
        </p>
        <p className="statement-signature">
          Thoughtful by design. Dependable by engineering.
        </p>
      </div>
      <span className="statement-asterisk" aria-hidden="true">
        ✳
      </span>
    </section>
  );
}
