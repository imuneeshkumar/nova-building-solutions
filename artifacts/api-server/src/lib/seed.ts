import { db, servicesTable, projectsTable } from "@workspace/db";
import { count } from "drizzle-orm";
import { logger } from "./logger";

const SEED_SERVICES = [
  {
    number: "01",
    slug: "carpentry",
    name: "Carpentry",
    group: "Indoor",
    summary: "Bespoke kitchens, structural framing, internal & external doors, and complete residential fitouts.",
    subServices: [
      "Custom kitchens & cabinetry installation",
      "Structural wall & roof framing",
      "Internal, external & feature doors",
      "Complete residential fitouts & trim",
    ],
    imageUrl: "/images/perth-kitchen.jpg",
  },
  {
    number: "02",
    slug: "flooring",
    name: "Flooring",
    group: "Indoor",
    summary: "Laminate & hybrid flooring, carpet, living area tiling, bathroom renovations, stone panels, splashbacks, and epoxy flooring.",
    subServices: [
      "Laminate & waterproof hybrid flooring",
      "Residential carpet supply & installation",
      "Living area porcelain & ceramic tiling",
      "Complete bathroom renovations & waterproofing",
      "Elevation, stone panels & kitchen splashbacks",
      "Garage & workshop epoxy flooring",
    ],
    imageUrl: "/images/perth-kitchen.jpg",
  },
  {
    number: "03",
    slug: "painting-and-decorating",
    name: "Painting & Decorating",
    group: "Indoor",
    summary: "Crisp interior and weather-resistant exterior residential painting with thorough surface preparation.",
    subServices: [
      "Full interior walls, ceilings & woodwork",
      "Exterior facade & eaves painting",
      "Feature walls & architectural coatings",
      "Pre-sale refresh & renovation finishes",
    ],
    imageUrl: "/images/perth-hero.jpg",
  },
  {
    number: "04",
    slug: "plaster-and-gyprock",
    name: "Plaster & Gyprock",
    group: "Indoor",
    summary: "Flush-jointed gyprock walls, suspended and pitched ceilings, and clean architectural cornices.",
    subServices: [
      "Gyprock wall lining & partition framing",
      "Ceiling sheeting, sagging repairs & bulkheads",
      "Architectural & classic cornice installation",
      "Hardwall plastering & seamless patching",
    ],
    imageUrl: "/images/perth-kitchen.jpg",
  },
  {
    number: "05",
    slug: "demolishing-and-earthworks",
    name: "Demolishing & Earthworks",
    group: "Structural",
    summary: "Safe internal strip-outs, full house demolition, Bobcat & truck services, site preparation, compaction, and clearing.",
    subServices: [
      "Internal renovation strip-outs",
      "Full house & structure demolition",
      "Bobcat & tipper truck services",
      "Site preparation, levelling & compaction",
      "Site clearing & rubbish removal",
    ],
    imageUrl: "/images/perth-driveway.jpg",
  },
  {
    number: "06",
    slug: "concrete",
    name: "Concrete",
    group: "Structural",
    summary: "Engineered residential slabs, exposed aggregate driveways, alfresco pads, and garden paths built for Perth soils.",
    subServices: [
      "House extensions & shed concrete slabs",
      "Exposed aggregate driveways & crossovers",
      "Honed, liquid limestone & coloured concrete",
      "Perimeter paths & alfresco entertainment pads",
    ],
    imageUrl: "/images/perth-driveway.jpg",
  },
  {
    number: "07",
    slug: "render-and-texture-coating",
    name: "Render & Texture Coating",
    group: "Structural",
    summary: "Modern cement and acrylic exterior rendering plus durable architectural texture coatings.",
    subServices: [
      "Sand-finish cement rendering",
      "Flexible acrylic render systems",
      "Architectural texture coating for facades",
      "Boundary wall & pier rendering",
    ],
    imageUrl: "/images/perth-hero.jpg",
  },
  {
    number: "08",
    slug: "fencing-and-retaining",
    name: "Fencing & Retaining",
    group: "Outdoor",
    summary: "Custom gates, engineered retaining walls, classic Perth limestone walls, and boundary property improvements.",
    subServices: [
      "Reconstituted & natural limestone retaining walls",
      "Colorbond, slat & feature boundary fencing",
      "Custom pedestrian & driveway gates",
      "Property boundary upgrades & privacy screens",
    ],
    imageUrl: "/images/perth-pool-deck.jpg",
  },
  {
    number: "09",
    slug: "landscaping",
    name: "Landscaping",
    group: "Outdoor",
    summary: "Complete front and backyard makeovers including paving, premium artificial and natural turf, reticulation, and garden beds.",
    subServices: [
      "Complete front & backyard makeovers",
      "Outdoor paving & courtyard stonework",
      "Premium artificial grass & natural roll-on turf",
      "Automated reticulation & structured garden beds",
    ],
    imageUrl: "/images/perth-driveway.jpg",
  },
  {
    number: "10",
    slug: "patios-and-decking",
    name: "Patios & Decking",
    group: "Outdoor",
    summary: "Low-maintenance solid composite decking, poolside and alfresco entertainment areas, patios, and decorative WPC wall cladding.",
    subServices: [
      "Premium solid composite decking",
      "Poolside & alfresco entertainment decks",
      "Decorative WPC exterior wall cladding",
      "Custom patios & shaded outdoor living",
    ],
    imageUrl: "/images/perth-pool-deck.jpg",
  },
];

