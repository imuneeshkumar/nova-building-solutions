import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowUpRight, Check, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useCreateEnquiry, useListServices } from "@workspace/api-client-react";
import type { Enquiry, EnquiryInput, ServiceTrade } from "@workspace/api-client-react";

export const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
export function useTheme() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("nova-theme") !== "light"; } catch { return true; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("nova-theme", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);
  return { dark, toggle: () => setDark((value) => !value) };
}

export function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { setOpen(false); }, [location]);
  const links = [["/", "Home"], ["/services", "Services"], ["/blog", "Project Blog"], ["/contact", "Contact Us"]];
  const themeControl = (mobile = false) => <button className={mobile ? "" : "call-link theme-btn"} onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} data-testid={mobile ? "button-theme-mobile" : "button-theme"}>{dark ? <Sun size={16}/> : <Moon size={16}/>}<span>{mobile ? (dark ? "Light mode" : "Dark mode") : ""}</span></button>;
  return <>
    {open && <button className="drawer-scrim" onClick={() => setOpen(false)} aria-label="Close navigation menu" data-testid="button-close-menu"/>}
    <header className={`header ${open ? "drawer-open" : ""}`}><div className="wrap navrow">
      <Link href="/" aria-label="NOVA home" data-testid="link-home-logo"><img className="logo" src={asset(dark ? "nova-logo-dark-transparent.png" : "nova-logo-light-transparent.png")} alt="NOVA Building Solutions"/></Link>
      <nav className={`navlinks ${open ? "open" : ""}`} aria-label="Main navigation">
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={location === href ? "page" : undefined} data-testid={`link-nav-${label.toLowerCase().replaceAll(" ", "-")}`}>{label}</Link>)}
        <div className="mobile-theme"><span>Appearance</span>{themeControl(true)}</div>
        <a href="tel:0414500006" className="mobile-theme">Call Yash <span>0414 500 006</span></a>
      </nav>
      <div className="actions"><a className="call-link" href="tel:0414500006" data-testid="link-call-yash"><Phone size={14}/> Call Yash</a>{themeControl()}<Link href="/contact" className="quote-link" data-testid="link-header-quote">Request a quote <ArrowRight size={14}/></Link><button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} data-testid="button-menu">{open ? <X size={21}/> : <Menu size={21}/>}</button></div>
    </div></header>
  </>;
}

export function Footer({ dark }: { dark: boolean }) {
  return <footer className="footer"><div className="wrap footrow">
    <Link href="/" aria-label="NOVA homepage"><img className="footlogo" src={asset("nova-logo-dark-transparent.png")} alt="NOVA Building Solutions"/></Link>
    <span>NOVA BUILDING SOLUTIONS PTY LTD · ACN: 702 355 833</span>
    <div className="footlinks"><Link href="/services">Services</Link><Link href="/blog">Project Blog</Link><Link href="/contact">Contact</Link><a href="mailto:info@novabuildingsolutions.com.au">Email NOVA</a></div>
    <a className="backtop" href="#top" aria-label="Back to top" data-testid="link-back-to-top"><ArrowUpRight size={16}/></a>
    <span className="sr-only">{dark ? "Dark" : "Light"} theme</span>
  </div></footer>;
}

export function PageFrame({ children, dark, toggle }: { children: ReactNode; dark: boolean; toggle: () => void }) {
  return <div className="nova" id="top"><div className="topbar"><div className="wrap"><span>Perth &amp; Western Australia <strong>— Built around your vision</strong></span><div className="top-right"><span>Design · Build · Renovation · Supply</span><span>Local team · Complete solutions</span></div></div></div><Header dark={dark} toggle={toggle}/>{children}<Footer dark={dark}/></div>;
}

export function LoadingCards({ count = 3 }: { count?: number }) {
  return <div className="stories" aria-label="Loading content">{Array.from({ length: count }, (_, i) => <div className="skeleton skeleton-card" key={i}><div className="skeleton-line" style={{ margin: "180px 18px 10px", width: "65%" }}/><div className="skeleton-line" style={{ margin: "10px 18px", width: "42%" }}/></div>)}</div>;
}
export function LoadError({ title, retry }: { title: string; retry: () => void }) {
  return <div className="state-card" role="alert"><h3>We couldn’t load {title}.</h3><p>Please check your connection and try again.</p><button className="retry" onClick={retry} data-testid="button-retry">Try again</button></div>;
}
export function EmptyState({ title, body }: { title: string; body: string }) {
  return <div className="state-card"><h3>{title}</h3><p>{body}</p></div>;
}

export function QuoteForm({ initialService = "" }: { initialService?: string }) {
  const mutation = useCreateEnquiry();
  const { data: serviceData } = useListServices();
  const [sent, setSent] = useState<Enquiry | null>(null);
  const [error, setError] = useState("");
  const [selectedService, setSelectedService] = useState(initialService);
  useEffect(() => { if (initialService) setSelectedService(initialService); }, [initialService]);
  const serviceOptions = serviceData ?? [];
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError("");
    const form = new FormData(event.currentTarget);
    const input: EnquiryInput = {
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim() || null,
      suburb: String(form.get("suburb") || "").trim(),
      serviceNeeded: String(form.get("serviceNeeded") || "").trim(),
      details: String(form.get("details") || "").trim(),
    };
    mutation.mutate({ data: input }, { onSuccess: (result) => setSent(result), onError: () => setError("Your enquiry could not be sent just now. Please call us or try again.") });
  };
  if (sent) return <div className="form-card success" role="status" data-testid="status-enquiry-sent"><Check size={30}/><h3>Thanks, {sent.name}.</h3><p>Your project note is with the NOVA team. We’ll be in touch soon.</p><p><strong>Reference {sent.referenceCode}</strong></p><button onClick={() => setSent(null)}>Send another enquiry <ArrowRight size={14}/></button></div>;
  return <form className="form-card" onSubmit={submit}><h3>Request a quote</h3><div className="fields">
    <div className="field"><label htmlFor="quote-name">Name</label><input id="quote-name" name="name" autoComplete="name" placeholder="Your name" minLength={2} required data-testid="input-name"/></div>
    <div className="field"><label htmlFor="quote-phone">Phone</label><input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="04xx xxx xxx" minLength={6} required data-testid="input-phone"/></div>
    <div className="field"><label htmlFor="quote-email">Email <span>(optional)</span></label><input id="quote-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" data-testid="input-email"/></div>
    <div className="field"><label htmlFor="quote-suburb">Project suburb</label><input id="quote-suburb" name="suburb" placeholder="e.g. Applecross" minLength={2} required data-testid="input-suburb"/></div>
    <div className="field wide"><label htmlFor="quote-service">What do you need?</label><select id="quote-service" name="serviceNeeded" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required data-testid="select-service"><option value="" disabled>Select a service</option>{serviceOptions.map((service: ServiceTrade) => <option key={service.id} value={service.name}>{service.name}</option>)}<option value="Multiple trades / full transformation">Multiple trades / full transformation</option></select></div>
    <div className="field wide"><label htmlFor="quote-details">Project details</label><textarea id="quote-details" name="details" placeholder="Tell us what you have in mind..." minLength={5} required data-testid="input-details"/></div>
  </div>{error && <p className="form-error" role="alert">{error}</p>}<button className="submit" type="submit" disabled={mutation.isPending} data-testid="button-submit-enquiry">{mutation.isPending ? "Sending your enquiry…" : "Send project enquiry"}<ArrowRight size={15}/></button></form>;
}

export function SectionLabel({ children }: { children: ReactNode }) { return <div className="eyebrow">{children}</div>; }
