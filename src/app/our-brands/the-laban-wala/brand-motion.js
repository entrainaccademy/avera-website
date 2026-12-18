"use client";

import { useEffect } from "react";

export default function BrandMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = document.querySelectorAll(".laban-story-heading > *, .laban-story-image, .laban-partner h2, .laban-partner p, .laban-partner .button");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("laban-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    elements.forEach((element) => { element.classList.add("laban-reveal"); observer.observe(element); });
    return () => { observer.disconnect(); elements.forEach((element) => element.classList.remove("laban-reveal", "laban-visible")); };
  }, []);
  return null;
}
