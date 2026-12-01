import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, Code2, MessagesSquare, ScanLine } from "lucide-react";
import { promptProjects } from "../data/projects";

function PromptCard({ item }: { item: (typeof promptProjects)[number] }) {
  const [index, setIndex] = useState(0);
  const { project, domain, purpose, examples, promptUrl } = item;
  const example = examples[index];
  const risk = project.slug === "annotateiq";
  return (
    <article className={"prompt-card " + project.slug} aria-labelledby={project.slug + "-title"}>
      <div className="prompt-card-heading">
        <span className="symbol" aria-hidden="true">{risk ? <ScanLine /> : <MessagesSquare />}</span>
        <div><p className="meta">{domain}</p><h3 id={project.slug + "-title"}><Link to={"/work/" + project.slug}>{project.title}</Link></h3></div>
      </div>
      <p className="card-body">{purpose}</p>
      <div className="trace-controls" role="group" aria-label={project.title + " scenarios"}>
        {examples.map(({ label }, position) => <button type="button" key={label}
          aria-pressed={position === index} aria-controls={project.slug + "-trace"}
          onClick={() => setIndex(position)}>{label}</button>)}
      </div>
      <div className="prompt-trace" id={project.slug + "-trace"} aria-live="polite" aria-atomic="true">
        <p className="trace-label">Example question</p>
        <p className="trace-question">“{example.question}”</p>
        <p className="trace-instruction">{example.instruction}</p>
        <div className="trace-output"><ArrowDownRight size={18} aria-hidden="true" />
          <div><span className="trace-label">{risk ? "Expected field" : "Selected tool"}</span>
            <code>{example.output}</code><span>{example.detail}</span></div>
        </div>
      </div>
      <div className="card-links">
        <a className="text-link" href={promptUrl} target="_blank" rel="noopener noreferrer" aria-label={"Read the prompt source for " + project.title}>
          <Code2 size={17} aria-hidden="true" />Read prompt source
        </a>
        <Link className="quiet-link" to={"/work/" + project.slug} aria-label={project.title + " case study"}>Case study</Link>
      </div>
    </article>
  );
}

export default function PromptProjects() {
  return (
    <section id="prompts" className="section shell" aria-labelledby="prompt-heading" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="prompt-heading">Prompt Engineering Projects</h2>
        <p>I’m exploring how investigative prompts can distinguish evidence from open questions. Choose a scenario to see what each project’s prompt asks for.</p>
      </div>
      <div className="prompt-grid">{promptProjects.map((item) => <PromptCard key={item.project.slug} item={item} />)}</div>
    </section>
  );
}
