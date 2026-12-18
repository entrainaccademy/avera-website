import ContactEnquiryForm from "../../contact-enquiry-form";

export const metadata = {
  title: "Franchise Enquiry | Avera Foods",
  description: "Tell Avera Foods about your proposed location, building and plans for a franchise partnership.",
};

export default function FranchiseEnquiryPage() {
  return <main id="main"><section className="franchise-enquiry" aria-labelledby="franchise-enquiry-title"><div className="franchise-enquiry-intro"><h1 id="franchise-enquiry-title">Tell us about<br/><em>your place.</em></h1><p>Start with the location and building you have in mind. These details help us understand whether a franchise conversation makes sense.</p><div className="franchise-enquiry-checks"><span>Location</span><span>Building</span><span>Business plans</span></div></div><ContactEnquiryForm/></section></main>;
}
