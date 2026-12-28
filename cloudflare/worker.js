function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      ...SECURITY_HEADERS,
    },
  });
}

/**
 * Security headers applied to every response (API and static assets).
 * HSTS is set here because the zone-level HSTS setting was not applied;
 * the header has the same browser-enforced effect.
 */
const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=15552000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.facebook.com https://connect.facebook.net; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://www.facebook.com https://connect.facebook.net; frame-src 'self' https://www.googletagmanager.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
};

function mapService(row) {
  return {
    id: row.id,
    number: row.number,
    slug: row.slug,
    name: row.name,
    group: row.group,
    summary: row.summary,
    subServices: typeof row.sub_services === "string" ? JSON.parse(row.sub_services) : row.sub_services,
    imageUrl: row.image_url,
  };
}

function mapProject(row) {
  return {
    id: row.id,
    number: row.number,
    slug: row.slug,
    title: row.title,
    suburb: row.suburb,
    category: row.category,
    excerpt: row.excerpt,
    body: row.body,
    tradesUsed: typeof row.trades_used === "string" ? JSON.parse(row.trades_used) : row.trades_used,
    duration: row.duration,
    completedAt: row.completed_at,
    imageUrl: row.image_url,
    featured: Boolean(row.featured),
  };
}

function mapEnquiry(row) {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    name: row.name,
    phone: row.phone,
    email: row.email ?? null,
    suburb: row.suburb,
    serviceNeeded: row.service_needed,
    details: row.details,
    status: row.status,
    createdAt: row.created_at,
  };
}

function generateReferenceCode() {
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `NOVA-${hex}`;
}

const SITE_ORIGIN = "https://www.novabuildingsolutions.com.au";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absoluteImage(imageUrl) {
  if (!imageUrl) return `${SITE_ORIGIN}/images/og-default.jpg`;
  return imageUrl.startsWith("http") ? imageUrl : `${SITE_ORIGIN}${imageUrl}`;
}

/**
 * Rewrites the head of the SPA's index.html with per-page title,
 * description and Open Graph/Twitter tags so that crawlers which do not
 * execute JavaScript (Facebook, WhatsApp, messaging apps) still see the
 * right card for /services/:slug and /blog/:slug.
 */
