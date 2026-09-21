import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import { getNextProject, getProject } from "../data/projects";
import type { GalleryPanel } from "../data/projects";
import { profile } from "../data/profile";
import { GitHubIcon } from "../components/icons";
import { useFinePointer } from "../hooks/useFinePointer";

const DEFAULT_TITLE = "Preet Chauhan — Agentic AI & Full-Stack Engineer";

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function PanelArt({ panel, large }: { panel: GalleryPanel; large?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#2e2519] via-[#1a1510] to-[#0d0b08] ${
        large ? "aspect-video" : "aspect-[4/3]"
      }`}
    >
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
      <span
        className={`absolute left-5 top-5 font-mono uppercase tracking-[0.25em] text-white/70 ${
          large ? "text-xs" : "text-[10px]"
        }`}
      >
        {"</>"}
      </span>
      <h3
        className={`absolute bottom-5 left-5 right-5 font-display font-semibold text-white ${
          large ? "text-2xl md:text-3xl" : "text-lg"
        }`}
      >
        {panel.title}
      </h3>
    </div>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();

  // Page title per case study
  useEffect(() => {
    if (project) document.title = `${project.title} — ${profile.name}`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [project]);

  // Lightbox keyboard controls, focus trap, + scroll lock
  useEffect(() => {
    if (lightboxIndex === null || !project) return;
    const total = project.gallery.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i === null ? i : (i + 1) % total));
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i === null ? i : (i - 1 + total) % total));
      if (e.key === "Tab") {
        const panel = lightboxRef.current;
        if (!panel) return;
        const list = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, project]);

  useEffect(() => {
    if (lightboxIndex !== null) return;
    openerRef.current?.focus();
  }, [lightboxIndex]);

  if (!project) return <Navigate to="/" replace />;

  const next = getNextProject(project.slug);
  const activePanel =
    lightboxIndex === null ? null : project.gallery[lightboxIndex];

  return (
    <article className="relative pt-32 pb-24">
      {/* Warm ambient header glow */}
      <div
        className="absolute inset-x-0 top-0 h-[26rem] bg-gradient-to-br from-flare-violet/15 via-ink-900 to-transparent [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        {/* Header */}
        <motion.header variants={revealVariants} initial="hidden" animate="show">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm text-mist-300 transition-colors hover:text-mist-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Match history
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wider ${
                project.result === "WINNER WINNER"
                  ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                  : "border-white/15 bg-white/[0.04] text-mist-300"
              }`}
            >
              {project.result}
            </span>
            <span className="chip border-flare-cyan/40 text-flare-cyan">
              {project.category}
            </span>
            <span className="chip">{project.mode}</span>
            <span className="chip">{project.period}</span>
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium tracking-tight md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist-300 md:text-xl">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-light group"
            >
              <GitHubIcon className="h-4 w-4" />
              View source on GitHub
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.header>

        {/* Metrics band */}
        <motion.dl
          variants={revealVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label} className="bg-ink-900/95 px-6 py-6">
              <dd className="font-display text-3xl font-bold text-gradient">
                {metric.value}
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-mist-500">
                {metric.label}
              </dt>
            </div>
          ))}
        </motion.dl>

        {/* Overview */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 max-w-3xl space-y-5"
        >
          {project.summary.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="text-base leading-relaxed text-mist-300 md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Narrative sections */}
        <div className="mt-16 max-w-3xl space-y-14">
          {project.sections.map((section, i) => (
            <motion.section
              key={section.heading}
              variants={revealVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              <p className="font-mono text-xs tracking-[0.3em] text-flare-cyan">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-mist-100 md:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="leading-relaxed text-mist-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Full stack list */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16"
        >
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-mist-500">
            Full stack
          </h2>
          <ul className="mt-4 flex max-w-3xl flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* System highlights gallery (opens lightbox) */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16"
        >
          <h2 className="font-display text-2xl font-semibold text-mist-100 md:text-3xl">
            System highlights
          </h2>
          <p className="mt-2 text-sm text-mist-500">
            Click a panel to expand it.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((panel, i) => (
              <motion.button
                key={panel.title}
                type="button"
                layoutId={`panel-${project.slug}-${i}`}
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setLightboxIndex(i);
                }}
                whileHover={finePointer ? { y: -6 } : undefined}
                className="group overflow-hidden rounded-2xl border border-white/10 text-left transition-colors duration-300 hover:border-flare-cyan/40"
                aria-label={`Expand: ${panel.title}`}
              >
                <PanelArt panel={panel} />
                <span className="flex items-center justify-between gap-3 bg-ink-900 px-5 py-4 text-xs text-mist-500">
                  <span className="line-clamp-1">{panel.caption}</span>
                  <Maximize2
                    className="h-3.5 w-3.5 shrink-0 text-mist-500 transition-colors group-hover:text-flare-cyan"
                    aria-hidden="true"
                  />
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Next project */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-20 border-t border-white/10 pt-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mist-500">
            Next match
          </p>
          <Link
            to={`/work/${next.slug}`}
            className="group mt-3 inline-flex flex-wrap items-center gap-3 font-display text-2xl font-semibold text-mist-100 transition-colors hover:text-flare-cyan md:text-4xl"
          >
            {next.title}
            <ArrowRight
              className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>

      {/* --- Lightbox --- */}
      <AnimatePresence>
        {activePanel !== null && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink-950/85 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePanel.title}
          >
            <motion.div
              ref={lightboxRef}
              layoutId={`panel-${project.slug}-${lightboxIndex}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[min(100dvh-2rem,100%)] overflow-y-auto overflow-x-hidden rounded-3xl border border-white/15 bg-ink-900 shadow-2xl"
            >
              <PanelArt panel={activePanel} large />
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                <p className="max-w-xl text-sm leading-relaxed text-mist-300">
                  {activePanel.caption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + project.gallery.length) %
                          project.gallery.length
                      )
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-mist-300 transition-colors hover:border-flare-cyan/50 hover:text-mist-100"
                    aria-label="Previous panel"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % project.gallery.length)
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-mist-300 transition-colors hover:border-flare-cyan/50 hover:text-mist-100"
                    aria-label="Next panel"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setLightboxIndex(null)}
                    className="ml-1 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-mist-100 transition-colors hover:bg-white/20"
                    aria-label="Close lightbox"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
