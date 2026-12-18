import { siteUrl } from "./site-url";

export default function sitemap(){if(!siteUrl)return [];return ["/","/about","/our-brands/the-laban-wala","/franchise","/franchise/enquiry","/testimonials","/contact"].map(path=>({url:new URL(path,siteUrl).toString(),changeFrequency:"monthly",priority:path==="/"?1:.7}))}
