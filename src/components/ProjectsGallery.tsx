import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories, projects } from "../data/projects";
import type { Project, ProjectCategory } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import { GitHubIcon } from "./icons";
import { useFinePointer } from "../hooks/useFinePointer";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...categories];

/** Run-details panel (micro1 Cortex screenshot) reframed as a match report. */
function FeaturedMatch({ project }: { project: Project }) {
  const finePointer = useFinePointer();
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 3 }}
      whileHover={finePointer ? { rotateX: 0, rotateY: 0 } : undefined}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1400, rotateY: -2 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#111110] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-6 py-5 md:px-8">
        <div>
          <p className="hud">FEATURED MATCH REPORT</p>
          <h3 className="mt-1 font-display text-2xl font-medium text-mist-100 md:text-3xl">
            {project.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] tracking-wider text-emerald-300">
            {project.result}
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] tracking-wider text-mist-300">
            {project.mode}
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] tracking-wider text-mist-300">
            {project.period}
          </span>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-2 px-6 py-5 md:px-8 lg:grid-cols-4">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="tile">
            <p className="hud text-[10px]">{metric.label}</p>
            <p className="mt-1 font-display text-xl font-semibold text-mist-100 md:text-2xl">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Criteria rows — PASS chips like the eval table */}
      <div className="divide-y divide-white/5 border-t border-white/5">
        {project.sections.map((section) => (
          <div
            key={section.heading}
            className="flex items-center gap-4 px-6 py-3.5 md:px-8"
          >
            <span className="shrink-0 rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-emerald-300">
              PASS
            </span>
            <p className="min-w-0 flex-1 truncate text-sm text-mist-100">
              {section.heading}
              <span className="hidden text-mist-500 md:inline">
                {" — "}
                {section.body[0]}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 px-6 py-5 md:px-8">
        <Link
          to={`/work/${project.slug}`}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-mist-100 transition-colors hover:text-flare-cyan"
        >
          View full match report
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} on GitHub`}
          className="inline-flex items-center gap-2 font-mono text-xs text-mist-500 transition-colors hover:text-mist-100"
        >
          <GitHubIcon className="h-4 w-4" />
          {project.stack.slice(0, 3).join(" · ")} +{project.stack.length - 3}
        </a>
      </div>
    </motion.div>
  );
}

export default function ProjectsGallery() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);
  const featured = visible.find((p) => p.featured);
  const rows = featured ? visible.filter((p) => !p.featured) : visible;

  return (
    <section id="work" className="relative scroll-mt-24 py-28">
      <div className="section-shell">
        <SectionHeading
          align="center"
          eyebrow={`MATCH HISTORY · ${visible.length} OF ${projects.length} MATCHES`}
          title="Ranked matches, real outcomes."
          description="Every match below shipped with measurable results — latency numbers, query wins, merged PRs. Open a report for the full engineering story."
        />

        {/* Filters — minimal micro1 tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-6"
          role="tablist"
          aria-label="Filter matches by category"
        >
          {filters.map((filter) => {
            const isActive = active === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(filter)}
                className={`relative inline-flex min-h-11 items-center px-1 pb-1.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isActive ? "text-mist-100" : "text-mist-500 hover:text-mist-300"
                }`}
              >
                {filter}
                {isActive && (
                  <motion.span
                    layoutId="filter-underline"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-flare-violet"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {featured && (
              <motion.div
                key={`featured-${featured.slug}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <FeaturedMatch project={featured} />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div layout className="space-y-3">
            <AnimatePresence mode="popLayout">
              {rows.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index + (featured ? 1 : 0)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
