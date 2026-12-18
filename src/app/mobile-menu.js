"use client";

import Link from "next/link";
import { useRef } from "react";

export default function MobileMenu({ links }) {
  const detailsRef = useRef(null);
  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <details className="mobile-menu" ref={detailsRef}>
      <summary>Menu</summary>
      <div>
        {links.map(([t, h]) => (
          <Link key={h} href={h} onClick={close}>{t}</Link>
        ))}
        <Link href="/contact" onClick={close}>Contact us</Link>
      </div>
    </details>
  );
}
