import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { journey, profile, stats, tierColors } from "../data/profile";
import SectionHeading from "./SectionHeading";
import RankProgress from "./RankProgress";
import { useFinePointer } from "../hooks/useFinePointer";

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Loads /portrait.jpg from the public folder. If the file isn't there yet,
 * falls back to a monogram card so the layout never breaks.
 */
function Portrait() {
  const [failed, setFailed] = useState(false);
  const finePointer = useFinePointer();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={finePointer ? { rotate: -1.5, scale: 1.02 } : undefined}
      className="relative mx-auto w-60 sm:w-72"
    >
      <div
        className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-flare-violet via-flare-pink to-flare-cyan opacity-30 blur-xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-full border border-white/15 bg-ink-800">
        {failed ? (
          <div className="grid aspect-square place-items-center bg-gradient-to-br from-ink-700 to-ink-950">
            <span className="font-display text-7xl font-semibold text-gradient">
              {profile.monogram}
            </span>
          </div>
        ) : (
          <img
            src="/portrait.jpg"
            alt={`Portrait of ${profile.name}`}
            width={576}
            height={576}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="aspect-square w-full object-cover"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
      </div>
      <span className="hud absolute -bottom-3 left-1/2 max-w-[calc(100%+0.75rem)] -translate-x-1/2 rounded-full border border-white/10 bg-ink-950/90 px-3 py-1.5 text-center leading-tight text-flare-cyan backdrop-blur">
        PLAYER · {profile.name.toUpperCase()}
      </span>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-x-clip py-28">
      {/* Ambient warm glow */}
      <div
        className="absolute left-1/2 top-0 h-[26rem] w-[40rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-flare-violet/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="section-shell relative grid gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            eyebrow="PLAYER PROFILE · SEASON HISTORY"
            title="Curious by default. Rigorous by practice."
          />

          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-8 space-y-5"
          >
            {profile.bio.map((paragraph) => (
              <motion.p
                key={paragraph.slice(0, 32)}
                variants={itemVariants}
                className="text-base leading-relaxed text-mist-300 md:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Career stats */}
          <motion.dl
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid grid-cols-2 gap-3"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={itemVariants} className="tile">
                <dd className="font-display text-2xl font-semibold text-flare-cyan">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-mist-500">
                  {stat.label}
                </dt>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <div className="flex flex-col gap-14">
          <Portrait />

          <RankProgress />

          {/* Season history */}
          <motion.ol
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative space-y-9 border-l border-white/10 pl-8"
            aria-label="Season history"
          >
            {journey.map((stop) => (
              <motion.li key={stop.season} variants={itemVariants} className="relative">
                <span
                  className="absolute -left-[38.5px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-flare-violet to-flare-cyan ring-4 ring-ink-950"
                  aria-hidden="true"
                />
                <p className="flex flex-wrap items-center gap-2">
                  <span className="hud text-flare-cyan">
                    {stop.season} · {stop.period}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] tracking-wider ${
                      tierColors[stop.tier] ?? "border-white/15 text-mist-300"
                    }`}
                  >
                    {stop.tier}
                  </span>
                </p>
                <h3 className="mt-2 font-display text-lg font-medium text-mist-100">
                  {stop.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist-300">
                  {stop.body}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
