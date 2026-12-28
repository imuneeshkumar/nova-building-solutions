import { useEffect, useMemo, useState } from "react";
import { usePageMeta } from "../lib/seo";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Hammer, Phone, ShieldCheck } from "lucide-react";
import { useListProjects, useListServices } from "@workspace/api-client-react";
import type { ProjectPost, ServiceTrade } from "@workspace/api-client-react";
import { asset, EmptyState, LoadError, LoadingCards, QuoteForm, SectionLabel } from "../components/Site";

const heroSlides = [
  { file: "perth-hero.jpg", label: "Alfresco & Exterior Render" },
  { file: "perth-kitchen.jpg", label: "Custom Kitchen & Hybrid Flooring" },
  { file: "perth-pool-deck.jpg", label: "Poolside Decking & Limestone" },
  { file: "perth-driveway.jpg", label: "Exposed Aggregate & Front Yard" },
  { file: "perth-bathroom.jpg", label: "Luxury Bathroom & Tiling" },
];

const filters = ["All", "Indoor", "Outdoor", "Structural"];
const steps = [
  ["01", "Listen & plan", "We hear what matters, walk the site and shape a clear scope around your vision and budget."],
  ["02", "Quote & prepare", "A considered quote, agreed materials and a schedule that gets the moving parts aligned."],
  ["03", "Build with care", "Your dedicated team coordinates the work and keeps you updated as your home takes shape."],
  ["04", "Walk through", "We check the details together and make sure the finished work feels right at home."],
];
const reasons = ["Quality workmanship", "Competitive pricing", "Premium quality materials", "Previous job references available", "Complete solutions from start to finish", "We work with your budget"];

