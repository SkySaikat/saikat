"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Command } from "lucide-react";
import { openPalette } from "@/components/ai/palette-bus";
import { SITE } from "@/lib/content";

const links = [
  { label: "Selected work", href: "/#work" },
  { label: "Expertise", href: "/#services" },
  { label: "About me", href: "/#about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <header
      className={`site-header ${scrolled || open ? "header-scrolled" : ""}`}
    >
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label={`${SITE.name}, home`}>
          <span className="monogram" aria-hidden="true">
            s<span>c</span>
            <i />
          </span>
          <span>
            saikat<span className="wordmark-dot">.</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="command-trigger"
            aria-label="Open AI assistant and quick navigation"
            onClick={() => openPalette()}
          >
            <Command size={17} />
            <span>K</span>
          </button>
          <Link
            href="/#contact"
            className="header-contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <span className="availability-dot" />
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-nav"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav shell" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#faq" onClick={() => setOpen(false)}>
            Good questions
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              openPalette();
            }}
          >
            Ask my AI twin
          </button>
        </nav>
      )}
      <div className="page-progress" aria-hidden="true">
        <span />
      </div>
    </header>
  );
}
