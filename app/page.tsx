import Hero from "@/components/home/Hero";
import Services, { Marquee } from "@/components/home/Services";
import Work from "@/components/home/Work";
import { About, Stack, Statement } from "@/components/home/About";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import IntroFilm from "@/components/home/IntroFilm";
import { homeGraph, JsonLdString } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JsonLdString(homeGraph()) }}
      />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <About />
        <IntroFilm />
        <Statement />
        <Stack />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