const imageForProject = (project: ProjectPost) => {
  const key = `${project.slug} ${project.title} ${project.suburb}`.toLowerCase();
  if (key.includes("apple") || key.includes("kitchen")) return asset("perth-kitchen.jpg");
  if (key.includes("cottesloe") || key.includes("pool") || key.includes("deck")) return asset("perth-pool-deck.jpg");
  if (key.includes("subiaco") || key.includes("driveway")) return asset("perth-driveway.jpg");
  return project.imageUrl || asset("perth-hero.jpg");
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Home() {
  usePageMeta();
  const [filter, setFilter] = useState("All");
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const services = useListServices();
  const projects = useListProjects();

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  const handleTouchStart = (event: React.TouchEvent) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    if (Math.abs(delta) > 45) {
      setActiveSlide((prev) =>
        delta < 0
          ? (prev + 1) % heroSlides.length
          : (prev - 1 + heroSlides.length) % heroSlides.length,
      );
    }
    setTouchStartX(null);
  };

  const visible = useMemo(
    () => (services.data ?? []).filter((trade: ServiceTrade) => filter === "All" || trade.group === filter),
    [services.data, filter],
  );
  const featured = (projects.data ?? []).filter((project: ProjectPost) => project.featured).slice(0, 3);

  return <main>
    <section
      className="hero"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setPaused(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setPaused(false); }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-carousel" aria-hidden="true">
        <div
          className="hero-track"
          style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
        >
          {heroSlides.map((slide) => (
            <div className="hero-slide" key={slide.file}>
              <img src={asset(slide.file)} alt={slide.label} />
            </div>
          ))}
        </div>
        <div className="hero-scrim" />
      </div>

      <div className="wrap">
        <div className="hero-content">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05}>
            <SectionLabel>Perth homes, made more yours</SectionLabel>
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={0.14}>
            You dream it.<br /><em>We build it.</em>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={0.24}>
            From the first site measure to the final detail, one local team brings your home transformation together — inside, outside, and everything in between.
          </motion.p>
          <motion.div className="hero-buttons" variants={fadeUp} initial="hidden" animate="visible" custom={0.34}>
            <Link className="button" href="/contact">Start your project <ArrowRight size={15} /></Link>
            <a className="textlink" href="#contact"><Phone size={14} /> Talk to our team</a>
          </motion.div>
        </div>
      </div>

      <div className="hero-controls" aria-label="Hero showcase slides">
        <span className="hero-slide-caption">
          {String(activeSlide + 1).padStart(2, "0")} — {String(heroSlides.length).padStart(2, "0")} &nbsp; / &nbsp; {heroSlides[activeSlide].label.toUpperCase()}
        </span>
        <div className="hero-dots" role="tablist">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.file}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Show slide ${idx + 1}: ${slide.label}`}
              className={`hero-dot ${idx === activeSlide ? "active" : ""}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="proofbar"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="wrap proof">
          <div className="prooflead">A better build<br />starts with a good team.</div>
          <div className="proofitem"><Check size={15} /> Start-to-finish delivery</div>
          <div className="proofitem"><Check size={15} /> Quality, without compromise</div>
          <div className="proofitem"><Check size={15} /> Clear, personal communication</div>
        </div>
      </motion.div>
    </section>

    <section className="section intro">
      <div className="wrap intro-grid">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={0}
        >
          <SectionLabel>More than a builder</SectionLabel>
          <h2>One team. Every<br />part of <span>the picture.</span></h2>
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={0.12}
        >
          <p className="intro-copy">
            A kitchen that finally works for your family. A limestone wall that gives the garden its shape. A poolside deck made for long Perth afternoons. NOVA brings the people, materials and know-how together to make the whole project feel simpler.
          </p>
          <Link className="inline-link" href="/services">Meet your all-in-one team <ArrowRight size={14} /></Link>
        </motion.div>
      </div>
    </section>

    <section className="section services-section" id="services">
      <div className="wrap">
        <motion.div
          className="section-head"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
        >
          <div>
            <SectionLabel>Ten core trades, one point of contact</SectionLabel>
            <h2>Good work runs<br />right through.</h2>
          </div>
          <p>Less coordinating. More care in the details. Hover or select any trade to explore its full scope and Perth project work.</p>
        </motion.div>

        <div className="filter" role="group" aria-label="Filter services">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              data-testid={`button-filter-${item.toLowerCase()}`}
            >
              {item === "All" ? "All trades" : item === "Indoor" ? "Inside" : item === "Outdoor" ? "Outside" : item}
            </button>
          ))}
        </div>

        {services.isLoading ? (
          <LoadingCards count={4} />
        ) : services.isError ? (
          <LoadError title="services" retry={() => void services.refetch()} />
        ) : visible.length ? (
          <div className="trade-grid">
            {visible.map((trade: ServiceTrade, index: number) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.045, 0.35), ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/services/${trade.slug}`}
                  className="trade trade-interactive"
                  data-testid={`card-trade-${trade.slug}`}
                  aria-label={`View ${trade.name} details`}
                >
                  <span className="trade-num">{trade.number}</span>
                  <div>
                    <div className="trade-heading-row">
                      <h3>{trade.name}</h3>
                      <span className="trade-group-chip">{trade.group}</span>
                    </div>
                    <p>{trade.summary}</p>
                  </div>
                  <span className="trade-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState title="No trades in this group" body="Try another filter to explore NOVA’s core services." />
        )}

        <div style={{ marginTop: 32 }}>
          <Link className="inline-link" href="/services">Explore all services <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>

    <section className="feature">
      <motion.div
        className="feature-image"
        role="img"
        aria-label="Poolside composite decking beside a limestone retaining wall"
        style={{ backgroundImage: `url("${asset("perth-pool-deck.jpg")}")` }}
        initial={{ opacity: 0.65, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="feature-copy"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        custom={0.1}
      >
        <SectionLabel>The NOVA difference</SectionLabel>
        <h2>Thoughtful from<br />ground to gathering.</h2>
        <p>Our best work is the kind that feels like it always belonged. We look at the full picture — the structure underneath, the finish you touch, and the way you want to live in it.</p>
        <div className="feature-list">
          <span><Hammer size={14} /> Skilled local trades</span>
          <span><ShieldCheck size={14} /> Materials we trust</span>
        </div>
        <Link className="inline-link" href="/contact" style={{ color: "#f4efe6", alignSelf: "flex-start" }}>
          Tell us what you're planning <ArrowRight size={14} />
        </Link>
      </motion.div>
    </section>

    <section className="section process">
      <div className="wrap">
        <motion.div
          className="process-head"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
        >
          <div>
            <SectionLabel>A clear path from here</SectionLabel>
            <h2>Your project, in<br />good hands.</h2>
          </div>
          <p>We keep the process personal and practical. You’ll know what’s next, who’s on site, and how each part fits the bigger plan.</p>
        </motion.div>
        <div className="steps">
          {steps.map(([num, title, text], idx) => (
            <motion.article
              className="step"
              key={num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stepnum">{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="section blog">
      <div className="wrap">
        <motion.div
          className="blog-top"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
        >
          <div>
            <SectionLabel>From the project journal</SectionLabel>
            <h2>Made here, in Perth.</h2>
          </div>
          <Link className="inline-link" href="/blog">Explore project stories <ArrowRight size={14} /></Link>
        </motion.div>

        {projects.isLoading ? (
          <LoadingCards />
        ) : projects.isError ? (
          <LoadError title="project stories" retry={() => void projects.refetch()} />
        ) : featured.length ? (
          <div className="stories">
            {featured.map((project, idx) => (
              <motion.article
                className="story"
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/blog/${project.slug}`} aria-label={`Read about ${project.title}`}>
                  <div className="story-image">
                    <img src={imageForProject(project)} alt={project.category || project.title} />
                    <span className="tag">{project.suburb}</span>
                  </div>
                  <div className="story-meta">PROJECT {project.number} &nbsp; / &nbsp; {project.category.toUpperCase()}</div>
                  <h3>{project.title}</h3>
                  <p>{project.excerpt}</p>
                  <span className="read-link">Read the story <ArrowRight size={13} /></span>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <EmptyState title="Project stories are on the way" body="Check back soon to see recent transformations across Perth." />
        )}
      </div>
    </section>

    <section className="section why">
      <div className="wrap why-row">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={0}
        >
          <SectionLabel>Why NOVA</SectionLabel>
          <h2>Good people.<br />Good work.<br />No loose ends.</h2>
          <p>We care about what you’re building and how it feels to get there. Straight conversations, capable hands and a finish you’ll be proud to come home to.</p>
        </motion.div>
        <div className="reasons">
          {reasons.map((reason, idx) => (
            <motion.div
              className="reason"
              key={reason}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: idx * 0.055 }}
            >
              <Check size={15} />{reason}
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
        >
          <SectionLabel>Let's make a start</SectionLabel>
          <h2>Tell us what<br />you have in mind.</h2>
          <p className="contact-copy">A quick conversation is a good place to begin. Share a little about your project and our Perth team will be in touch.</p>
          <div className="direct">
            <a href="tel:0414500006"><Phone size={15} /> Yash · 0414 500 006</a>
            <a href="tel:0426058700"><Phone size={15} /> Harsh · 0426 058 700</a>
          </div>
          <div className="contact-meta">info@novabuildingsolutions.com.au<br />www.novabuildingsolutions.com.au<br />Serving Perth &amp; Western Australia</div>
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.12}
        >
          <QuoteForm />
        </motion.div>
      </div>
    </section>
  </main>;
}
