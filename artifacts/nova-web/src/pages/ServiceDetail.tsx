import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Hammer,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getGetServiceBySlugQueryKey,
  useGetServiceBySlug,
  useListProjects,
  useListServices,
} from "@workspace/api-client-react";
import type { ProjectPost, ServiceTrade } from "@workspace/api-client-react";
import {
  asset,
  LoadError,
  QuoteForm,
  SectionLabel,
} from "../components/Site";
import { faqJsonLd, serviceJsonLd, usePageMeta } from "../lib/seo";

const imageForProject = (project: ProjectPost) => {
  const key = `${project.slug} ${project.title} ${project.suburb}`.toLowerCase();
  if (key.includes("apple") || key.includes("kitchen")) return asset("perth-kitchen.jpg");
  if (key.includes("cottesloe") || key.includes("pool") || key.includes("deck")) return asset("perth-pool-deck.jpg");
  if (key.includes("subiaco") || key.includes("driveway")) return asset("perth-driveway.jpg");
  return project.imageUrl || asset("perth-hero.jpg");
};

const deliveryPillars = [
  {
    icon: Hammer,
    title: "Site measure & clear scope",
    body: "We walk your Perth property, confirm measurements, and give you a transparent written quote tailored to your budget.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed local trades & materials",
    body: "One coordinated NOVA team supplies durable materials suited to Western Australian conditions — no chasing separate subcontractors.",
  },
  {
    icon: Sparkles,
    title: "Clean finish & walkthrough",
    body: "We inspect every joint, edge, and finish with you on handover so the finished work looks right at home.",
  },
];

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug ?? "";

  const serviceQuery = useGetServiceBySlug(slug, {
    query: {
      enabled: Boolean(slug),
      queryKey: getGetServiceBySlugQueryKey(slug),
    },
  });

  const allServicesQuery = useListServices();
  const projectsQuery = useListProjects();

  const serviceData = serviceQuery.data;
  usePageMeta(serviceData ? {
    title: `${serviceData.name} in Perth`,
    description: serviceData.summary,
    image: serviceData.imageUrl,
    jsonLd: [
      serviceJsonLd(serviceData.name, serviceData.summary, serviceData.subServices, serviceData.slug),
      faqJsonLd([
        {
          q: `What does NOVA's ${serviceData.name} service include?`,
          a: `${serviceData.name} covers ${serviceData.subServices.join(", ")} across Perth and Western Australia.`,
        },
        {
          q: "How do I request a quote?",
          a: "Call Yash on 0414 500 006 or Harsh on 0426 058 700, or submit the project enquiry form at novabuildingsolutions.com.au/contact.",
        },
      ]),
    ],
  } : {});

  if (serviceQuery.isLoading) {
    return (
      <main className="wrap" style={{ padding: "80px 0" }}>
        <div className="skeleton" style={{ height: 380, marginBottom: 32 }} />
        <div className="skeleton skeleton-line" style={{ width: "52%" }} />
        <div className="skeleton skeleton-line" style={{ width: "36%" }} />
      </main>
    );
  }

  if (serviceQuery.isError || !serviceQuery.data) {
    return (
      <main className="wrap" style={{ padding: "80px 0" }}>
        <LoadError
          title="this service"
          retry={() => void serviceQuery.refetch()}
        />
        <div style={{ marginTop: 24 }}>
          <Link className="inline-link" href="/services">
            <ArrowLeft size={14} /> Back to all services
          </Link>
        </div>
      </main>
    );
  }

  const service = serviceQuery.data;
  const otherServices = (allServicesQuery.data ?? []).filter(
    (s: ServiceTrade) => s.slug !== service.slug,
  );
  const relatedProjects = (projectsQuery.data ?? []).filter(
    (p: ProjectPost) =>
      p.tradesUsed.some(
        (t) => t.toLowerCase() === service.name.toLowerCase(),
      ),
  );

  return (
    <main>
      <section className="detail-hero service-detail-hero">
        <img
          src={service.imageUrl || asset("perth-hero.jpg")}
          alt={service.name}
        />
        <div className="wrap detail-title">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="breadcrumb-row">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{service.name}</span>
            </div>
            <div className="meta-row" style={{ marginTop: 18 }}>
              <span>TRADE {service.number}</span>
              <span>/</span>
              <span>{service.group.toUpperCase()}</span>
              <span>/</span>
              <span>PERTH &amp; WA</span>
            </div>
            <h1>{service.name}</h1>
            <p className="service-hero-summary">{service.summary}</p>
            <div className="hero-buttons" style={{ marginTop: 28 }}>
              <a className="button" href="#service-quote">
                Request a quote for {service.name} <ArrowRight size={15} />
              </a>
              <a className="textlink" href="#service-quote">
                <Phone size={14} /> Call our Perth team
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section service-scope">
        <div className="wrap">
          <div className="service-scope-grid">
            <div>
              <SectionLabel>What’s included</SectionLabel>
              <h2 className="service-section-title">
                Complete {service.name.toLowerCase()} solutions.
              </h2>
              <p className="intro-copy" style={{ marginTop: 18 }}>
                Whether {service.name.toLowerCase()} is a standalone upgrade or
                part of a full Perth home renovation, NOVA manages preparation,
                materials, and execution under one point of contact.
              </p>
              <Link className="inline-link" href="/services">
                <ArrowLeft size={14} /> View all 10 core trades
              </Link>
            </div>

            <div className="subservice-grid">
              {service.subServices.map((item, idx) => (
                <motion.div
                  key={item}
                  className="subservice-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <span className="subservice-badge">
                    <Check size={14} />
                  </span>
                  <div>
                    <span className="subservice-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3>{item}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="wrap">
          <div className="process-head">
            <div>
              <SectionLabel>How NOVA delivers</SectionLabel>
              <h2>Built with care, start to finish.</h2>
            </div>
            <p>
              Every {service.name.toLowerCase()} project follows our disciplined
              Perth residential workflow — clear timelines, tidy sites, and no
              surprise variations.
            </p>
          </div>
          <div className="service-pillars">
            {deliveryPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  className="pillar-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="pillar-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="section blog">
          <div className="wrap">
            <div className="blog-top">
              <div>
                <SectionLabel>Recent Perth work</SectionLabel>
                <h2>Projects featuring {service.name}.</h2>
              </div>
              <Link className="inline-link" href="/blog">
                All project stories <ArrowRight size={14} />
              </Link>
            </div>
            <div className="stories">
              {relatedProjects.map((project) => (
                <article className="story" key={project.id}>
                  <Link href={`/blog/${project.slug}`}>
                    <div className="story-image">
                      <img
                        src={imageForProject(project)}
                        alt={project.title}
                      />
                      <span className="tag">{project.suburb}</span>
                    </div>
                    <div className="story-meta">
                      PROJECT {project.number} &nbsp; / &nbsp;{" "}
                      {project.category.toUpperCase()}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.excerpt}</p>
                    <span className="read-link">
                      Read the story <ArrowRight size={13} />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section other-trades-section">
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 28 }}>
            <div>
              <SectionLabel>Explore other trades</SectionLabel>
              <h2>Need more than one trade?</h2>
            </div>
            <p>
              Combine multiple trades into a single coordinated Perth renovation
              schedule.
            </p>
          </div>
          <div className="other-trades-grid">
            {otherServices.map((item: ServiceTrade) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="other-trade-pill"
              >
                <span className="other-trade-num">{item.number}</span>
                <span className="other-trade-name">{item.name}</span>
                <ArrowUpRight size={14} className="other-trade-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="service-quote">
        <div className="wrap contact-grid">
          <div>
            <SectionLabel>Get a tailored quote</SectionLabel>
            <h2>
              Planning a {service.name.toLowerCase()} project?
            </h2>
            <p className="contact-copy">
              Tell us about your home and suburb — Yash or Harsh will follow up
              to arrange a site measure and clear quote.
            </p>
            <div className="direct">
              <a href="tel:0414500006">
                <Phone size={15} /> Yash · 0414 500 006
              </a>
              <a href="tel:0426058700">
                <Phone size={15} /> Harsh · 0426 058 700
              </a>
            </div>
            <div className="contact-meta">
              info@novabuildingsolutions.com.au
              <br />
              www.novabuildingsolutions.com.au
              <br />
              Serving Perth &amp; Western Australia
            </div>
          </div>
          <QuoteForm initialService={service.name} />
        </div>
      </section>
    </main>
  );
}
