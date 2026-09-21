import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Crosshair } from "lucide-react";
import { skillGroups } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { useFinePointer } from "../hooks/useFinePointer";

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const chipListVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
};

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 320, damping: 22 },
  },
};

export default function Skills() {
  const finePointer = useFinePointer();
  return (
    <section id="skills" className="relative scroll-mt-24 py-28">
      <div className="section-shell">
        <SectionHeading
          align="center"
          eyebrow="LOADOUT · INVENTORY"
          title="The loadout I drop with."
          description="From tuning aggregation pipelines to assembling agent context windows — every slot earned in real matches, not the training grounds."
        />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={cardVariants}
              whileHover={finePointer ? { y: -6 } : undefined}
              className="group rounded-2xl border border-white/10 bg-ink-900/70 p-6 transition-colors duration-500 hover:border-flare-violet/40"
            >
              <p className="hud flex items-center gap-2">
                <Crosshair
                  className="h-3.5 w-3.5 text-flare-violet"
                  aria-hidden="true"
                />
                {group.slot}
              </p>
              <h3 className="mt-2 font-display text-lg font-medium text-mist-100">
                {group.title}
              </h3>

              <motion.ul
                variants={chipListVariants}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={chipVariants}
                    whileHover={finePointer ? { y: -3, scale: 1.06 } : undefined}
                    className="chip cursor-default transition-colors duration-300 hover:border-flare-cyan/50 hover:text-mist-100"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}

          {/* Rank goal callout */}
          <motion.div
            variants={cardVariants}
            whileHover={finePointer ? { y: -6 } : undefined}
            className="relative overflow-hidden rounded-2xl border border-flare-violet/30 bg-gradient-to-br from-flare-violet/10 via-ink-900 to-ink-950 p-6"
          >
            <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="relative">
              <p className="hud text-flare-cyan">RANK GOAL · NEXT SEASON</p>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug text-mist-100">
                Practical deep learning research &amp; agentic AI — systems that
                remember, reason and act.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">
                Currently grinding DL fundamentals, RAG architectures and the
                Model Context Protocol.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
