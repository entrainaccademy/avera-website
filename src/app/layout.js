import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import { siteUrl } from "./site-url";

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: "Avera Foods | Building Brands. Creating Experiences.", template: "%s | Avera Foods" },
  description: "Avera Foods develops distinctive food brands and business opportunities through multi-outlet growth and franchise partnerships.",
  openGraph: { title: "Avera Foods", description: "Building brands. Creating experiences.", type: "website" },
};
const links = [["About Avera", "/about"], ["Our Brands", "/our-brands/the-laban-wala"], ["Franchise", "/franchise"], ["Contact", "/contact"]];
export default function RootLayout({ children }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top" className="header"><Link className="logo" href="/" aria-label="Avera Foods home"><Image src="/avera-logo.png" alt="AveraFood Ventures Private Limited" width={1391} height={345} priority/></Link><nav aria-label="Main navigation">{links.map(([t,h]) => <Link key={h} href={h}>{t}</Link>)}</nav><Link className="header-cta" href="/contact">Let's connect ↗</Link><details className="mobile-menu"><summary>Menu</summary><div>{links.map(([t,h]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/contact">Contact us</Link></div></details></header>
    {children}
    <footer className="footer footer-split"><div className="footer-split-brand"><Link href="/" aria-label="Avera Foods home"><Image src="/avera-logo.png" alt="" width={1391} height={345} sizes="(max-width: 700px) 220px, 285px"/></Link><div><p>Building brands, creating<br/>experiences, growing together.</p><span>© {new Date().getFullYear()} Avera Foods. All rights reserved.</span></div></div><div className="footer-split-content"><nav className="footer-split-links" aria-label="Footer navigation"><div><h3>Explore</h3><Link href="/">Home</Link><Link href="/our-brands/the-laban-wala">Our brands</Link></div><div><h3>Company</h3><Link href="/about">About Avera</Link><Link href="/testimonials">Experiences</Link></div><div><h3>Opportunities</h3><Link href="/franchise">Franchise</Link><Link href="/contact">Business enquiries</Link></div><div><h3>Connect</h3><Link href="/contact">Contact us</Link><a href="#top">Back to top ↑</a></div></nav><div className="footer-split-contact"><div><h3>Have something in mind?</h3><p>Let’s talk about building what comes next.</p></div><Link href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div></div></footer>
  </body></html>;
}
