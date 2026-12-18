import Link from "next/link";
import Image from "next/image";
import Intro from "./intro";
import Journey from "./journey";
import CapabilityAccordion from "./capability-accordion";
export const metadata = {
  title: { absolute: "Avera Foods | Food Brand Development & Franchise Partnerships" },
  description: "Avera Foods develops food and beverage brands through brand direction, outlet operations and franchise partnerships. Explore our brands and business opportunities.",
};
const Arrow=()=> <span aria-hidden="true">↗</span>;
export default function Home(){return <><Intro/><main id="main">
  <section className="hero"><Image className="hero-video" src="/images/avera-corporate-hero.png" alt="Conceptual architecture representing vision and growth" fill priority sizes="100vw"/><div className="hero-shade"/><div className="hero-content"><h1><span>Building brands.</span><em>Creating experiences.</em></h1><p>Avera develops food brands, expands outlet networks and creates opportunities through franchise partnerships.</p><div className="hero-actions"><Link className="button light" href="/our-brands/the-laban-wala">Explore our brands <Arrow/></Link><Link className="button ghost" href="/contact">Partner with us <Arrow/></Link></div></div></section>
  <section className="statement statement-editorial wrap reveal" aria-labelledby="who-we-are-title">
    <div className="statement-copy">
      <h2 id="who-we-are-title">Avera<br/><em>Foods.</em></h2>
      <p className="statement-lead">Avera Foods is a food chain company developing and managing food and beverage brands through a multi-outlet model.</p>
      <p className="statement-detail">Our vision is a growing network of distinctive brands that connects with customers and creates opportunities for entrepreneurs. Brand direction, outlet operations and franchise partnerships bring that vision together.</p>
      <Link className="text-link" href="/about">Discover Avera <Arrow/></Link>
    </div>
    <figure className="statement-visual">
      <Image src="/images/avera-brand-development.png" alt="Conceptual food brand development session with packaging and dessert" fill quality={88} sizes="(max-width: 900px) 88vw, 42vw"/>
    </figure>
  </section>
  <Journey/>
  <section className="portfolio-feature" aria-labelledby="portfolio-title">
    <div className="portfolio-content">
      <h2 id="portfolio-title">The Laban <em>Wala.</em></h2>
      <figure className="portfolio-main-image"><Image src="/images/story-sharing-cream.png" alt="The Laban Wala branded dessert box being served with chocolate sauce" fill sizes="(max-width: 700px) 88vw, 78vw"/></figure>
      <div className="portfolio-copy">
        <p>Inspired by the flavours and textures of Egyptian desserts, The Laban Wala is Avera Foods&apos; first brand.</p>
        <Link className="button dark" href="/our-brands/the-laban-wala">Explore the brand <Arrow/></Link>
      </div>
    </div>
  </section>
  <CapabilityAccordion/>
  <section className="manifesto" aria-labelledby="manifesto-title">
    <div className="manifesto-inner">
      <div className="manifesto-copy">
        <h2 id="manifesto-title">Why do<br/><em>we do it?</em></h2>
        <p>Because a food company can create more than places to eat.</p>
        <p>We turn distinctive ideas into brands people remember and opportunities partners can grow with. Then we keep refining the experience, from the first concept to every customer visit.</p>
        <p className="manifesto-signoff">Built for what comes next.</p>
      </div>
      <figure className="manifesto-image"><Image src="/images/avera-hospitality-interior.png" alt="Conceptual restaurant interior with warm light and burgundy seating" fill quality={90} sizes="(max-width: 900px) 100vw, 52vw"/></figure>
      <div className="manifesto-values" aria-label="What guides Avera Foods">
        <div><span>01</span><p>Quality &amp; consistency</p></div>
        <div><span>02</span><p>Brand development</p></div>
        <div><span>03</span><p>Franchise partnerships</p></div>
        <div><span>04</span><p>Customer experience</p></div>
      </div>
    </div>
  </section>
  <section className="partnership wrap"><div><h2>Let's grow<br/><em>together.</em></h2></div><div><p>Turn your entrepreneurial ambition into a business opportunity. Explore a franchise partnership with Avera’s first food brand.</p><Link className="button dark" href="/franchise">Explore franchise <Arrow/></Link></div></section>
  <section className="closing"><video autoPlay muted loop playsInline preload="none"><source src="/video/avera-original-colour-reveal.mp4" type="video/mp4"/></video><div><h2>Interested in<br/><em>working with Avera?</em></h2><Link className="text-link on-dark" href="/contact">Get in touch <Arrow/></Link></div></section>
  </main></>}

