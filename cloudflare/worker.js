function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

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

        if (pathname === "/api/enquiries" && request.method === "GET") {
          const { results } = await env.DB.prepare(
            "SELECT * FROM enquiries ORDER BY id DESC LIMIT 50",
          ).all();
          return json((results || []).map(mapEnquiry));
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

    return env.ASSETS.fetch(request);
  },
};
