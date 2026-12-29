import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Facebook, Instagram, Menu, Moon, Phone, Sun, X } from "lucide-react";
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

const MEGA_GROUPS: Array<{ key: "Indoor" | "Structural" | "Outdoor"; label: string }> = [
  { key: "Indoor", label: "Indoor Renovations" },
  { key: "Structural", label: "Structural & Concrete" },
  { key: "Outdoor", label: "Outdoor & Landscaping" },
];

export function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const callTimer = useRef<number | null>(null);
  const [location] = useLocation();
  const { data: servicesData } = useListServices();

  const groupedServices = useMemo(() => {
    const all = servicesData ?? [];
    return MEGA_GROUPS.map((g) => ({
      ...g,
      items: all.filter((s: ServiceTrade) => s.group === g.key),
    }));
  }, [servicesData]);

  const openMega = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setCallOpen(false);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const openCall = () => {
    if (callTimer.current) {
      window.clearTimeout(callTimer.current);
      callTimer.current = null;
    }
    setMegaOpen(false);
    setCallOpen(true);
  };

  const scheduleCloseCall = () => {
    if (callTimer.current) window.clearTimeout(callTimer.current);
    callTimer.current = window.setTimeout(() => setCallOpen(false), 140);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMegaOpen(false);
        setCallOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      if (callTimer.current) window.clearTimeout(callTimer.current);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
    setCallOpen(false);
  }, [location]);

  const themeControl = (mobile = false) => (
    <button
      className={mobile ? "" : "call-link theme-btn"}
      onClick={toggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      data-testid={mobile ? "button-theme-mobile" : "button-theme"}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{mobile ? (dark ? "Light mode" : "Dark mode") : ""}</span>
    </button>
  );

  const isServicesActive = location === "/services" || location.startsWith("/services/");

  return <>
    {open && <button className="drawer-scrim" onClick={() => setOpen(false)} aria-label="Close navigation menu" data-testid="button-close-menu" />}
    <header
      className={`header ${open ? "drawer-open" : ""}`}
      onMouseLeave={scheduleCloseMega}
    >
      <div className="wrap navrow">
        <Link href="/" aria-label="NOVA home" data-testid="link-home-logo">
          <img
            className="logo"
            src={asset(dark ? "nova-logo-dark-transparent.png" : "nova-logo-light-transparent.png")}
            alt="NOVA Building Solutions"
          />
        </Link>

        <nav className={`navlinks ${open ? "open" : ""}`} aria-label="Main navigation">
          <Link href="/" aria-current={location === "/" ? "page" : undefined} data-testid="link-nav-home">
            Home
          </Link>

          <div
            className="nav-services-trigger"
            onMouseEnter={openMega}
            onFocus={openMega}
          >
            <Link
              href="/services"
              aria-current={isServicesActive ? "page" : undefined}
              className={`nav-services-link ${megaOpen ? "mega-active" : ""}`}
              data-testid="link-nav-services"
            >
              Services
              <ChevronDown
                size={13}
                className={`nav-chevron ${megaOpen ? "rotated" : ""}`}
              />
            </Link>
            <button
              type="button"
              className="mobile-sub-toggle"
              aria-label="Expand all services"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <ChevronDown
                size={16}
                className={`nav-chevron ${mobileServicesOpen ? "rotated" : ""}`}
              />
            </button>
          </div>

          {mobileServicesOpen && (
            <div className="mobile-services-list">
              {(servicesData ?? []).map((service: ServiceTrade) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="mobile-service-item"
                >
                  <span>{service.number}</span>
                  {service.name}
                </Link>
              ))}
            </div>
          )}

          <Link href="/blog" aria-current={location.startsWith("/blog") ? "page" : undefined} data-testid="link-nav-project-blog">
            Project Blog
          </Link>
          <Link href="/contact" aria-current={location === "/contact" ? "page" : undefined} data-testid="link-nav-contact-us">
            Contact Us
          </Link>

          <div className="mobile-theme">
            <span>Appearance</span>
            {themeControl(true)}
          </div>
          <a href="tel:0414500006" className="mobile-theme">
            Call Yash <span>0414 500 006</span>
          </a>
          <a href="tel:0426058700" className="mobile-theme">
            Call Harsh <span>0426 058 700</span>
          </a>
          <a
            href="https://www.facebook.com/NOVABuildingSolutionsPerth"
            className="mobile-theme"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NOVA Building Solutions on Facebook"
            data-testid="link-mobile-facebook"
          >
            Facebook <Facebook size={17} aria-hidden />
          </a>
          <a
            href="https://www.instagram.com/novabuildingperth"
            className="mobile-theme"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NOVA Building Solutions on Instagram"
            data-testid="link-mobile-instagram"
          >
            Instagram <Instagram size={17} aria-hidden />
          </a>
        </nav>

        <div className="actions">
          <div
            className="call-dropdown-wrap"
            onMouseEnter={openCall}
            onMouseLeave={scheduleCloseCall}
          >
            <button
              type="button"
              className={`call-link ${callOpen ? "call-active" : ""}`}
              onClick={() => setCallOpen((v) => !v)}
              aria-expanded={callOpen}
              aria-haspopup="menu"
              data-testid="button-call-us"
            >
              <Phone size={14} /> Call Us <ChevronDown size={13} className={`nav-chevron ${callOpen ? "rotated" : ""}`} />
            </button>
            <AnimatePresence>
              {callOpen && (
                <motion.div
                  className="call-popover"
                  role="menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  data-testid="popover-call-us"
                >
                  <div className="call-popover-title">Speak with our Perth team</div>
                  <a href="tel:0414500006" className="call-popover-item" role="menuitem">
                    <span className="call-popover-name">Yash</span>
                    <span className="call-popover-num">0414 500 006</span>
                  </a>
                  <a href="tel:0426058700" className="call-popover-item" role="menuitem">
                    <span className="call-popover-name">Harsh</span>
                    <span className="call-popover-num">0426 058 700</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {themeControl()}
          <Link href="/contact" className="quote-link" data-testid="link-header-quote">
            Request a quote <ArrowRight size={14} />
          </Link>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            data-testid="button-menu"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            data-testid="services-mega-menu"
          >
            <div className="wrap mega-grid">
              <div className="mega-intro">
                <div className="eyebrow">Ten core trades</div>
                <h3>Complete residential building &amp; renovations.</h3>
                <p>
                  Select any trade to inspect what’s included, see Perth projects,
                  and request a direct quote.
                </p>
                <Link
                  href="/services"
                  className="inline-link"
                  onClick={() => setMegaOpen(false)}
                >
                  View full services directory <ArrowRight size={13} />
                </Link>
              </div>

              {groupedServices.map((col) => (
                <div className="mega-col" key={col.key}>
                  <div className="mega-col-title">{col.label}</div>
                  <div className="mega-col-list">
                    {col.items.map((service: ServiceTrade) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="mega-item"
                        onClick={() => setMegaOpen(false)}
                        data-testid={`mega-link-${service.slug}`}
                      >
                        <span className="mega-num">{service.number}</span>
                        <div className="mega-item-body">
                          <span className="mega-item-name">{service.name}</span>
                          <span className="mega-item-hint">
                            {service.subServices.slice(0, 2).join(" · ")}
                          </span>
                        </div>
                        <ArrowUpRight size={14} className="mega-item-arrow" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  </>;
}

export function Footer({ dark }: { dark: boolean }) {
  return <footer className="footer">
    <div className="wrap foot-grid">
      <div className="foot-brand">
        <Link href="/" aria-label="NOVA homepage"><img className="footlogo" src={asset("nova-logo-dark-transparent.png")} alt="NOVA Building Solutions" /></Link>
        <p className="foot-desc">Complete residential building, renovation and landscaping across Perth &amp; Western Australia.</p>
        <div className="foot-social">
          <a href="https://www.facebook.com/NOVABuildingSolutionsPerth" target="_blank" rel="noopener noreferrer" aria-label="NOVA Building Solutions on Facebook" data-testid="link-facebook"><Facebook size={17} aria-hidden /></a>
          <a href="https://www.instagram.com/novabuildingperth" target="_blank" rel="noopener noreferrer" aria-label="NOVA Building Solutions on Instagram" data-testid="link-instagram"><Instagram size={17} aria-hidden /></a>
        </div>
      </div>
      <nav className="foot-col" aria-label="Site footer">
        <h4>Explore</h4>
        <Link href="/services">Services</Link>
        <Link href="/blog">Project Blog</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/contact" className="foot-quote">Request a quote <ArrowRight size={13} aria-hidden /></Link>
      </nav>
      <div className="foot-col">
        <h4>Talk to our team</h4>
        <a href="tel:0414500006">Yash · <span>0414 500 006</span></a>
        <a href="tel:0426058700">Harsh · <span>0426 058 700</span></a>
        <a href="mailto:info@novabuildingsolutions.com.au">info@novabuildingsolutions.com.au</a>
        <span className="foot-note">Perth &amp; Western Australia</span>
      </div>
    </div>
    <div className="wrap foot-bottom">
      <span className="foot-company">NOVA BUILDING SOLUTIONS PTY LTD · <span className="nobr">ACN: 702 355 833</span></span>
      <a className="backtop" href="#top" aria-label="Back to top" data-testid="link-back-to-top"><ArrowUp size={16} /></a>
    </div>
    <div className="wrap footcredit">This website is designed and maintained by <a href="https://www.midlandcomputers.com.au" target="_blank" rel="noopener noreferrer">Midland&nbsp;Computers</a></div>
    <span className="sr-only">{dark ? "Dark" : "Light"} theme</span>
  </footer>;
}

export function PageFrame({ children, dark, toggle }: { children: ReactNode; dark: boolean; toggle: () => void }) {
  return <div className="nova" id="top"><div className="topbar"><div className="wrap"><span>Perth &amp; Western Australia <strong>— Built around your vision</strong></span><div className="top-right"><span>Design · Build · Renovation · Supply</span><span>Local team · Complete solutions</span></div></div></div><Header dark={dark} toggle={toggle} />{children}<Footer dark={dark} /></div>;
}

export function LoadingCards({ count = 3 }: { count?: number }) {
  return <div className="stories" aria-label="Loading content">{Array.from({ length: count }, (_, i) => <div className="skeleton skeleton-card" key={i}><div className="skeleton-line" style={{ margin: "180px 18px 10px", width: "65%" }} /><div className="skeleton-line" style={{ margin: "10px 18px", width: "42%" }} /></div>)}</div>;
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
  if (sent) return <div className="form-card success" role="status" data-testid="status-enquiry-sent"><Check size={30} /><h3>Thanks, {sent.name}.</h3><p>Your project note is with the NOVA team. We’ll be in touch soon.</p><p><strong>Reference {sent.referenceCode}</strong></p><button onClick={() => setSent(null)}>Send another enquiry <ArrowRight size={14} /></button></div>;
  return <form className="form-card" onSubmit={submit}><h3>Request a quote</h3><div className="fields">
    <div className="field"><label htmlFor="quote-name">Name</label><input id="quote-name" name="name" autoComplete="name" placeholder="Your name" minLength={2} required data-testid="input-name" /></div>
    <div className="field"><label htmlFor="quote-phone">Phone</label><input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="04xx xxx xxx" minLength={6} required data-testid="input-phone" /></div>
    <div className="field"><label htmlFor="quote-email">Email <span>(optional)</span></label><input id="quote-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" data-testid="input-email" /></div>
    <div className="field"><label htmlFor="quote-suburb">Project suburb</label><input id="quote-suburb" name="suburb" placeholder="e.g. Applecross" minLength={2} required data-testid="input-suburb" /></div>
    <div className="field wide"><label htmlFor="quote-service">What do you need?</label><select id="quote-service" name="serviceNeeded" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required data-testid="select-service"><option value="" disabled>Select a service</option>{serviceOptions.map((service: ServiceTrade) => <option key={service.id} value={service.name}>{service.name}</option>)}<option value="Multiple trades / full transformation">Multiple trades / full transformation</option></select></div>
    <div className="field wide"><label htmlFor="quote-details">Project details</label><textarea id="quote-details" name="details" placeholder="Tell us what you have in mind..." minLength={5} required data-testid="input-details" /></div>
  </div>{error && <p className="form-error" role="alert">{error}</p>}<button className="submit" type="submit" disabled={mutation.isPending} data-testid="button-submit-enquiry">{mutation.isPending ? "Sending your enquiry…" : "Send project enquiry"}<ArrowRight size={15} /></button></form>;
}

export function SectionLabel({ children }: { children: ReactNode }) { return <div className="eyebrow">{children}</div>; }
