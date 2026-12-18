"use client";

import { useEffect } from "react";

const selectors = [
  ".about-overview-heading h2",
  ".about-overview-intro",
  ".about-overview-services article",
  ".about-purpose-panel p",
  ".about-purpose-panel h2",
  ".about-founders-heading",
  ".about-founder-card",
  ".about-brand-photo",
  ".about-brand-card",
  ".about-next-cta h2",
  ".about-next-cta .text-link",
  ".footer-split-brand",
  ".footer-split-content",
];

export default function AboutMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = document.querySelectorAll(selectors.join(","));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("about-motion-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elements.forEach((element) => {
      element.classList.add("about-motion-ready");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("about-motion-ready", "about-motion-visible");
      });
    };
  }, []);

  return null;
}
