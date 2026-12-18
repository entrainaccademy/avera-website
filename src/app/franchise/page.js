import Link from "next/link";
import FranchiseMotion from "./franchise-motion";

export const metadata = {
  title: "Franchise Partnerships | Avera Foods",
  description: "Explore Avera Foods franchise partnerships and how we review locations, buildings and market fit for our food brands.",
};

function LocationDrawing() {
  return <svg className="franchise-map" viewBox="0 0 1000 370" role="img" aria-label="Illustration connecting a proposed place, building and market study">
    <defs><pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.25" fill="#d8d1c9"/></pattern></defs>
    <path d="M72 116 168 77 275 103 352 48 473 91 559 64 685 113 769 84 899 129 939 211 857 278 747 247 646 311 533 266 414 315 297 263 172 283 89 218Z" fill="url(#map-dots)"/>
    <path d="M188 218C305 82 484 104 545 191S745 289 837 152" fill="none" stroke="#c8102e" strokeWidth="2" strokeDasharray="5 8"/>
    <circle cx="188" cy="218" r="9" fill="#c8102e"/><circle cx="545" cy="191" r="9" fill="#c8102e"/><circle cx="837" cy="152" r="9" fill="#c8102e"/>
    <circle cx="188" cy="218" r="19" fill="none" stroke="#c8102e" opacity=".35"/><circle cx="545" cy="191" r="19" fill="none" stroke="#c8102e" opacity=".35"/><circle cx="837" cy="152" r="19" fill="none" stroke="#c8102e" opacity=".35"/>
  </svg>;
}

export default function FranchisePage() {
  return <main id="main" className="franchise-page"><FranchiseMotion/>
    <section className="franchise-hero" aria-labelledby="franchise-title"><h1 id="franchise-title">The right brand.<br/><em>The right place.</em></h1><p>We grow selectively. A strong franchise starts with a suitable location, a workable building and a clear understanding of the market.</p><Link className="franchise-hero-button" href="/franchise/enquiry">Start a conversation <span aria-hidden="true">↗</span></Link><div className="franchise-map-wrap"><LocationDrawing/><div className="franchise-map-card franchise-map-place"><strong>Place</strong><span>Where the brand can belong</span></div><div className="franchise-map-card franchise-map-building"><strong>Building</strong><span>Space that can work well</span></div><div className="franchise-map-card franchise-map-study"><strong>Study</strong><span>A decision grounded in fit</span></div></div></section>
    <section className="franchise-approach" aria-labelledby="franchise-approach-title"><div className="franchise-approach-intro"><h2 id="franchise-approach-title">A thoughtful path<br/>to partnership.</h2><p>We take time to understand the opportunity before moving forward. Each step helps us decide whether the brand, place and partner are a good fit.</p></div><div className="franchise-steps"><article><h3>Share your place.</h3><p>Tell us the city, neighbourhood and type of site you have in mind. Visibility, access and the surrounding audience all matter.</p></article><article><h3>Review the building.</h3><p>We look at the available space, layout, utilities and practical needs of an outlet before discussing a format.</p></article><article><h3>Study the fit.</h3><p>Together we review local demand, operating considerations and the brand’s requirements, then discuss whether to continue.</p></article></div></section>
    <section className="franchise-close"><h2>Have a place<br/><em>in mind?</em></h2><p>Share what you know about the location and your plans. We can start with a conversation.</p><Link className="button light" href="/franchise/enquiry">Discuss an opportunity <span aria-hidden="true">↗</span></Link></section>
  </main>;
}
