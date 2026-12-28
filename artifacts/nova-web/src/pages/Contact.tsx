import { useEffect, useState } from "react";
import { faqJsonLd, usePageMeta } from "../lib/seo";
import { Mail, MapPin, Phone } from "lucide-react";
import { useListServices } from "@workspace/api-client-react";
import type { ServiceTrade } from "@workspace/api-client-react";
import { LoadError, QuoteForm, SectionLabel } from "../components/Site";

export default function Contact() {
  usePageMeta({
    title: "Contact NOVA Building Solutions — Perth Builders",
    description: "Request a quote for your Perth building, renovation or landscaping project. Call Yash on 0414 500 006 or Harsh on 0426 058 700, or send a project enquiry.",
    jsonLd: faqJsonLd([
      {
        q: "What areas does NOVA Building Solutions service?",
        a: "NOVA Building Solutions works across the Perth metropolitan area and Western Australia.",
      },
      {
        q: "How do I request a quote?",
        a: "Call Yash on 0414 500 006 or Harsh on 0426 058 700, email info@novabuildingsolutions.com.au, or submit the project enquiry form on this page.",
      },
    ]),
  });
  const [service, setService] = useState("");
  const services = useListServices();
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("service") ?? "";
    setService(value);
  }, []);
  return <main><section className="page-hero"><div className="wrap"><SectionLabel>Contact NOVA Building Solutions</SectionLabel><h1 className="page-title">Let’s talk about<br/>what comes next.</h1><p className="page-lede">Tell us where you are and what you’re thinking. Our Perth team will help find the right way forward.</p></div></section>
    <section className="section contact"><div className="wrap contact-grid"><div><SectionLabel>Talk to our team</SectionLabel><h2>Good conversations<br/>start here.</h2><p className="contact-copy">Reach out directly or send your project details using the form. We work across Perth and Western Australia.</p><div className="direct"><a href="tel:0414500006"><Phone size={16}/> Yash <span>0414 500 006</span></a><a href="tel:0426058700"><Phone size={16}/> Harsh <span>0426 058 700</span></a><a href="mailto:info@novabuildingsolutions.com.au"><Mail size={16}/> info@novabuildingsolutions.com.au</a><a href="https://www.novabuildingsolutions.com.au" target="_blank" rel="noreferrer"><MapPin size={16}/> www.novabuildingsolutions.com.au</a></div><div className="contact-meta">NOVA BUILDING SOLUTIONS PTY LTD<br/>ACN 702 355 833<br/>Perth &amp; Western Australia</div>
      {services.isError && <div style={{ marginTop: 24 }}><LoadError title="the service list" retry={() => void services.refetch()}/></div>}
    </div><QuoteForm initialService={service}/></div></section></main>;
}
