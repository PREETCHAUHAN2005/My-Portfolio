import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { BookOpen, Code2, Maximize2, X } from "lucide-react";
import { getNextProject, getProject, promptProjects } from "../data/projects";
import type { Project } from "../data/projects";
import { profile } from "../data/profile";

function MethodNotes({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const { notes } = project;

  function move(step: number) {
    setIndex((current) => (current + step + notes.length) % notes.length);
  }

  function openNote(nextIndex: number) {
    setIndex(nextIndex);
    dialog.current?.showModal();
  }

  return (
    <section className="method-notes" aria-labelledby="method-heading">
      <h2 id="method-heading">Method notes</h2>
      <div className="note-list">
        {notes.map((note, i) => (
          <button key={note.title} type="button" onClick={() => openNote(i)}
            aria-haspopup="dialog" aria-label={"Expand " + note.title}>
            {note.title}<Maximize2 size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="note-dialog" aria-labelledby="note-title" aria-describedby="note-detail"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="note-surface">
          <div className="note-top"><p className="kicker">{project.title}</p>
            <button type="button" className="icon-button" aria-label="Close note" autoFocus
              onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
          </div>
          <div aria-live="polite" aria-atomic="true"><h2 id="note-title">{notes[index].title}</h2><p id="note-detail">{notes[index].detail}</p></div>
          <div className="note-controls">
            <button type="button" onClick={() => move(-1)}>Previous</button>
            <span className="meta">{index + 1} / {notes.length}</span>
            <button type="button" onClick={() => move(1)}>Next</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    const original = document.title;
    if (project) document.title = project.title + " · " + profile.name;
    return () => { document.title = original; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;
  const next = getNextProject(slug);
  const prompt = promptProjects.find((entry) => entry.project.slug === slug);

  return (
    <article className="case-study shell">
      <Link className="quiet-link" to="/#work">Project index</Link>
      <header className="case-intro">
        <p className="kicker">{project.category} · {project.period}</p>
        <h1>{project.title}</h1>
        <p className="case-lead">{project.summary}</p>
        <div className="actions">
          <a className="button primary" href={project.source.href} target="_blank" rel="noopener noreferrer">
            {project.category === "Deep learning" ? <BookOpen size={17} aria-hidden="true" /> : <Code2 size={17} aria-hidden="true" />}
            {project.source.label}
          </a>
          {prompt && <a className="text-link" href={prompt.promptUrl} target="_blank" rel="noopener noreferrer">Read prompt source</a>}
        </div>
      </header>
      <dl className="case-metrics">{project.metrics.map((metric) => (
        <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
      ))}</dl>
      <div className="case-copy"><section>
        <h2>My contribution</h2><p>{project.contribution}</p>
        {prompt && <p>{prompt.instruction}</p>}
        <ul className="stack" aria-label="Technologies">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      </section><MethodNotes key={slug} project={project} /></div>
      <div className="next-project"><span className="kicker">Next project</span><Link to={"/work/" + next.slug}>{next.title}</Link></div>
    </article>
  );
}