function injectMeta(html, meta) {
  const title = escapeHtml(meta.title);
  const desc = escapeHtml(meta.description);
  const image = absoluteImage(meta.image);
  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = out.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`);
  out = out.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${image}$2`);
  out = out.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${SITE_ORIGIN}${escapeHtml(meta.path)}$2`);
  out = out.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`);
  out = out.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${image}$2`);
  return out;
}

async function serveWithMeta(request, env, meta) {
  const assetResponse = await env.ASSETS.fetch(request);
  const html = await assetResponse.text();
  const headers = new Headers(assetResponse.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  headers.set("Content-Type", "text/html; charset=utf-8");
  return new Response(injectMeta(html, meta), {
    status: assetResponse.status,
    statusText: assetResponse.statusText,
    headers,
  });
}

async function serveSitemap(env) {
  const [services, projects] = await Promise.all([
    env.DB.prepare("SELECT slug FROM services ORDER BY number ASC").all(),
    env.DB.prepare("SELECT slug FROM projects ORDER BY number ASC").all(),
  ]);
  const paths = [
    "/",
    "/services",
    ...((services.results || []).map((row) => `/services/${row.slug}`)),
    "/blog",
    ...((projects.results || []).map((row) => `/blog/${row.slug}`)),
    "/contact",
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${SITE_ORIGIN}${p}</loc></url>`).join("\n") +
    "\n</urlset>\n";
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      ...SECURITY_HEADERS,
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname.startsWith("/api/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            ...SECURITY_HEADERS,
          },
        });
      }

      try {
        if (pathname === "/api/healthz" && request.method === "GET") {
          return json({ status: "ok" });
        }

        if (pathname === "/api/services" && request.method === "GET") {
          const group = url.searchParams.get("group");
          const stmt = group
            ? env.DB.prepare('SELECT * FROM services WHERE "group" = ? ORDER BY number ASC').bind(group)
            : env.DB.prepare("SELECT * FROM services ORDER BY number ASC");
          const { results } = await stmt.all();
          return json((results || []).map(mapService));
        }

        const serviceMatch = pathname.match(/^\/api\/services\/([^/]+)$/);
        if (serviceMatch && request.method === "GET") {
          const slug = decodeURIComponent(serviceMatch[1]);
          const row = await env.DB.prepare("SELECT * FROM services WHERE slug = ? LIMIT 1")
            .bind(slug)
            .first();
          if (!row) return json({ error: "Service not found" }, 404);
          return json(mapService(row));
        }

        if (pathname === "/api/projects" && request.method === "GET") {
          const trade = url.searchParams.get("trade")?.trim().toLowerCase();
          const { results } = await env.DB.prepare("SELECT * FROM projects ORDER BY number ASC").all();
          let mapped = (results || []).map(mapProject);
          if (trade) {
            mapped = mapped.filter((p) =>
              p.tradesUsed.some((t) => t.toLowerCase() === trade),
            );
          }
          return json(mapped);
        }

        const projectMatch = pathname.match(/^\/api\/projects\/([^/]+)$/);
        if (projectMatch && request.method === "GET") {
          const slug = decodeURIComponent(projectMatch[1]);
          const row = await env.DB.prepare("SELECT * FROM projects WHERE slug = ? LIMIT 1")
            .bind(slug)
            .first();
          if (!row) return json({ error: "Project not found" }, 404);
          return json(mapProject(row));
        }

        if (pathname === "/api/enquiries" && request.method === "POST") {
          const body = await request.json().catch(() => null);
          if (!body || typeof body !== "object") {
            return json({ error: "Invalid request body" }, 400);
          }
          const name = String(body.name || "").trim();
          const phone = String(body.phone || "").trim();
          const email = body.email ? String(body.email).trim() || null : null;
          const suburb = String(body.suburb || "").trim();
          const serviceNeeded = String(body.serviceNeeded || "").trim();
          const details = String(body.details || "").trim();

          if (name.length < 2 || phone.length < 6 || suburb.length < 2 || serviceNeeded.length < 2 || details.length < 5) {
            return json(
              { error: "Please fill in all required fields (name, phone, suburb, service, and project details)." },
              400,
            );
          }

          // length caps: reject oversized submissions instead of storing them
          if (
            name.length > 200 || phone.length > 40 || (email && email.length > 254) || suburb.length > 100 ||
            serviceNeeded.length > 200 || details.length > 5000
          ) {
            return json({ error: "One or more fields are too long. Please shorten your enquiry." }, 400);
          }

          const referenceCode = generateReferenceCode();
          const createdAt = new Date().toISOString();

          const inserted = await env.DB.prepare(
            "INSERT INTO enquiries (reference_code, name, phone, email, suburb, service_needed, details, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?) RETURNING *",
          )
            .bind(referenceCode, name, phone, email, suburb, serviceNeeded, details, createdAt)
            .first();

          return json(mapEnquiry(inserted), 201);
        }

        return json({ error: "Not found" }, 404);
      } catch (err) {
        return json({ error: "Internal server error" }, 500);
      }
    }

    if (pathname === "/sitemap.xml" && request.method === "GET") {
      return serveSitemap(env);
    }

    // Per-page meta injection for detail pages (for crawlers that do not run JS)
    if (request.method === "GET") {
      const servicePage = pathname.match(/^\/services\/([^/]+)$/);
      const blogPage = pathname.match(/^\/blog\/([^/]+)$/);

      if (servicePage) {
        const slug = decodeURIComponent(servicePage[1]);
        const row = await env.DB.prepare("SELECT slug, name, summary, image_url FROM services WHERE slug = ? LIMIT 1")
          .bind(slug)
          .first();
        if (row) {
          return serveWithMeta(request, env, {
            title: `${row.name} in Perth | NOVA Building Solutions`,
            description: row.summary,
            image: row.image_url,
            path: pathname,
          });
        }
      }

      if (blogPage) {
        const slug = decodeURIComponent(blogPage[1]);
        const row = await env.DB.prepare("SELECT slug, title, suburb, excerpt, image_url FROM projects WHERE slug = ? LIMIT 1")
          .bind(slug)
          .first();
        if (row) {
          return serveWithMeta(request, env, {
            title: `${row.title} — ${row.suburb} | NOVA Building Solutions`,
            description: row.excerpt,
            image: row.image_url,
            path: pathname,
          });
        }
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      headers.set(key, value);
    }
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
