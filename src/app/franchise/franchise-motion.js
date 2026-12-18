"use client";

import { useEffect } from "react";

export default function FranchiseMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = document.querySelectorAll(".franchise-approach-intro > *, .franchise-steps article, .franchise-close > *");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("franchise-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .1, rootMargin: "0px 0px -30px 0px" });
    elements.forEach((element) => { element.classList.add("franchise-reveal"); observer.observe(element); });
    return () => { observer.disconnect(); elements.forEach((element) => element.classList.remove("franchise-reveal", "franchise-visible")); };
  }, []);
  return null;
}
