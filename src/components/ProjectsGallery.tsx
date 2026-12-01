import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, projects } from "../data/projects";
import type { Category } from "../data/projects";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

export default function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  return (
    <section id="work" className="section shell" aria-labelledby="work-heading" tabIndex={-1}>
      <div className="section-heading"><h2 id="work-heading">Project index</h2></div>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((item) => <button key={item} aria-pressed={filter === item} type="button" onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <ul className="project-list">
        {visible.map((project) => (
          <li key={project.slug}>
            <div className="project-name"><span className="meta">{project.category}</span><h3><Link to={"/work/" + project.slug}>{project.title}</Link></h3></div>
            <div className="project-result"><strong>{project.metrics[0].value}</strong><span>{project.metrics[0].label}</span></div>
            <a className="quiet-link" href={project.source.href} target="_blank" rel="noopener noreferrer"
              aria-label={project.title + " — " + project.source.label}>{project.source.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
