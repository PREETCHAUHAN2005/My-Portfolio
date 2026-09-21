import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Crosshair } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** micro1-style list row (Flow / Merit / Zara) reframed as a match entry. */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900/60 px-5 py-5 transition-colors duration-300 hover:border-white/25 hover:bg-ink-800 md:gap-6 md:px-7"
        aria-label={`Open the ${project.title} match report`}
      >
        <span className="hud w-8 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-lg font-medium text-mist-100 transition-colors duration-300 group-hover:text-flare-cyan md:text-xl">
              {project.title}
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-wider ${
                project.result === "WINNER WINNER"
                  ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                  : "border-white/15 bg-white/[0.04] text-mist-300"
              }`}
            >
              {project.result}
            </span>
          </span>
          <span className="mt-1 block truncate text-sm text-mist-500">
            {project.mode} · {project.period} · {project.tagline}
          </span>
        </span>

        {/* Match summary — real numbers framed as combat stats */}
        <span
          className="hidden shrink-0 items-stretch gap-5 border-l border-white/10 pl-6 md:flex"
          aria-label="Match stats"
        >
          {project.matchStats.map((stat, i) => (
            <span key={stat.label} className="flex flex-col items-end justify-center">
              <span
                className={`font-display text-lg font-semibold leading-none ${
                  i === 0 ? "text-flare-cyan" : "text-mist-100"
                }`}
              >
                {stat.value}
              </span>
              <span className="hud mt-1.5 flex items-center gap-1 text-[9px]">
                {i === 0 && (
                  <Crosshair className="h-2.5 w-2.5 text-flare-violet" aria-hidden="true" />
                )}
                {stat.label}
              </span>
            </span>
          ))}
        </span>

        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-mist-300 transition-all duration-300 group-hover:translate-x-1 group-hover:border-flare-violet/50 group-hover:text-mist-100"
          aria-hidden="true"
        >
          <ChevronRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}
