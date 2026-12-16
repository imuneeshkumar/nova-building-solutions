import { useState } from "react";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import "./_group.css";

const PROJECTS = [
  {
    id: 1,
    number: "01",
    suburb: "APPLECROSS",
    category: "Kitchen & Hybrid Flooring",
    title: "A lighter kitchen, a more connected home",
    excerpt:
      "Opening an enclosed 1990s floorplan into a bright open-plan kitchen, stone splashback, and continuous waterproof hybrid flooring across the main living zone.",
    duration: "5 weeks",
    completedAt: "October 2026",
    trades: ["Carpentry", "Flooring", "Plaster & Gyprock", "Painting & Decorating"],
    image: "/__mockup/images/perth-kitchen.jpg",
    featured: true,
  },
  {
    id: 2,
    number: "02",
    suburb: "COTTESLOE",
    category: "Retaining Wall & Composite Decking",
    title: "Limestone lines meet a new poolside rhythm",
    excerpt:
      "Transforming a sloped sandy backyard into a terraced coastal retreat with reconstituted limestone retaining walls, poolside composite decking, and WPC wall cladding.",
    duration: "4 weeks",
    completedAt: "September 2026",
    trades: ["Demolishing & Earthworks", "Fencing & Retaining", "Patios & Decking", "Landscaping"],
    image: "/__mockup/images/perth-pool-deck.jpg",
    featured: false,
  },
  {
    id: 3,
    number: "03",
    suburb: "SUBIACO",
    category: "Exposed Aggregate & Front Yard",
    title: "A first impression built to last",
    excerpt:
      "Replacing cracked original paving with an architectural exposed aggregate driveway, rendered front piers, custom gates, and a fresh front yard makeover.",
    duration: "3 weeks",
    completedAt: "August 2026",
    trades: ["Demolishing & Earthworks", "Concrete", "Render & Texture Coating", "Landscaping"],
    image: "/__mockup/images/perth-driveway.jpg",
    featured: false,
  },
  {
    id: 4,
    number: "04",
    suburb: "CLAREMONT",
    category: "Exterior Render & Alfresco Fitout",
    title: "A cohesive exterior facelift from facade to alfresco",
    excerpt:
      "Modernising a double-storey family residence with acrylic texture rendering, full exterior painting, and a custom alfresco decking and patio extension.",
    duration: "4 weeks",
    completedAt: "July 2026",
    trades: ["Render & Texture Coating", "Painting & Decorating", "Patios & Decking"],
    image: "/__mockup/images/perth-hero.jpg",
    featured: false,
  },
];

const FILTERS = ["All Stories", "Carpentry", "Flooring", "Patios & Decking", "Concrete", "Landscaping"];

export function EditorialMagazine() {
  const [activeFilter, setActiveFilter] = useState("All Stories");
  const lead = PROJECTS[0];
  const rest = PROJECTS.slice(1).filter(
    (p) => activeFilter === "All Stories" || p.trades.includes(activeFilter)
  );

  return (
    <div className="nova-blog-mockup">
      {/* Header */}
      <header className="border-b border-[#34332d] bg-[#191a18]/95">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-8 py-4">
          <img
            src="/__mockup/images/nova-logo-dark-transparent.png"
            alt="NOVA Building Solutions"
            className="h-9 w-auto"
          />
          <nav className="flex items-center gap-8 text-[15px] font-medium text-[#d6d2c9]">
            <span className="cursor-pointer hover:text-[#d2a15e]">Home</span>
            <span className="cursor-pointer hover:text-[#d2a15e]">Services</span>
            <span className="cursor-pointer text-[#d2a15e]">Project Blog</span>
            <span className="cursor-pointer hover:text-[#d2a15e]">Contact Us</span>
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

      {/* Editorial Masthead */}
      <section className="mx-auto max-w-[1200px] px-8 pb-10 pt-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#34332d] pb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d2a15e]">
              NOVA Journal · Perth Residential Transformations
            </p>
            <h1 className="mt-3 text-5xl font-normal tracking-[-0.04em] text-[#f7f4ee]">
              Project Blog
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a8a49b]">
            Real homes across Perth — how our trades sequence strip-outs, structural framing,
            finishes, and outdoor living into one smooth build.
          </p>
        </div>

        {/* Featured Cover Story */}
        <article className="mt-10 grid grid-cols-12 overflow-hidden border border-[#34332d] bg-[#22231f]">
          <div className="relative col-span-7 min-h-[420px]">
            <img
              src={lead.image}
              alt={lead.title}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-5 top-5 bg-[#191a18]/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e3b873]">
              Featured Case Study · {lead.suburb}
            </span>
          </div>
          <div className="col-span-5 flex flex-col justify-between p-10">
            <div>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-[#b4afa4]">
                <span className="inline-flex items-center gap-1.5 text-[#d2a15e]">
                  <MapPin className="h-3.5 w-3.5" /> {lead.suburb}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {lead.duration}
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-normal leading-[1.15] tracking-[-0.03em] text-[#f7f4ee]">
                {lead.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#b4afa4]">{lead.excerpt}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {lead.trades.map((t) => (
                  <span
                    key={t}
                    className="border border-[#3c3b34] bg-[#191a18] px-2.5 py-1 text-[11px] text-[#d6d2c9]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#34332d] pt-6">
              <span className="text-xs text-[#8f8b82]">Completed {lead.completedAt}</span>
              <button className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e3b873] hover:text-[#f7f4ee]">
                Read full story <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>

        {/* Filter Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8a49b]">
            Recent Perth Builds
          </h3>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 text-xs font-medium transition ${
                  activeFilter === f
                    ? "bg-[#d2a15e] text-[#191a18]"
                    : "border border-[#34332d] text-[#b4afa4] hover:border-[#d2a15e] hover:text-[#f0ede6]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Magazine Grid */}
        <div className="mt-8 grid grid-cols-3 gap-7 pb-16">
          {rest.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col border border-[#2f2e29] bg-[#20211d] transition hover:border-[#d2a15e]/70"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <span className="bg-[#191a18]/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#e3b873]">
                    {project.suburb}
                  </span>
                  <span className="bg-[#191a18]/90 px-2.5 py-1 text-[10px] text-[#dedbd4]">
                    {project.duration}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#d2a15e]">
                    {project.category}
                  </p>
                  <h4 className="mt-2 text-xl font-normal leading-snug tracking-[-0.02em] text-[#f7f4ee] group-hover:text-[#e3b873]">
                    {project.title}
                  </h4>
                  <p className="mt-3 text-xs leading-6 text-[#a8a49b]">{project.excerpt}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#2f2e29] pt-4 text-xs">
                  <span className="text-[#8f8b82]">{project.completedAt}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#e3b873]">
                    Read story <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
