import { useMemo, useState } from "react";
import { usePageMeta } from "../lib/seo";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useListProjects } from "@workspace/api-client-react";
import type { ProjectPost } from "@workspace/api-client-react";
import { asset, EmptyState, LoadError, LoadingCards, SectionLabel } from "../components/Site";

const photo = (project: ProjectPost) => {
  const text = `${project.suburb} ${project.title} ${project.slug}`.toLowerCase();
  if (text.includes("apple") || text.includes("kitchen")) return asset("perth-kitchen.jpg");
  if (text.includes("cottesloe") || text.includes("pool") || text.includes("deck")) return asset("perth-pool-deck.jpg");
  if (text.includes("subiaco") || text.includes("driveway")) return asset("perth-driveway.jpg");
  return project.imageUrl || asset("perth-hero.jpg");
};
export default function Blog() {
  usePageMeta({
    title: "Project Blog — Perth Renovation & Building Stories",
    description: "A closer look at NOVA projects across Perth: the decisions, details and transformations from first measure to final finish.",
  });
  const query = useListProjects();
  const [trade, setTrade] = useState("All projects");
  const trades = useMemo(() => Array.from(new Set((query.data ?? []).flatMap((project: ProjectPost) => project.tradesUsed))), [query.data]);
  const filtered = (query.data ?? []).filter((project: ProjectPost) => trade === "All projects" || project.tradesUsed.includes(trade));
  return <main><section className="page-hero"><div className="wrap"><SectionLabel>Project Blog · Perth, WA</SectionLabel><h1 className="page-title">Real homes.<br/>Thoughtful transformations.</h1><p className="page-lede">A closer look at the projects, decisions and details that bring a home together — from the first measure to the final finish.</p></div></section>
    <section className="wrap blog-list"><div className="blog-top"><div><SectionLabel>Built around real life</SectionLabel><h2>Stories from the work.</h2></div><label className="field"><span>Filter by trade</span><select aria-label="Filter projects by trade" value={trade} onChange={(event) => setTrade(event.target.value)} data-testid="select-project-trade"><option>All projects</option>{trades.map((item) => <option key={item}>{item}</option>)}</select></label></div>
      {query.isLoading ? <LoadingCards count={4}/> : query.isError ? <LoadError title="project stories" retry={() => void query.refetch()}/> : filtered.length ? filtered.map((project: ProjectPost) => <article className="blog-card" key={project.id} data-testid={`card-project-${project.slug}`}><img className="blog-photo" src={photo(project)} alt={project.title} loading="lazy"/><div className="blog-card-copy"><div className="meta-row"><span>{project.suburb}</span><span>{project.category}</span><span>{project.duration}</span></div><h2>{project.title}</h2><p>{project.excerpt}</p><Link className="inline-link" href={`/blog/${project.slug}`}>Read the case study <ArrowRight size={14}/></Link></div></article>) : <EmptyState title="No projects match this trade" body="Choose another trade or return to all project stories."/>}
    </section></main>;
}
