"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

export default function IntroFilm() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="intro-film shell" aria-labelledby="film-title">
      <div className="film-heading">
        <div>
          <p className="eyebrow">A short introduction</p>
          <h2 id="film-title">
            A little more me.
            <br />
            <span>In 75 seconds.</span>
          </h2>
        </div>
        <p>
          The person. The perspective.
          <br />
          The drive to keep building.
        </p>
      </div>
      <div className={`film-player ${playing ? "film-playing" : ""}`}>
        {playing ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/PndMsY5fxq8?autoplay=1&rel=0"
            title="Saikat Chowdhury: a personal introduction"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            aria-label="Play Saikat’s introduction film, 1 minute 15 seconds"
          >
            <Image
              src="/img/intro-film.jpg"
              alt="Preview of Saikat Chowdhury’s personal introduction film"
              fill
              sizes="(max-width: 700px) 90vw, 65vw"
              className="film-poster"
            />
            <span className="film-shade" />
            <span className="film-play-icon">
              <Play size={26} strokeWidth={1} fill="currentColor" />
            </span>
            <span className="film-overlay-label">
              A film by Saikat Chowdhury <span>01:15</span>
            </span>
          </button>
        )}
      </div>
      <div className="film-footer">
        <span>My original introduction / 2023</span>
        <a
          href="https://www.youtube.com/watch?v=PndMsY5fxq8"
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube
        </a>
      </div>
    </section>
  );
}
