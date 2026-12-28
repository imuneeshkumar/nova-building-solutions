import { useMemo, useState } from "react";
import { usePageMeta } from "../lib/seo";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { useListServices } from "@workspace/api-client-react";
import type { ServiceTrade } from "@workspace/api-client-react";
import { asset, EmptyState, LoadError, SectionLabel } from "../components/Site";

const groups = ["All", "Indoor", "Outdoor", "Structural"];
export default function Services() {
  usePageMeta({
    title: "Building & Renovation Services in Perth",
    description: "Ten core trades under one roof: carpentry, concrete, patios and decking, fencing, plaster, painting, render, flooring, landscaping and earthworks across Perth.",
  });
  const [group, setGroup] = useState("All");
  const query = useListServices();
  const services = useMemo(() => (query.data ?? []).filter((service: ServiceTrade) => group === "All" || service.group === group), [query.data, group]);
  return <main><section className="page-hero"><div className="wrap"><SectionLabel>One team, ten core trades</SectionLabel><h1 className="page-title">Everything your home needs,<br />under one roof.</h1><p className="page-lede">From indoor renovations to outdoor transformations and structural groundwork, NOVA brings the right people together to move your project forward.</p></div></section>
    <section className="wrap directory"><div className="section-head"><div><SectionLabel>Our services</SectionLabel><h2>Choose your starting point.</h2></div><p>Each trade is delivered with clear communication, considered materials and care for the whole project.</p></div>
      <div className="filter" role="group" aria-label="Filter services">{groups.map((item) => <button key={item} className={group === item ? "active" : ""} onClick={() => setGroup(item)} aria-pressed={group === item} data-testid={`button-service-filter-${item.toLowerCase()}`}>{item === "All" ? "All services" : item}</button>)}</div>
      {query.isLoading ? <div className="trade-grid">{Array.from({ length: 6 }, (_, i) => <div className="skeleton skeleton-card" key={i} />)}</div> : query.isError ? <LoadError title="services" retry={() => void query.refetch()} /> : services.length ? services.map((service: ServiceTrade) => <article className="service-card" key={service.id} data-testid={`service-${service.slug}`}>
        <Link href={`/services/${service.slug}`}><img className="service-image" src={service.imageUrl || asset("perth-hero.jpg")} alt={service.name} loading="lazy" /></Link>
        <div>
          <span className="trade-num">{service.number} / {service.group}</span>
          <h2><Link href={`/services/${service.slug}`} className="service-title-link">{service.name}</Link></h2>
          <p>{service.summary}</p>
          <ul>{service.subServices.map((sub) => <li key={sub}><Check size={14} />{sub}</li>)}</ul>
        </div>
        <div className="service-card-actions">
          <Link className="inline-link service-cta" href={`/services/${service.slug}`} data-testid={`link-detail-${service.slug}`}>View details <ArrowRight size={14} /></Link>
          <Link className="service-quote-sub" href={`/contact?service=${encodeURIComponent(service.name)}`} data-testid={`link-quote-${service.slug}`}>Request a quote</Link>
        </div>
      </article>) : <EmptyState title="No services in this group" body="Choose another category to see the services NOVA can deliver." />}
    </section><div style={{ height: 100 }} />
  </main>;
}
