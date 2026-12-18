"use client";

import { useEffect, useRef } from "react";

const cards = [
  { title: "Going Zero to One", description: "Have an idea for a food venture? Let's shape the concept and its first steps together." },
  { title: "Scaling from One to N", description: "Ready to bring a proven brand to more people and more places? Let's talk growth." },
  { title: "Need Quick Solutions", description: "Looking for the right franchise or business partner? Start a conversation with Avera." },
];

const clamp = (value) => Math.min(1, Math.max(0, value));
const range = (value, start, end) => clamp((value - start) / (end - start));

export default function Journey() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const artwork = section.querySelector(".journey-artwork");
    const slices = [...section.querySelectorAll(".journey-slice")];
    const cardElements = [...section.querySelectorAll(".journey-card")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
      const split = range(progress, 0.12, 0.28);
      const reveal = range(progress, 0.42, 0.6);

      artwork.style.opacity = String(1 - reveal);
      slices.forEach((slice, index) => {
        slice.style.transform = `translateX(${(index - 1) * split * 17}px)`;
      });

      if (window.innerWidth <= 700) {
        const total = cardElements.length;
        const start = 0.42;
        const end = 0.98;
        const step = (end - start) / total;
        cardElements.forEach((card, index) => {
          const segStart = start + index * step;
          const segEnd = segStart + step;
          const fadeIn = range(progress, segStart, segStart + step * 0.4);
          const fadeOut = index < total - 1 ? range(progress, segEnd - step * 0.4, segEnd) : 0;
          const visible = clamp(fadeIn - fadeOut);
          const y = (1 - fadeIn) * 36 - fadeOut * 36;
          card.style.transform = `translate3d(-50%, ${y}px, 0)`;
          card.style.opacity = String(visible);
          card.style.zIndex = String(index + 1);
        });
      } else {
        const fan = range(progress, 0.32, 0.56);
        const sliceWidth = artwork.getBoundingClientRect().width / 3;
        const cardWidth = cardElements[0].getBoundingClientRect().width;
        const fanOffset = cardWidth + 24;
        cardElements.forEach((card, index) => {
          const x = (index - 1) * (sliceWidth + 17) * (1 - fan) + (index - 1) * fanOffset * fan;
          const y = fan * 8;
          const rotation = (index - 1) * 5 * fan;
          card.style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rotation}deg)`;
          card.style.opacity = String(reveal);
          card.style.zIndex = "";
        });
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    section.classList.add("is-animated");
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="journey" ref={sectionRef} aria-labelledby="journey-title">
      <div className="journey-stage">
        <div className="journey-heading"><h2 id="journey-title">Where are you in your journey?</h2></div>
        <div className="journey-artwork" aria-hidden="true">
          {[0, 1, 2].map((index) => <div className="journey-slice" key={index} />)}
        </div>
        <div className="journey-cards">
          {cards.map((card) => (
            <article className="journey-card" key={card.title}>
              <div className="journey-card-top" aria-hidden="true" />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
