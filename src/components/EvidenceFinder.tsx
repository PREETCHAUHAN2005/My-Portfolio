import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Search, X } from "lucide-react";
import { projects } from "../data/projects";
import { courses, skills } from "../data/profile";

type Entry = { title: string; detail: string; terms: string; to: string };

const projectEntries: Entry[] = projects.map((project) => ({
  title: project.title,
  detail: project.metrics[0].value + " · " + project.metrics[0].label,
  terms: [project.category, project.summary, project.contribution, ...project.stack].join(" "),
  to: "/work/" + project.slug,
}));

const entries: Entry[] = [
  { title: "XproAI at Xproguard", detail: "My contribution to the team’s deepfake detector", terms: "intern internship experience full stack AI developer model hyperparameters total xproguard private limited deep learning", to: "/#about" },
  projectEntries[0],
  { title: "Prompt Engineering Projects", detail: "Follow a scenario through AnnotateIQ or OM Claw", terms: "investigative prompts design AI risk Slack tools evidence examples", to: "/#prompts" },
  { title: "Coursework & skills", detail: "Completed courses, current study and tools", terms: ["certificates education CNN convolutional neural networks DeepLearning.AI Meta front-end", ...courses.map((course) => course.name), ...skills.map((skill) => skill.detail)].join(" "), to: "/#skills" },
  ...projectEntries.slice(1),
  { title: "Project index", detail: "Browse all six projects by field", terms: "work repositories project gallery all filter full stack open source", to: "/#work" },
  { title: "Contact Preet", detail: "Email and professional profiles", terms: "contact hiring reach email LinkedIn GitHub opportunities recruiter interview", to: "/#contact" },
];

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function findEntries(query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return entries;
  return entries.flatMap((entry) => {
    const title = normalize(entry.title);
    const detail = normalize(entry.detail);
    const text = [title, detail, normalize(entry.terms)].join(" ");
    if (!words.every((word) => text.includes(word))) return [];
    const score = words.reduce((total, word) => total + (title.includes(word) ? 3 : detail.includes(word) ? 2 : 1), 0);
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score).map((match) => match.entry);
}

export default function EvidenceFinder() {
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();
  const results = findEntries(query);

  function openFinder() {
    if (document.querySelector("dialog[open]")) return;
    setQuery("");
    dialog.current?.showModal();
    input.current?.focus();
    if (list.current) list.current.scrollTop = 0;
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") {
        if (document.querySelector("dialog[open]")) return;
        event.preventDefault();
        openFinder();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function handleKeys(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.current?.close();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(list.current?.querySelectorAll("a") ?? []);
    const fromInput = event.target === input.current;
    const index = links.findIndex((link) => link === event.target);
    if (!links.length || (!fromInput && index < 0)) return;
    event.preventDefault();
    if (event.key === "ArrowDown") links[Math.min(index + 1, links.length - 1)].focus();
    else if (index > 0) links[index - 1].focus();
    else input.current?.focus();
  }

  return (
    <>
      <button className="finder-trigger" type="button" aria-label="Find portfolio evidence"
        aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={openFinder}>
        <Search size={17} aria-hidden="true" /><span>Find work</span>
      </button>
      <dialog className="finder" ref={dialog} aria-labelledby="finder-title" onKeyDown={handleKeys}
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}>
        <div className="finder-sheet">
          <div className="finder-heading"><h2 id="finder-title">Find portfolio evidence</h2>
            <button className="icon-button" aria-label="Close search" type="button" onClick={() => dialog.current?.close()}><X size={18} /></button>
          </div>
          <form className="finder-field" role="search" onSubmit={(event) => {
            event.preventDefault();
            if (results[0]) { dialog.current?.close(); navigate(results[0].to); }
          }}>
            <Search size={20} aria-hidden="true" />
            <input ref={input} type="search" aria-label="Search projects, experience and coursework"
              placeholder="Try deepfake, NumPy or coursework" value={query} autoComplete="off"
              onChange={(event) => setQuery(event.target.value)} />
          </form>
          <p className="finder-status" role="status">{query.trim() ? results.length + (results.length === 1 ? " match" : " matches") : "Explore the portfolio"}</p>
          {results.length > 0 ? <ul className="finder-results" ref={list}>{results.map((item) =>
            <li key={item.to}><Link to={item.to} onClick={() => dialog.current?.close()}>
              <span><strong>{item.title}</strong><small>{item.detail}</small></span><ArrowUpRight size={17} aria-hidden="true" />
            </Link></li>)}</ul> : <p className="finder-empty">Try a project name, a skill, or “internship”.</p>}
        </div>
      </dialog>
    </>
  );
}
