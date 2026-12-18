import Image from "next/image";
import Link from "next/link";
import BrandMotion from "./brand-motion";

export const metadata = {
  title: "The Laban Wala | Avera Foods",
  description: "Discover The Laban Wala, Avera Foods' dessert brand inspired by Egyptian flavours, and explore partnership opportunities.",
};

export default function LabanWalaPage() {
  return <main id="main" className="laban-page">
    <BrandMotion />
    <section className="laban-hero" aria-labelledby="laban-title">
      <div className="laban-hero-copy">
        <h1 id="laban-title">The Laban<br/><em>Wala.</em></h1>
        <p>A dessert brand inspired by Egyptian flavours, made for moments worth sharing.</p>
        <Link href="#discover" className="text-link">Discover the brand <span aria-hidden="true">↓</span></Link>
      </div>
      <div className="laban-hero-image"><Image src="/images/story-sharing-cream.png" alt="The Laban Wala dessert box being shared with chocolate sauce" fill priority quality={90} sizes="(max-width: 800px) 100vw, 56vw"/></div>
    </section>
    <section id="discover" className="laban-story" aria-labelledby="laban-story-title">
      <div className="laban-story-heading"><h2 id="laban-story-title">A little different.<br/><em>A lot to love.</em></h2><p>The Laban Wala brings creamy textures, layered flavours and playful combinations together in a distinctive dessert experience.</p></div>
      <figure className="laban-story-image"><Image src="/images/story-branded-spread.png" alt="An overhead spread of The Laban Wala desserts" fill quality={90} sizes="(max-width: 800px) 100vw, 80vw"/></figure>
    </section>
    <section id="partner" className="laban-partner" aria-labelledby="laban-partner-title"><div><h2 id="laban-partner-title">Grow with<br/><em>The Laban Wala.</em></h2><p>Avera welcomes conversations with entrepreneurs and business owners interested in franchise opportunities. Tell us about your location and plans, and our team can discuss the fit and next steps.</p><Link className="button light" href="/franchise">Explore a partnership <span aria-hidden="true">↗</span></Link></div><a href="https://labanwala.vercel.app/" target="_blank" rel="noopener noreferrer" className="laban-website-link">Visit The Laban Wala website <span aria-hidden="true">↗</span></a></section>
  </main>;
}
