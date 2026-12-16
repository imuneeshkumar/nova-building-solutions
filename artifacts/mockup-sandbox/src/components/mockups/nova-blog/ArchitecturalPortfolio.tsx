import { useState } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import "./_group.css";

const PROJECTS = [
  {
    id: 1,
    number: "01",
    suburb: "APPLECROSS",
    category: "Indoor Renovation",
    title: "A lighter kitchen, a more connected home",
    summary: "Open-plan kitchen carpentry, stone splashback & waterproof hybrid flooring.",
    duration: "5 weeks",
    trades: ["Carpentry", "Flooring", "Plaster & Gyprock"],
    image: "/__mockup/images/perth-kitchen.jpg",
  },
  {
    id: 2,
    number: "02",
    suburb: "COTTESLOE",
    category: "Outdoor Living",
    title: "Limestone lines meet a new poolside rhythm",
    summary: "Terraced limestone retaining walls, composite poolside decking & WPC cladding.",
    duration: "4 weeks",
    trades: ["Fencing & Retaining", "Patios & Decking", "Landscaping"],
    image: "/__mockup/images/perth-pool-deck.jpg",
  },
  {
    id: 3,
    number: "03",
    suburb: "SUBIACO",
    category: "Structural & Exterior",
    title: "A first impression built to last",
    summary: "Exposed aggregate driveway, rendered boundary piers, custom gates & turf.",
    duration: "3 weeks",
    trades: ["Concrete", "Render & Texture Coating", "Landscaping"],
    image: "/__mockup/images/perth-driveway.jpg",
  },
  {
    id: 4,
    number: "04",
    suburb: "CLAREMONT",
    category: "Full Facade & Alfresco",
    title: "A cohesive exterior facelift from facade to alfresco",
    summary: "Acrylic texture rendering, full exterior painting & custom alfresco decking.",
    duration: "4 weeks",
    trades: ["Render & Texture Coating", "Painting & Decorating", "Patios & Decking"],
    image: "/__mockup/images/perth-hero.jpg",
  },
];

const CATEGORIES = ["All Projects", "Indoor Renovation", "Outdoor Living", "Structural & Exterior", "Full Facade & Alfresco"];

export function ArchitecturalPortfolio() {
  const [selected, setSelected] = useState("All Projects");
  const visible = PROJECTS.filter(
    (p) => selected === "All Projects" || p.category === selected
  );

  return (
    <div className="nova-blog-mockup">
      {/* Header */}
      <header className="border-b border-[#34332d] bg-[#191a18]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-8 py-4">
          <img
            src="/__mockup/images/nova-logo-dark-transparent.png"
            alt="NOVA Building Solutions"
            className="h-9 w-auto"
          />
          <nav className="flex items-center gap-8 text-[15px] font-medium text-[#d6d2c9]">
            <span>Home</span>
            <span>Services</span>
            <span className="text-[#d2a15e]">Project Blog</span>
            <span>Contact Us</span>
          </nav>
          <div className="flex items-center gap-3">
            <button className="inline-flex h-10 items-center gap-2 border border-[#3c3b34] px-4 text-xs font-semibold text-[#f0ede6]">
              <Phone className="h-3.5 w-3.5 text-[#d2a15e]" /> Call Us
            </button>
            <button className="inline-flex h-10 items-center gap-2 bg-[#d2a15e] px-4 text-xs font-semibold text-[#191a18]">
              Request a quote <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Studio Header + Metrics Strip */}
      <section className="border-b border-[#2e2d28] bg-[#21221e]">
        <div className="mx-auto max-w-[1200px] px-8 py-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d2a15e]">
            Built Across Perth &amp; Western Australia
          </p>
          <div className="mt-4 grid grid-cols-12 items-end gap-8">
            <h1 className="col-span-7 text-5xl font-normal leading-[1.05] tracking-[-0.04em] text-[#f7f4ee]">
              Selected residential builds &amp; renovation case studies.
            </h1>
            <div className="col-span-5 grid grid-cols-3 border-l border-[#3a3932] pl-8">
              <div>
                <div className="text-2xl font-semibold text-[#e3b873]">10</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">Core Trades</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#e3b873]">1</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">Local Team</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#e3b873]">WA</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">Perth Metro</div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setSelected(c)}
                className={`px-4 py-2 text-xs font-medium tracking-wide transition ${
                  selected === c
                    ? "bg-[#f0ede6] text-[#191a18]"
                    : "border border-[#3a3932] text-[#b4afa4] hover:border-[#d2a15e] hover:text-[#f0ede6]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2x2 Architectural Portfolio Grid */}
      <section className="mx-auto max-w-[1200px] px-8 py-12">
        <div className="grid grid-cols-2 gap-8">
          {visible.map((p) => (
            <article
              key={p.id}
              className="group relative overflow-hidden border border-[#32312b] bg-[#20211d]"
            >
              <div className="relative h-[370px] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161714] via-[#161714]/45 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                  <span className="bg-[#191a18]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e3b873] backdrop-blur-sm">
                    {p.number} · {p.suburb}
                  </span>
                  <span className="bg-[#191a18]/85 px-3 py-1.5 text-[11px] text-[#dedbd4] backdrop-blur-sm">
                    {p.duration}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#d2a15e]">
                    {p.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-normal leading-snug tracking-[-0.02em] text-[#ffffff]">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#d6d2c9]">{p.summary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#32312b] px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.trades.map((t) => (
                    <span
                      key={t}
                      className="border border-[#383730] px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-[#b4afa4]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#e3b873] group-hover:text-white">
                  Inspect <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#3a3932] bg-[#22231f] px-8 py-7">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#d2a15e]">
              Planning a Perth renovation?
            </p>
            <h3 className="mt-1 text-2xl font-normal text-[#f7f4ee]">
              Let’s talk through your home and prepare a clear quote.
            </h3>
          </div>
          <button className="inline-flex items-center gap-2 bg-[#d2a15e] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#191a18]">
            Start your project <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
