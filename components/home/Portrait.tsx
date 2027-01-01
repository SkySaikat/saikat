"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE } from "@/lib/content";

export default function Portrait() {
  const [unmasked, setUnmasked] = useState(false);
  return (
    <div className="portrait-interactive">
      <div className={`portrait-image ${unmasked ? "portrait-unmasked" : ""}`}>
        <Image
          src={unmasked ? SITE.portrait : "/img/saikat-mask-violet.png"}
          alt={
            unmasked
              ? "Saikat Chowdhury, developer and founder of Wonder Web Studio"
              : "Saikat in his custom violet developer mask"
          }
          fill
          sizes="(max-width: 800px) 90vw, 450px"
          className="object-cover object-top"
        />
      </div>
      <button
        className="portrait-toggle"
        onClick={() => setUnmasked(!unmasked)}
        aria-pressed={unmasked}
      >
        {unmasked
          ? "A little mystery, please"
          : "Meet the person behind the mask"}
        <span aria-hidden="true">{unmasked ? "^^" : ":)"}</span>
      </button>
    </div>
  );
}
