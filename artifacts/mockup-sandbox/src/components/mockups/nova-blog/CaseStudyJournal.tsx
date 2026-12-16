import { useState } from "react";
import { ArrowRight, Calendar, Check, Clock, MapPin, Phone } from "lucide-react";
import "./_group.css";

const PROJECTS = [
  {
    id: 1,
    number: "01",
    suburb: "APPLECROSS",
    category: "Full kitchen & hybrid flooring renovation",
    title: "A lighter kitchen, a more connected home",
    excerpt:
      "Opening an enclosed 1990s floorplan into a bright open-plan kitchen, stone splashback, and continuous waterproof hybrid flooring across the main living zone.",
    duration: "5 weeks",
    completedAt: "October 2026",
    highlights: ["Structural nib-wall removal", "Custom kitchen cabinetry & stone splashback", "Wide-plank waterproof hybrid flooring"],
    trades: ["Carpentry", "Flooring", "Plaster & Gyprock", "Painting & Decorating"],
    image: "/__mockup/images/perth-kitchen.jpg",
  },
  {
    id: 2,
    number: "02",
    suburb: "COTTESLOE",
    category: "Retaining wall & composite decking",
    title: "Limestone lines meet a new poolside rhythm",
    excerpt:
      "Transforming a sloped sandy backyard into a terraced coastal retreat with reconstituted limestone retaining walls, poolside composite decking, and WPC wall cladding.",
    duration: "4 weeks",
    completedAt: "September 2026",
    highlights: ["Bobcat site levelling & compaction", "Reconstituted limestone retaining tiers", "Solid composite poolside deck & WPC cladding"],
    trades: ["Demolishing & Earthworks", "Fencing & Retaining", "Patios & Decking", "Landscaping"],
    image: "/__mockup/images/perth-pool-deck.jpg",
  },
  {
    id: 3,
    number: "03",
    suburb: "SUBIACO",
    category: "Exposed aggregate driveway & front yard",
    title: "A first impression built to last",
    excerpt:
      "Replacing cracked original paving with an architectural exposed aggregate driveway, rendered front piers, custom gates, and a fresh front yard makeover.",
    duration: "3 weeks",
    completedAt: "August 2026",
    highlights: ["Old paving removal & sub-base prep", "Exposed aggregate driveway & entry path", "Rendered piers, custom gates & reticulation"],
    trades: ["Demolishing & Earthworks", "Concrete", "Render & Texture Coating", "Landscaping"],
    image: "/__mockup/images/perth-driveway.jpg",
  },
];

const TRADE_FILTERS = ["All Trades", "Carpentry", "Flooring", "Concrete", "Patios & Decking", "Landscaping"];

export function CaseStudyJournal() {
  const [trade, setTrade] = useState("All Trades");
  const visible = PROJECTS.filter(
    (p) => trade === "All Trades" || p.trades.includes(trade)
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

      {/* Split Layout */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-10 px-8 py-12">
        {/* Left Sticky Dossier Sidebar */}
        <aside className="col-span-4 space-y-8">
          <div className="border-b border-[#34332d] pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d2a15e]">
              Project Dossiers
            </p>
            <h1 className="mt-3 text-4xl font-normal leading-[1.1] tracking-[-0.035em] text-[#f7f4ee]">
              Built work across Perth.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#a8a49b]">
              Filter our completed builds by trade to see scope, timelines, and finished details.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8f8b82]">
              Filter by Trade
            </h2>
            <div className="mt-3 flex flex-col gap-1.5">
              {TRADE_FILTERS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTrade(t)}
                  className={`flex items-center justify-between px-4 py-2.5 text-left text-sm transition ${
                    trade === t
                      ? "border-l-2 border-[#d2a15e] bg-[#252621] font-semibold text-[#f7f4ee]"
                      : "text-[#a8a49b] hover:bg-[#20211d] hover:text-[#f0ede6]"
                  }`}
                >
                  <span>{t}</span>
                  {trade === t && <ArrowRight className="h-3.5 w-3.5 text-[#d2a15e]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Team Card */}
          <div className="border border-[#3a3932] bg-[#21221e] p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d2a15e]">
              Have a similar project?
            </p>
            <p className="mt-2 text-sm text-[#d6d2c9]">
              Speak directly with our Perth team for a clear site measure and quote.
            </p>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between border border-[#3a3932] bg-[#191a18] px-3.5 py-2.5">
                <span className="text-xs text-[#b4afa4]">Yash</span>
                <span className="text-base font-bold tracking-wide text-[#f6d59a]">0414 500 006</span>
              </div>
              <div className="flex items-center justify-between border border-[#3a3932] bg-[#191a18] px-3.5 py-2.5">
                <span className="text-xs text-[#b4afa4]">Harsh</span>
                <span className="text-base font-bold tracking-wide text-[#f6d59a]">0426 058 700</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Structured Case Study Cards */}
        <main className="col-span-8 space-y-7">
          {visible.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden border border-[#34332d] bg-[#20211d] transition hover:border-[#d2a15e]/70"
            >
              <div className="grid grid-cols-12">
                <div className="relative col-span-5 min-h-[280px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[#191a18]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#e3b873]">
                    CASE {project.number}
                  </span>
                </div>
                <div className="col-span-7 flex flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">
                      <span className="inline-flex items-center gap-1 text-[#d2a15e]">
                        <MapPin className="h-3.5 w-3.5" /> {project.suburb}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {project.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {project.completedAt}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-normal leading-snug tracking-[-0.025em] text-[#f7f4ee]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-6 text-[#b4afa4]">{project.excerpt}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#2f2e29] pt-4">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-[#dedbd4]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#d2a15e]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#2f2e29] pt-4">
                    <button className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e3b873] hover:text-white">
                      Read full case study <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button className="border border-[#3c3b34] px-3.5 py-2 text-[11px] font-medium text-[#dedbd4] hover:border-[#d2a15e] hover:text-[#e3b873]">
                      Quote similar build
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
