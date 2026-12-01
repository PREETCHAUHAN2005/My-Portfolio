import { Link } from "react-router-dom";
import { Code2, MessagesSquare, ScanLine } from "lucide-react";
import { promptProjects } from "../data/projects";

export default function PromptProjects() {
  return (
    <section id="prompts" className="section shell" aria-labelledby="prompt-heading" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="prompt-heading">Prompt Engineering Projects</h2>
        <p>I’m currently exploring how investigative prompts can distinguish a source-backed finding from an open question.</p>
      </div>
      <div className="prompt-grid">
        {promptProjects.map(({ project, domain, instruction, purpose, promptUrl }) => (
          <article key={project.slug} className={"prompt-card " + project.slug}>
            <div className="prompt-card-heading">
              <span className="symbol" aria-hidden="true">{project.slug === "annotateiq" ? <ScanLine /> : <MessagesSquare />}</span>
              <div><p className="meta">{domain}</p><h3><Link to={"/work/" + project.slug}>{project.title}</Link></h3></div>
            </div>
            <div className="instruction"><p className="kicker">What the prompt asks</p><p>{instruction}</p></div>
            <p className="card-body">{purpose}</p>
            <div className="card-links">
              <a className="text-link" href={promptUrl} target="_blank" rel="noopener noreferrer" aria-label={"Read the prompt source for " + project.title}>
                <Code2 size={17} aria-hidden="true" />Read prompt source
              </a>
              <Link className="quiet-link" to={"/work/" + project.slug} aria-label={project.title + " case study"}>Case study</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
