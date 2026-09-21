import { motion, useReducedMotion } from "framer-motion";
import { journey, tierHex } from "../data/profile";

/**
 * BGMI-style rank climb across the seasons: a swept fill bar with a tier node
 * per season, the current tier pulsing gold. Purely derived from `journey`.
 */
export default function RankProgress() {
  const prefersReducedMotion = useReducedMotion();
  const currentIndex = journey.length - 1;
  const current = journey[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-ink-900/60 p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="hud">RANK PROGRESSION</p>
        <p className="hud flex min-w-0 items-center gap-1.5 text-flare-cyan">
          CURRENT
          <span aria-hidden="true">·</span>
          {current.tier}
        </p>
      </div>

      {/* Track + fill */}
      <div className="relative mt-6">
        <div
          className="absolute inset-x-1.5 top-1.5 h-1 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <motion.div
          className="absolute inset-x-1.5 top-1.5 h-1 origin-left rounded-full"
          style={{
            background: `linear-gradient(to right, ${tierHex.BRONZE}, ${tierHex.CROWN}, ${tierHex.CONQUEROR})`,
          }}
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          aria-hidden="true"
        />

        {/* Season nodes */}
        <ol className="relative flex justify-between">
          {journey.map((stop, i) => {
            const isCurrent = i === currentIndex;
            const hex = tierHex[stop.tier] ?? "#f4b860";
            return (
              <li key={stop.season} className="flex min-w-0 flex-1 flex-col items-center px-0.5 text-center">
                <span className="relative grid h-4 w-4 place-items-center">
                  {isCurrent && !prefersReducedMotion && (
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{ background: hex }}
                      initial={{ opacity: 0.6, scale: 1 }}
                      animate={{ opacity: 0, scale: 2.4 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                      aria-hidden="true"
                    />
                  )}
                  <motion.span
                    className="relative h-4 w-4 rounded-full border-2 border-ink-950"
                    style={{
                      background: hex,
                      boxShadow: isCurrent ? `0 0 12px ${hex}` : undefined,
                    }}
                    initial={{ scale: prefersReducedMotion ? 1 : 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + i * 0.22,
                      type: "spring",
                      stiffness: 380,
                      damping: 18,
                    }}
                  />
                </span>
                <span
                  className="mt-2.5 max-w-full truncate font-mono text-[9px] font-medium tracking-wider sm:text-[10px]"
                  style={{ color: hex }}
                >
                  {stop.tier}
                </span>
                <span className="hud mt-0.5 text-[9px]">{stop.season}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </motion.div>
  );
}
