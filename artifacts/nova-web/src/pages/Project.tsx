import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getGetProjectBySlugQueryKey, useGetProjectBySlug } from "@workspace/api-client-react";
import type { ProjectPost } from "@workspace/api-client-react";
import { asset, LoadError, SectionLabel } from "../components/Site";
import { usePageMeta } from "../lib/seo";

function projectPhoto(project: ProjectPost) {
  const text = `${project.suburb} ${project.title}`.toLowerCase();
  if (text.includes("apple") || text.includes("kitchen")) return asset("perth-kitchen.jpg");
  if (text.includes("cottesloe") || text.includes("pool") || text.includes("deck")) return asset("perth-pool-deck.jpg");
  if (text.includes("subiaco") || text.includes("driveway")) return asset("perth-driveway.jpg");
  return project.imageUrl || asset("perth-hero.jpg");
}
export default function Project() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const query = useGetProjectBySlug(slug, { query: { enabled: !!slug, queryKey: getGetProjectBySlugQueryKey(slug) } });
  const projectData = query.data;
  usePageMeta(projectData ? {
    title: `${projectData.title} — ${projectData.suburb}`,
    description: projectData.excerpt,
    image: projectPhoto(projectData),
  } : {});
  if (query.isLoading) return <main className="wrap" style={{ padding: "80px 0" }}><div className="skeleton" style={{ height: 420 }}/><div className="skeleton skeleton-line" style={{ width: "65%", marginTop: 30 }}/><div className="skeleton skeleton-line" style={{ width: "42%" }}/></main>;
  if (query.isError || !query.data) return <main className="wrap" style={{ padding: "80px 0" }}><LoadError title="this project" retry={() => void query.refetch()}/><div style={{ marginTop: 20 }}><Link className="inline-link" href="/blog"><ArrowLeft size={14}/> Back to project stories</Link></div></main>;
  const project = query.data;
  return <main><section className="detail-hero"><img src={projectPhoto(project)} alt={project.title}/><div className="wrap detail-title"><SectionLabel>{project.suburb} · {project.category}</SectionLabel><h1>{project.title}</h1><div className="meta-row"><span>Project {project.number}</span><span>{project.duration}</span><span>Completed {project.completedAt}</span></div></div></section>
    <section className="wrap detail-content"><div><Link className="inline-link" href="/blog"><ArrowLeft size={14}/> All project stories</Link><article className="article-body" style={{ marginTop: 28 }} data-testid="text-project-story">{project.body}</article></div><aside className="detail-aside"><h3>Project notes</h3><p><strong>Suburb</strong><br/>{project.suburb}</p><p><strong>Duration</strong><br/>{project.duration}</p><p><strong>Completed</strong><br/>{project.completedAt}</p><h3>Trades involved</h3><div className="trade-pills">{project.tradesUsed.map((item) => <span key={item}>{item}</span>)}</div><div style={{ marginTop: 30 }}><Link className="button" href={`/contact?service=${encodeURIComponent(project.tradesUsed[0] || "Multiple trades / full transformation")}`}>Plan something similar <ArrowRight size={14}/></Link></div></aside></section>
  </main>;
}
