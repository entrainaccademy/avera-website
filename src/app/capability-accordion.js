"use client";

import { useState } from "react";
import Image from "next/image";

const pillars = [
  { number: "01", title: "Brand development", description: "Giving food concepts a distinct identity and a clear customer promise.", image: "/images/office-env.jpg", alt: "Creative workspace used to illustrate brand development" },
  { number: "02", title: "Multi-outlet management", description: "Working toward a consistent experience across locations.", image: "/images/avera-outlet-operations.png", alt: "Restaurant team preparing desserts and reviewing operations" },
  { number: "03", title: "Franchise partnerships", description: "Connecting business ambition with opportunities around Avera’s first brand.", image: "/images/avera-franchise-partnerships.png", alt: "Business partners discussing a restaurant plan" },
  { number: "04", title: "Business expansion", description: "Exploring new locations, markets and ways for our brands to grow.", image: "/images/avera-expansion-red-space.webp", alt: "Two visitors in a red illuminated exhibition space" },
];

export default function CapabilityAccordion() {
  const [active, setActive] = useState(null);

  return <section className="pillar-section" aria-labelledby="capability-title">
    <div className="pillar-heading"><span>What we do</span><h2 id="capability-title">The work behind<br/><em>every brand.</em></h2><p>Four connected areas shape how Avera develops food businesses.</p></div>
    <div className="pillar-accordion" onMouseLeave={() => setActive(null)}>
      {pillars.map((pillar, index) => <article className={`pillar${active === index ? " is-active" : ""}`} key={pillar.number}>
        <Image src={pillar.image} alt={pillar.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 55vw, 60vw" quality={90}/>
        <div className="pillar-shade" aria-hidden="true"/>
        <button type="button" aria-expanded={active === index} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
          <span className="pillar-number">{pillar.number}</span>
          <span className="pillar-label">{pillar.title}</span>
          <span className="pillar-detail">{pillar.description}</span>
          <span className="pillar-arrow" aria-hidden="true">↗</span>
        </button>
      </article>)}
    </div>
  </section>;
}
