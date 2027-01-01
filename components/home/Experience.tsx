"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const pathname = usePathname();
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.to(".page-progress span", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
      if (pathname !== "/") return;
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-line", {
          yPercent: 45,
          opacity: 0,
          duration: 1.15,
          stagger: 0.1,
          ease: "power4.out",
          delay: 0.1,
        });
        gsap.from(".hero-kicker, .studio-hero-intro, .hero-actions", {
          y: 18,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.35,
          ease: "power3.out",
        });
        document.querySelectorAll("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        });
        gsap.to(".statement-wash", {
          backgroundSize: "100% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".statement",
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);
  return null;
}
