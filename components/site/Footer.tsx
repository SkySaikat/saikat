import { SITE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-top">
        <a href="/" className="wordmark">
          saikat<span className="wordmark-dot">.</span>
        </a>
        <p>
          Thoughtful websites. Connected systems.
          <br />A little wonder in the details.
        </p>
        <a href="/#top" className="text-button">
          Back to the beginning
        </a>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p>Designed with intent. Built with care.</p>
        <div>
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href={`mailto:${SITE.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