const SEED_PROJECTS = [
  {
    number: "01",
    slug: "applecross-kitchen-and-hybrid-flooring-renovation",
    title: "A lighter kitchen, a more connected home",
    suburb: "APPLECROSS",
    category: "Full kitchen & hybrid flooring renovation",
    excerpt:
      "Opening an enclosed 1990s floorplan into a bright open-plan kitchen, stone splashback, and continuous waterproof hybrid flooring across the main living zone.",
    body: `This Applecross family loved their location near the river, but the original kitchen felt boxed off from the dining and alfresco zones. Rather than juggling separate trades, they brought NOVA Building Solutions in to manage the entire renovation from strip-out to final paint coat.

We started with a controlled internal strip-out and structural framing adjustment to remove the dividing nib wall, followed by fresh gyprock ceilings, square-set cornices, and full electrical rough-in coordination. Our carpentry team installed custom cabinetry paired with natural stone panels and a seamless splashback.

To unify the downstairs footprint, we laid wide-plank waterproof hybrid flooring through the kitchen, hallway, and living area, finishing with crisp interior painting throughout. Delivered on schedule and within the family's target budget, the result is a warm, practical heart of the home.`,
    tradesUsed: ["Carpentry", "Flooring", "Plaster & Gyprock", "Painting & Decorating"],
    duration: "5 weeks",
    completedAt: "October 2026",
    imageUrl: "/images/perth-kitchen.jpg",
    featured: true,
  },
  {
    number: "02",
    slug: "cottesloe-limestone-retaining-and-poolside-decking",
    title: "Limestone lines meet a new poolside rhythm",
    suburb: "COTTESLOE",
    category: "Retaining wall & composite decking",
    excerpt:
      "Transforming a sloped sandy backyard into a terraced coastal retreat with reconstituted limestone retaining walls, poolside composite decking, and WPC wall cladding.",
    body: `Coastal Perth blocks often come with uneven levels and harsh summer sun. For this Cottesloe residence, our brief was to turn an underused sloped yard beside the pool into a durable, low-maintenance entertaining sanctuary.

Our earthworks crew began with Bobcat excavation, site levelling, and compaction before building crisp reconstituted limestone retaining walls to create two generous garden tiers. Around the pool edge, our decking specialists framed and installed premium solid composite decking engineered to handle salt air and wet feet without splintering or annual oiling.

We tied the alfresco wall together with warm decorative WPC wall cladding, new garden beds, and automated reticulation — creating an outdoor space built for long Perth afternoons.`,
    tradesUsed: ["Demolishing & Earthworks", "Fencing & Retaining", "Patios & Decking", "Landscaping"],
    duration: "4 weeks",
    completedAt: "September 2026",
    imageUrl: "/images/perth-pool-deck.jpg",
    featured: true,
  },
  {
    number: "03",
    slug: "subiaco-exposed-aggregate-driveway-and-front-yard",
    title: "A first impression built to last",
    suburb: "SUBIACO",
    category: "Exposed aggregate driveway & front yard",
    excerpt:
      "Replacing cracked original paving with an architectural exposed aggregate driveway, rendered front piers, custom gates, and a fresh front yard makeover.",
    body: `Street appeal sets the tone for the entire home. The owners of this Subiaco property wanted to replace ageing brick paving and tired garden beds with a clean, modern entrance that required minimal upkeep.

Our demolition and earthworks team cleared the old paving, prepared and compacted the sub-base, and formed a new reinforced exposed aggregate concrete driveway and entry path. Alongside the concrete works, we rendered and texture-coated the front boundary piers, fitted matching custom gates, and completed the front yard with fresh turf, structured garden beds, and reticulation.

With one point of contact coordinating every stage, the driveway, rendering, fencing, and landscaping came together cleanly with zero gaps between trades.`,
    tradesUsed: ["Demolishing & Earthworks", "Concrete", "Render & Texture Coating", "Fencing & Retaining", "Landscaping"],
    duration: "3 weeks",
    completedAt: "August 2026",
    imageUrl: "/images/perth-driveway.jpg",
    featured: true,
  },
  {
    number: "04",
    slug: "claremont-complete-home-exterior-render-and-alfresco",
    title: "A cohesive exterior facelift from facade to alfresco",
    suburb: "CLAREMONT",
    category: "Exterior rendering, painting & alfresco fitout",
    excerpt:
      "Modernising a double-storey family residence with acrylic texture rendering, full exterior painting, and a custom alfresco decking and patio extension.",
    body: `When a home's brickwork starts to date the whole streetscape, a coordinated exterior upgrade transforms how the property feels and performs. For this Claremont family home, NOVA delivered an end-to-end exterior refresh.

Our renderers applied a smooth acrylic render and architectural texture coating across the main facade and boundary walls, followed by full exterior painting across eaves, gutters, and trims. Out back, we extended the alfresco living zone with composite decking, WPC feature cladding, and perimeter paving so the rear elevation matched the crisp new street front.`,
    tradesUsed: ["Render & Texture Coating", "Painting & Decorating", "Patios & Decking", "Landscaping"],
    duration: "4 weeks",
    completedAt: "July 2026",
    imageUrl: "/images/perth-hero.jpg",
    featured: false,
  },
];

let seeded = false;

export async function ensureSeeded(): Promise<void> {
  if (seeded) return;

  try {
    const [{ value: serviceCount }] = await db
      .select({ value: count() })
      .from(servicesTable);
    if (serviceCount === 0) {
      await db.insert(servicesTable).values(SEED_SERVICES).onConflictDoNothing();
      logger.info({ count: SEED_SERVICES.length }, "Seeded core trade services");
    }

    const [{ value: projectCount }] = await db
      .select({ value: count() })
      .from(projectsTable);
    if (projectCount === 0) {
      await db.insert(projectsTable).values(SEED_PROJECTS).onConflictDoNothing();
      logger.info({ count: SEED_PROJECTS.length }, "Seeded project blog posts");
    }

    seeded = true;
  } catch (err) {
    logger.error({ err }, "Failed to seed database");
    throw err;
  }
}
